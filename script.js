
const letterModal = document.getElementById("letterModal");
const letterClose = document.getElementById("letterClose");

const letterName = document.getElementById("letterName");
const letterLabel = document.getElementById("letterLabel");
const letterMessage = document.getElementById("letterMessage");
const letterSignature = document.getElementById("letterSignature");

const familyNotes = document.querySelectorAll(".family-note");
const letterOverlay = document.querySelector(".letter-overlay");

function closeLetterModal() {
    if (!letterModal) return;
    letterModal.classList.remove("active");
    letterModal.setAttribute("aria-hidden", "true");
}

familyNotes.forEach((note) => {
    const name = note.querySelector(".note-content h3").textContent.trim();
    const label = note.querySelector(".note-content span").textContent.trim();
    const message = note.querySelector(".note-content p").textContent.trim();

    note.style.cursor = "pointer";
    note.addEventListener("click", () => {
        letterName.textContent = name;
        letterLabel.textContent = label;
        letterMessage.textContent = message;
        letterSignature.textContent = `With love, ${name}`;

        letterModal.classList.add("active");
        letterModal.setAttribute("aria-hidden", "false");
    });
});

if (letterModal && letterClose && letterName && letterLabel &&
    letterMessage && letterSignature) {
    letterClose.addEventListener("click", closeLetterModal);
    if (letterOverlay) {
        letterOverlay.addEventListener("click", closeLetterModal);
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeLetterModal();
    });
}


/* =================================
   JOURNEY SCROLL REVEAL
================================= */

// ==============================
// UNIVERSAL SCROLL REVEAL
// ==============================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                // Stop observing after the reveal
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    // Fallback for browsers without IntersectionObserver
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}

/* =================================
   OPEN THE FINAL LETTER
================================= */

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Toggle the menu when the button is clicked
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

// Close the menu after selecting a link
navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});

// Close menu if clicking outside it
document.addEventListener("click", (event) => {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});
}
// ==============================
// GRADUATION COUNTDOWN
// ==============================

const graduationDate = new Date("2026-12-04T00:00:00+03:00").getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function updateCountdown() {

    const now = Date.now();
    const difference = graduationDate - now;

    // If graduation day has arrived
    if (difference <= 0) {

        document.getElementById("countdown").innerHTML =
            "<p class='countdown-label'>TODAY IS HER DAY. CELEBRATE SHARN!</p>";

        clearInterval(countdownInterval);
        return;
    }

    // Calculate time remaining
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Display with leading zeros
    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();
// ==============================
// IMAGE VIEWER
// ==============================

const imageViewer = document.getElementById("imageViewer");
const expandedImage = document.getElementById("expandedImage");
const imageCaption = document.getElementById("imageCaption");
const imageViewerClose = document.getElementById("imageViewerClose");

// Target photos inside the Creative World and Family Scrapbook
const galleryImages = document.querySelectorAll(
    ".creative-item img, .family-note img, .gallery-item img"
);
galleryImages.forEach((image) => {

    image.addEventListener("click", (event) => {

        // Prevent the family card click from opening its letter
        event.stopPropagation();

        expandedImage.src = image.src;
        expandedImage.alt = image.alt;

        imageCaption.textContent = image.alt || "A memory worth keeping.";

        imageViewer.classList.add("active");
        imageViewer.setAttribute("aria-hidden", "false");

    });

});

// Close viewer
function closeImageViewer() {

    imageViewer.classList.remove("active");
    imageViewer.setAttribute("aria-hidden", "true");

    expandedImage.src = "";
    expandedImage.alt = "";
    imageCaption.textContent = "";

}

// Close button
imageViewerClose.addEventListener("click", closeImageViewer);

// Close by clicking the background
imageViewer.addEventListener("click", (event) => {

    if (event.target === imageViewer) {
        closeImageViewer();
    }

});

// Close using Escape
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeImageViewer();
    }

});
// =========================
// OPEN THE FINAL LETTER
// =========================

const openLetterButton = document.getElementById("openLetter");
const letterEnvelope = document.getElementById("letterEnvelope");
const personalLetter = document.getElementById("personalLetter");

if (openLetterButton && letterEnvelope && personalLetter) {

    openLetterButton.addEventListener("click", function () {

        letterEnvelope.style.display = "none";

        personalLetter.style.display = "block";

        requestAnimationFrame(() => {
            personalLetter.classList.add("letter-open");
        });

    });

}
// =========================
// GRADUATION DAY MODE
// =========================

const graduationDayMessage = document.getElementById("graduationDayMessage");

const graduationDay = new Date(2026, 11, 4);
const today = new Date();

today.setHours(0, 0, 0, 0);
graduationDay.setHours(0, 0, 0, 0);

