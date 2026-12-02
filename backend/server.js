// Load private configuration from backend/.env before starting the server.
const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const {
    DarajaAuthError,
    getMpesaAccessToken
} = require("./mpesaAuth");

const app = express();

// Allow browser-based frontend requests and parse incoming JSON bodies.
app.use(cors());
app.use(express.json());

// A simple endpoint for confirming that the backend is available.
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Server is running"
    });
});

// Verify Daraja credentials without returning the access token to the browser.
app.get("/api/mpesa/auth-check", async (req, res) => {
    try {
        await getMpesaAccessToken();
        return res.status(200).json({
            status: "ok",
            message: "Safaricom Daraja authentication succeeded."
        });
    } catch (error) {
        if (error instanceof DarajaAuthError) {
            return res.status(error.statusCode).json({
                status: "error",
                code: error.code,
                message: error.publicMessage
            });
        }

        console.error("Unexpected Daraja OAuth authentication error.");
        return res.status(500).json({
            status: "error",
            code: "INTERNAL_ERROR",
            message: "Authentication could not be completed."
        });
    }
});

const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => {
    console.log(`Backend server is running at http://localhost:${port}`);
});
