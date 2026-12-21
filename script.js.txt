
/* =====================================================
VOLTNOVA - MAIN JAVASCRIPT
File: js/script.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

// 1. UPDATE FOOTER YEAR
const currentYear = document.getElementById("currentYear");

if (currentYear) {
currentYear.textContent = new Date().getFullYear();
}


// 2. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

menuToggle.addEventListener("click", function () {

const isOpen = navLinks.classList.toggle("active");

menuToggle.setAttribute("aria-expanded", isOpen);

menuToggle.textContent = isOpen ? "✕" : "☰";
});


// Close menu after clicking a navigation link
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {

link.addEventListener("click", function () {

navLinks.classList.remove("active");

menuToggle.setAttribute("aria-expanded", "false");

menuToggle.textContent = "☰";

});

});


// Close menu when screen becomes desktop size
window.addEventListener("resize", function () {

if (window.innerWidth > 650) {

navLinks.classList.remove("active");

menuToggle.setAttribute("aria-expanded", "false");

menuToggle.textContent = "☰";

}

});

}


// 3. SMOOTH SCROLLING FOR INTERNAL LINKS
document.querySelectorAll('a[href^="#"]').forEach(function (link) {

link.addEventListener("click", function (event) {

const targetId = this.getAttribute("href");

if (!targetId || targetId === "#") return;

const target = document.querySelector(targetId);

if (target) {

event.preventDefault();

target.scrollIntoView({
behavior: "smooth",
block: "start"
});

}

});

});


// 4. REVEAL SECTIONS WHEN THEY ENTER THE SCREEN
const revealElements = document.querySelectorAll(
".feature-card, .workflow-card, .recommendation-card, .stat-card"
);

if ("IntersectionObserver" in window) {

const observer = new IntersectionObserver(function (entries) {

entries.forEach(function (entry) {

if (entry.isIntersecting) {

entry.target.classList.add("visible");

observer.unobserve(entry.target);

}

});

}, {
threshold: 0.12
});

revealElements.forEach(function (element) {

observer.observe(element);

});

} else {

revealElements.forEach(function (element) {
element.classList.add("visible");
});

}


// 5. DASHBOARD DATE
const dashboardDate = document.getElementById("dashboardDate");

if (dashboardDate) {

dashboardDate.textContent = new Date().toLocaleDateString(
"en-IN",
{
day: "2-digit",
month: "long",
year: "numeric"
}
);

}


// 6. BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

if (backToTop) {

window.addEventListener("scroll", function () {

backToTop.style.display =
window.scrollY > 400 ? "flex" : "none";

});

backToTop.addEventListener("click", function () {

window.scrollTo({
top: 0,
behavior: "smooth"
});

});

}


// 7. CURRENT PAGE ACTIVE NAVIGATION
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(function (link) {

const linkPage = link.getAttribute("href");

if (
linkPage === currentPage ||
(currentPage === "" && linkPage === "index.html")
) {

link.classList.add("active-link");

}

});


console.log("VOLTNOVA website initialized successfully.");

});


// =====================================================
// 8. COMMON UTILITY FUNCTIONS
// =====================================================


// Format numbers with Indian number formatting
function formatNumber(number) {

return Number(number).toLocaleString("en-IN");

}


// Format percentage values
function formatPercentage(value) {

return Number(value).toFixed(1) + "%";

}


// Get current date
function getCurrentDate() {

return new Date().toLocaleDateString("en-IN");

}


// Display notification messages
function showNotification(message, type = "info") {

let notification = document.getElementById("voltnovaNotification");

if (!notification) {

notification = document.createElement("div");

notification.id = "voltnovaNotification";

document.body.appendChild(notification);

}

notification.textContent = message;

notification.className = "voltnova-notification " + type;

notification.style.display = "block";

clearTimeout(window.voltnovaNotificationTimer);

window.voltnovaNotificationTimer = setTimeout(function () {

notification.style.display = "none";

}, 3500);

}