if (today.getTime() === graduationDay.getTime()) {

    document.body.classList.add("graduation-mode");

    if (graduationDayMessage) {
        graduationDayMessage.classList.add("active");
    }

}
// ==============================
// SCROLL PROGRESS BAR
// ==============================

window.addEventListener("scroll", () => {
    const scrollProgress = document.getElementById("scrollProgress");
    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    if (scrollableHeight <= 0) {
        scrollProgress.style.width = "0%";
        return;
    }

    const scrollPosition = window.scrollY;

    const progress = Math.min(100, Math.max(0,
        (scrollPosition / scrollableHeight) * 100
    ));

    scrollProgress.style.width = progress + "%";

    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
        backToTop.classList.toggle("show", scrollPosition > 600);
    }
});
// ==============================
// CINEMATIC INTRO TRANSITION
// ==============================

const cinematicIntro = document.getElementById("cinematicIntro");
const enterMagazine = document.getElementById("enterMagazine");

if (cinematicIntro && enterMagazine) {
enterMagazine.addEventListener("click", () => {
    cinematicIntro.classList.add("hide-intro");
    document.body.classList.add("magazine-open");

    setTimeout(() => {
        cinematicIntro.style.display = "none";
    }, 1200);
});
}
// ==============================
// ACTIVE CHAPTER NAVIGATION
// ==============================

const chapterLinks = document.querySelectorAll(
    ".nav-links a[href^='#']"
);

const chapterSections = document.querySelectorAll(
    "#home, #journey, #zion, #creative, #soundtrack, #memories"
);

if ("IntersectionObserver" in window) {
    const chapterObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                chapterLinks.forEach((link) => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.nav-links a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
    });

    chapterSections.forEach((section) => {
        chapterObserver.observe(section);
    });
}

// =========================================
// PEOPLE TRIBUTE - SCROLL REVEAL
// =========================================

function initTributeReveal() {
    const tributeElements = document.querySelectorAll(
        ".tribute-heading, .tribute-category, .tribute-closing"
    );

    // Stop if there is nothing to animate
    if (!tributeElements.length) return;

    // Check browser support
    if (!("IntersectionObserver" in window)) return;

    // Respect accessibility preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Prepare elements for animation
    tributeElements.forEach(element => {
        element.classList.add("tribute-reveal");
    });

    // Observe elements as they enter the screen
    const tributeObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    // Animate each element only once
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    tributeElements.forEach(element => {
        tributeObserver.observe(element);
    });
}

// Run after the HTML has loaded
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initTributeReveal,
        { once: true }
    );
} else {
    initTributeReveal();
}

// =========================================
// SHARN'S M-PESA GIFT FORM
// FRONT-END VALIDATION
// =========================================

function initMpesaGiftForm() {

    const form = document.getElementById("mpesaGiftForm");
    const amountInput = document.getElementById("mpesaAmount");
    const phoneInput = document.getElementById("mpesaPhone");
    const submitButton = document.getElementById("mpesaSubmit");
    const statusBox = document.getElementById("mpesaStatus");

    if (!form || !amountInput || !phoneInput ||
        !submitButton || !statusBox) {
        return;
    }

    // Display feedback to the visitor
    function showMpesaStatus(message, type) {
        statusBox.textContent = message;
        statusBox.className = "mpesa-status is-visible is-" + type;
    }

    // Convert Kenyan phone numbers to 254 format
    function normalizeKenyanPhone(phone) {

        let number = phone.replace(/[\s\-()]/g, "");

        if (number.startsWith("+254")) {
            number = "254" + number.slice(4);
        } else if (number.startsWith("0")) {
            number = "254" + number.slice(1);
        } else if (/^[17]\d{8}$/.test(number)) {
            number = "254" + number;
        }

        if (!/^254[17]\d{8}$/.test(number)) {
            return null;
        }

        return number;
    }

    // Handle form submission
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        statusBox.className = "mpesa-status";

        const amount = Number(amountInput.value);
        const phone = normalizeKenyanPhone(phoneInput.value);

        // Validate amount
        if (
            !Number.isSafeInteger(amount) ||
            amount < 1 ||
            amount > 150000
        ) {
            showMpesaStatus(
                "Please enter a valid amount between KSh 1 and KSh 150,000.",
                "error"
            );
            return;
        }

        // Validate phone number
        if (!phone) {
            showMpesaStatus(
                "Please enter a valid Kenyan mobile number.",
                "error"
            );
            return;
        }

        // Payment backend is not connected yet
        showMpesaStatus(
            "Your details have passed the initial checks. Payment setup is not connected yet. No payment has been initiated or money transferred.",
            "pending"
        );

    });

}

// Run when the page is ready
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initMpesaGiftForm,
        { once: true }
    );

} else {

    initMpesaGiftForm();

}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
