"use strict";

const DARAJA_AUTH_URL =
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials";
const REQUEST_TIMEOUT_MS = 10000;
const REFRESH_BUFFER_MS = 60000;

let cachedAccessToken = null;
let tokenExpiresAt = 0;
let tokenRequestInFlight = null;

class DarajaAuthError extends Error {
    constructor(code, statusCode, publicMessage) {
        super(publicMessage);
        this.name = "DarajaAuthError";
        this.code = code;
        this.statusCode = statusCode;
        this.publicMessage = publicMessage;
    }
}

async function requestAccessToken(consumerKey, consumerSecret) {
    const basicCredentials = Buffer
        .from(`${consumerKey}:${consumerSecret}`, "utf8")
        .toString("base64");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let response;
    let payload;

    try {
        response = await fetch(DARAJA_AUTH_URL, {
            method: "GET",
            headers: {
                Authorization: `Basic ${basicCredentials}`,
                Accept: "application/json"
            },
            signal: controller.signal
        });
        if (response.ok) {
            payload = await response.json();
        }
    } catch (error) {
        if (controller.signal.aborted) {
            throw new DarajaAuthError(
                "DARAJA_TIMEOUT",
                504,
                "Safaricom Daraja did not respond in time."
            );
        }

        if (response) {
            throw new DarajaAuthError(
                "UNEXPECTED_DARAJA_RESPONSE",
                502,
                "Safaricom Daraja returned an unexpected response."
            );
        }

        throw new DarajaAuthError(
            "DARAJA_NETWORK_ERROR",
            502,
            "Could not connect to Safaricom Daraja."
        );
    } finally {
        clearTimeout(timeout);
    }

    if (response.status === 401 || response.status === 403) {
        throw new DarajaAuthError(
            "INVALID_CREDENTIALS",
            502,
            "Safaricom Daraja rejected the configured credentials."
        );
    }

    if (!response.ok) {
        throw new DarajaAuthError(
            response.status === 400
                ? "AUTHENTICATION_REJECTED"
                : "DARAJA_API_ERROR",
            502,
            response.status === 400
                ? "Safaricom Daraja rejected the OAuth request or credentials."
                : "Safaricom Daraja could not complete authentication."
        );
    }

    if (
        !payload ||
        typeof payload.access_token !== "string" ||
        !payload.access_token.trim()
    ) {
        throw new DarajaAuthError(
            "UNEXPECTED_DARAJA_RESPONSE",
            502,
            "Safaricom Daraja did not return an access token."
        );
    }

    const expiresInSeconds = Number(payload.expires_in);
    if (!Number.isFinite(expiresInSeconds) || expiresInSeconds <= 0) {
        throw new DarajaAuthError(
            "UNEXPECTED_DARAJA_RESPONSE",
            502,
            "Safaricom Daraja returned an invalid token lifetime."
        );
    }

    const accessToken = payload.access_token.trim();
    const lifetimeMs = expiresInSeconds * 1000;
    const refreshBufferMs = Math.min(
        REFRESH_BUFFER_MS,
        lifetimeMs * 0.1
    );

    cachedAccessToken = accessToken;
    tokenExpiresAt = Date.now() + lifetimeMs - refreshBufferMs;

    return accessToken;
}

async function getMpesaAccessToken() {
    const consumerKey = process.env.MPESA_CONSUMER_KEY;
    const consumerSecret = process.env.MPESA_CONSUMER_SECRET;

    if (!consumerKey || !consumerKey.trim()) {
        throw new DarajaAuthError(
            "MISSING_CONSUMER_KEY",
            503,
            "The M-Pesa Consumer Key is not configured."
        );
    }

    if (!consumerSecret || !consumerSecret.trim()) {
        throw new DarajaAuthError(
            "MISSING_CONSUMER_SECRET",
            503,
            "The M-Pesa Consumer Secret is not configured."
        );
    }

    if (cachedAccessToken && Date.now() < tokenExpiresAt) {
        return cachedAccessToken;
    }

    if (!tokenRequestInFlight) {
        tokenRequestInFlight = requestAccessToken(
            consumerKey.trim(),
            consumerSecret.trim()
        );
    }

    try {
        return await tokenRequestInFlight;
    } finally {
        tokenRequestInFlight = null;
    }
}

module.exports = {
    DarajaAuthError,
    getMpesaAccessToken
};
