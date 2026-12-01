
// ===================================
// ZANA'S PORTFOLIO
// JavaScript
// ===================================


// 1. Automatically update copyright year

const yearElement = document.querySelector("footer p");

if (yearElement) {
    yearElement.innerHTML =
        `&copy; ${new Date().getFullYear()} Zana. All rights reserved.`;
}


// 2. Highlight active navigation section

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});


// 3. Log a welcome message

console.log("Welcome to Zana's portfolio!");
console.log("Cybersecurity | Network Engineering | Technology");
