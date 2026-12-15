"use strict";

/* ========================================
   PHYO HEIN KYAW (KAI)
   PERSONAL DEVELOPER PORTFOLIO
   ======================================== */


/* ==================== DOM ELEMENTS ==================== */

const header = document.querySelector(".header");

const sections = document.querySelectorAll("main section[id]");

const navLinks = document.querySelectorAll(".nav-links a");

const backToTop = document.querySelector(".back-to-top");

const animatedElements = document.querySelectorAll(
    ".about-content, .skill-card, .project-card"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* ==================== ACTIVE NAVIGATION ==================== */

function updateActiveNavigation() {

    const headerHeight =
        header && getComputedStyle(header).position === "sticky"
            ? header.offsetHeight
            : 0;

    const offset = headerHeight + 40;

    let currentSection = sections[0]?.id || "";

    sections.forEach((section) => {

        if (section.getBoundingClientRect().top <= offset) {

            currentSection = section.id;

        }

    });

    const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (isAtBottom && sections.length > 0) {

        currentSection = sections[sections.length - 1].id;

    }

    navLinks.forEach((link) => {

        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


/* ==================== SCROLL PERFORMANCE ==================== */

let scrollScheduled = false;

function handleScroll() {

    if (scrollScheduled) return;

    scrollScheduled = true;

    window.requestAnimationFrame(() => {

        updateActiveNavigation();

        scrollScheduled = false;

    });

}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

window.addEventListener("resize", handleScroll);

window.addEventListener("load", updateActiveNavigation);


/* ==================== SCROLL ANIMATIONS ==================== */

function initializeAnimations() {

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window) ||
        typeof Element.prototype.animate !== "function"
    ) {

        return;

    }

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                if (!reducedMotion.matches) {

                    entry.target.animate(

                        [
                            {
                                opacity: 0.65,
                                transform: "translateY(15px)"
                            },

                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],

                        {
                            duration: 500,
                            easing: "ease-out"
                        }

                    );

                }

                observer.unobserve(entry.target);

            });

        },

        {
            threshold: 0.1
        }

    );

    animatedElements.forEach((element) => {

        observer.observe(element);

    });

}


/* ==================== DYNAMIC COPYRIGHT ==================== */

function updateCopyrightYear() {

    const currentYear = new Date().getFullYear();

    const footerParagraphs = document.querySelectorAll(
        ".footer p"
    );

    footerParagraphs.forEach((paragraph) => {

        if (paragraph.textContent.includes("©")) {

            paragraph.textContent =
                paragraph.textContent.replace(
                    /©\s*\d{4}/,
                    `© ${currentYear}`
                );

        }

    });

}


/* ==================== BACK TO TOP ==================== */

if (backToTop) {

    backToTop.addEventListener("click", (event) => {

        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {

            return;

        }

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"

        });

    });

}


/* ==================== INITIALIZATION ==================== */

function initializePortfolio() {

    updateActiveNavigation();

    initializeAnimations();

    updateCopyrightYear();

}

initializePortfolio();
