
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    // Open and close menu
    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

}


// =========================
// BACK TO TOP BUTTON
// =========================

const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    // Show button when scrolling
    window.addEventListener("scroll", function () {

        backToTop.hidden = window.scrollY <= 300;

    }, { passive: true });

    // Scroll to top smoothly
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =========================
// TYPING EFFECT
// =========================

const typingText = document.getElementById("typing-text");

if (typingText) {

    const words = [
        "Web Developer",
        "Programmer",
        "IT Student"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        // Add or remove characters
        if (deleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        typingText.textContent = currentWord.substring(0, charIndex);

        // Set typing speed
        let speed = deleting ? 50 : 100;

        // Pause before deleting
        if (!deleting && charIndex === currentWord.length) {

            deleting = true;
            speed = 1500;

        }

        // Move to the next word
        else if (deleting && charIndex === 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;

        }

        setTimeout(typeEffect, speed);

    }

    // Start typing animation
    typeEffect();

}
