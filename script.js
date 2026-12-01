
/* =========================================
   ZANA PORTFOLIO JAVASCRIPT
   INTERACTIVITY & ANIMATIONS
========================================= */


/* =========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

const navigationItems = document.querySelectorAll(".nav-links a");


function closeMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");

    menuToggle.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
    );

}


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // CLOSE MENU WHEN A NAVIGATION LINK IS SELECTED

    navigationItems.forEach(link => {

        link.addEventListener("click", () => {

            closeMenu();

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE IT

    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("open") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // CLOSE MENU WITH ESCAPE KEY

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

}


/* =========================================
   3. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    // FALLBACK FOR OLDER BROWSERS

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =========================================
   4. ACTIVE NAVIGATION ON SCROLL
========================================= */

const pageSections = document.querySelectorAll(
    "main section[id]"
);


if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentSection = entry.target.id;


                    navigationItems.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            `#${currentSection}`;

                        link.classList.toggle(
                            "active",
                            isActive
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-30% 0px -60% 0px"
        }

    );


    pageSections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* =========================================
   5. PREVENT MENU FROM REMAINING OPEN
      AFTER RESIZING TO DESKTOP
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {

        closeMenu();

    }

});


/* =========================================
   6. TERMINAL VISUAL
      REDUCE ANIMATIONS WHEN REQUESTED
========================================= */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (reducedMotion.matches) {

    document.documentElement.classList.add(
        "reduced-motion"
    );

}
