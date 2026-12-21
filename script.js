
// JavaScript: highlight the current page
document.addEventListener("DOMContentLoaded", function () {
    let currentPage = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});

// jQuery: Contact form interaction
$(document).ready(function () {
    $("#contactForm").on("submit", function (event) {
        event.preventDefault();
        alert("Thank you! Your message has been submitted.");
        this.reset();
    });
});
