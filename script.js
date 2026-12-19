/* ==========================================
   SARTHAK SHIVARKAR
   PERSONAL PORTFOLIO JAVASCRIPT
========================================== */

"use strict";

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================
   1. MOBILE NAVIGATION
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMobileMenu() {

    if (!menuBtn || !navLinks) return;

    navLinks.classList.remove("active");

    menuBtn.textContent = "☰";

    menuBtn.setAttribute("aria-expanded", "false");

}

if (menuBtn && navLinks) {

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", String(isOpen));

    });

    // Close menu after clicking navigation links

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !menuBtn.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            closeMobileMenu();

        }

    });

    // Close menu using Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    });

}


/* ==========================================
   2. ANIMATED TYPING EFFECT
========================================== */

const heroHeading = document.querySelector(".hero h2");

if (heroHeading) {

    const typingElement = document.createElement("div");

    typingElement.className = "typing-text";

    typingElement.style.fontFamily =
        "'Space Grotesk', sans-serif";

    typingElement.style.fontSize = "20px";

    typingElement.style.fontWeight = "800";

    typingElement.style.marginTop = "12px";

    typingElement.style.marginBottom = "15px";

    typingElement.style.minHeight = "32px";

    typingElement.style.background =
        "linear-gradient(90deg, #7655ff, #ff4d9d, #ff9c45)";

    typingElement.style.webkitBackgroundClip = "text";

    typingElement.style.backgroundClip = "text";

    typingElement.style.color = "transparent";

    typingElement.setAttribute("aria-live", "off");

    heroHeading.after(typingElement);


    const roles = [

        "Full-Stack Developer",

        "UI/UX Design Enthusiast",

        "Technology Educator",

        "Product Thinker",

        "Creative Problem Solver",

        "Digital Experience Builder",

        "Technology Enthusiast"

    ];


    let roleIndex = 0;

    let characterIndex = 0;

    let deleting = false;


    function typeEffect() {

        if (prefersReducedMotion) {

            typingElement.textContent = roles[0];

            return;

        }

        const currentRole = roles[roleIndex];

        if (!deleting) {

            typingElement.textContent =
                currentRole.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentRole.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;

            }

        } else {

            typingElement.textContent =
                currentRole.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {

                deleting = false;

                roleIndex = (roleIndex + 1) % roles.length;

            }

        }

        setTimeout(
            typeEffect,
            deleting ? 45 : 85
        );

    }

    typeEffect();

}


/* ==========================================
   3. SCROLL REVEAL ANIMATIONS
========================================== */

const revealElements =
    document.querySelectorAll(".reveal");


if (prefersReducedMotion) {

    revealElements.forEach(element => {

        element.classList.add("show");

    });

} else if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("show");

    });

}


/* ==========================================
   4. SCROLL PROGRESS BAR
========================================== */

const progressBar = document.createElement("div");

progressBar.id = "scrollProgress";

progressBar.style.position = "fixed";

progressBar.style.top = "0";

progressBar.style.left = "0";

progressBar.style.height = "4px";

progressBar.style.width = "0%";

progressBar.style.background =
    "linear-gradient(90deg, #7655ff, #ff4d9d, #ff9c45)";

progressBar.style.zIndex = "2000";

progressBar.style.transition = "width 0.1s linear";

document.body.appendChild(progressBar);


let scrollFrame = null;


function updateProgress() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

    scrollFrame = null;

}


window.addEventListener("scroll", () => {

    if (scrollFrame === null) {

        scrollFrame = requestAnimationFrame(updateProgress);

    }

}, { passive: true });


/* ==========================================
   5. ACTIVE NAVIGATION HIGHLIGHT
========================================== */

const sections = document.querySelectorAll(
    "section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a[href^='#']"
);


if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        link.classList.remove("current-page");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {

                            link.classList.add("current-page");

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-25% 0px -65% 0px"
        }

    );


    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* ==========================================
   6. FLOATING PROFILE CARDS
========================================== */

const floatingCards =
    document.querySelectorAll(".floating-card");


if (
    !prefersReducedMotion &&
    typeof Element.prototype.animate === "function"
) {

    floatingCards.forEach((card, index) => {

        card.animate(

            [

                {
                    transform: "translateY(0px)"
                },

                {
                    transform: "translateY(-12px)"
                },

                {
                    transform: "translateY(0px)"
                }

            ],

            {

                duration: 3000 + (index * 500),

                iterations: Infinity,

                easing: "ease-in-out"

            }

        );

    });

}


/* ==========================================
   7. PROJECT CARD INTERACTION
========================================== */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "all 0.3s ease";

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* ==========================================
   8. IMAGE ERROR HANDLING
========================================== */

const allImages = document.querySelectorAll("img");


allImages.forEach(img => {

    img.addEventListener("error", () => {

        console.warn("Image could not be loaded:", img.src);

        img.style.display = "none";

        // Your profile initials will appear if
        // the personal photograph is unavailable.

    });


    img.addEventListener("load", () => {

        img.style.display = "block";

    });

});


/* ==========================================
   9. BACK TO TOP BUTTON
========================================== */

const backToTop = document.createElement("button");

backToTop.id = "backToTop";

backToTop.innerHTML = "↑";

backToTop.setAttribute(
    "aria-label",
    "Back to top"
);

backToTop.style.opacity = "0";

backToTop.style.visibility = "hidden";

backToTop.style.transform = "translateY(15px)";


document.body.appendChild(backToTop);


window.addEventListener("scroll", () => {

    if (window.scrollY > 450) {

        backToTop.style.opacity = "1";

        backToTop.style.visibility = "visible";

        backToTop.style.transform = "translateY(0)";

    } else {

        backToTop.style.opacity = "0";

        backToTop.style.visibility = "hidden";

        backToTop.style.transform = "translateY(15px)";

    }

}, { passive: true });


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: prefersReducedMotion ? "auto" : "smooth"

    });

});


/* ==========================================
   10. COPYRIGHT YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* ==========================================
   11. WEBSITE INITIALIZATION
========================================== */

document.body.classList.add("website-ready");


console.log(
    "%cWelcome to Sarthak Shivarkar's Portfolio!",
    "color:#7655ff;font-size:20px;font-weight:bold;"
);

console.log(
    "%cThink. Design. Develop. Create.",
    "color:#ff4d9d;font-size:14px;font-weight:bold;"
);