"use strict";


const qs = (sel) => document.querySelector(sel);

const themeToggle = qs("#themeToggle");
const navToggle = qs("#navToggle");
const navMenu = qs("#navMenu");
const greeting = qs("#greeting");
const yearEl = qs("#year");

const form = qs("#contactForm");
const nameInput = qs("#name");
const emailInput = qs("#email");
const messageInput = qs("#message");

const nameError = qs("#nameError");
const emailError = qs("#emailError");
const messageError = qs("#messageError");
const formStatus = qs("#formStatus");

// ---------- Greeting ----------
function setGreeting() {
    const hour = new Date().getHours();
    let text = "Welcome to my portfolio.";

    if (hour >= 5 && hour < 12) text = "Good morning! Welcome to my portfolio.";
    else if (hour >= 12 && hour < 18) text = "Good afternoon! Welcome to my portfolio.";
    else text = "Good evening! Welcome to my portfolio.";

    greeting.textContent = `${text} Built with HTML, CSS, and JavaScript.`;
}

// ---------- Theme ----------
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    themeToggle.textContent = theme === "light" ? "☀️ Theme" : "🌙 Theme";
}

function initTheme() {
    const saved = localStorage.getItem("theme");
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

    const theme = saved || (prefersLight ? "light" : "dark");
    applyTheme(theme);
}

themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
});

// ---------- Mobile nav ----------
navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close menu after clicking a link
navMenu?.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.tagName === "A") {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }
});

// ---------- Smooth scrolling for older browsers ----------
document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;

    const id = a.getAttribute("href");
    if (!id || id === "#") return;

    const el = document.querySelector(id);
    if (!el) return;

    // Allow default behavior
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ---------- Form validation ----------
function isValidEmail(email) {
    // Simple email check (good enough for this assignment)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(el, msg) {
    el.textContent = msg;
}

function clearErrors() {
    setError(nameError, "");
    setError(emailError, "");
    setError(messageError, "");
    formStatus.textContent = "";
}

form?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let ok = true;

    if (name.length < 2) {
        setError(nameError, "Please enter at least 2 characters.");
        ok = false;
    }

    if (!isValidEmail(email)) {
        setError(emailError, "Please enter a valid email address.");
        ok = false;
    }

    if (message.length < 10) {
        setError(messageError, "Message should be at least 10 characters.");
        ok = false;
    }

    if (!ok) return;

    // No backend required: show success, reset form
    formStatus.textContent = "Thanks! Your message was validated and is ready to be sent (no backend in this assignment).";
    form.reset();
});

// ---------- Footer year ----------
function setYear() {
    yearEl.textContent = String(new Date().getFullYear());
}

// ---------- Init ----------
setGreeting();
initTheme();
setYear();
