// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navMenu.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });
}


// =========================
// TYPING EFFECT
// =========================

const typingElement = document.getElementById("typing");

const words = [
    "AI solutions.",
    "ML systems.",
    "web experiences.",
    "things that matter."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) {
        return;
    }

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 90
    );
}

typeEffect();


// =========================
// PARTICLES
// =========================

const particlesContainer =
    document.getElementById("particles");

if (particlesContainer) {

    for (let i = 0; i < 45; i++) {

        const particle =
            document.createElement("div");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            8 + Math.random() * 15 + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        particlesContainer.appendChild(particle);
    }
}


// =========================
// SCROLL REVEAL
// =========================

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(
                        entry.target
                    );
                }
            });
        },
        {
            threshold: 0.15
        }
    );

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// =========================
// ACTIVE NAVIGATION
// =========================

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }
    });
});


// =========================
// COUNTER ANIMATION
// =========================

const counters =
    document.querySelectorAll(".counter");

const counterObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) {
                    return;
                }

                const counter =
                    entry.target;

                const target =
                    Number(counter.dataset.target);

                let current = 0;

                const increment =
                    Math.max(1, Math.ceil(target / 40));

                function updateCounter() {

                    current += increment;

                    if (current >= target) {

                        counter.textContent =
                            target;

                        return;
                    }

                    counter.textContent =
                        current;

                    requestAnimationFrame(
                        updateCounter
                    );
                }

                updateCounter();

                counterObserver.unobserve(counter);
            });
        }
    );

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});


// =========================
// MAGNETIC BUTTONS
// =========================

const magneticButtons =
    document.querySelectorAll(".magnetic");

magneticButtons.forEach(function (button) {

    button.addEventListener("mousemove", function (event) {

        const rect =
            button.getBoundingClientRect();

        const x =
            event.clientX -
            rect.left -
            rect.width / 2;

        const y =
            event.clientY -
            rect.top -
            rect.height / 2;

        button.style.transform =
            "translate(" +
            x * 0.12 +
            "px, " +
            y * 0.12 +
            "px)";
    });

    button.addEventListener("mouseleave", function () {

        button.style.transform =
            "translate(0, 0)";
    });
});


// =========================
// PROJECT CARD TILT
// =========================

const cards =
    document.querySelectorAll(".project-card");

cards.forEach(function (card) {

    card.addEventListener("mousemove", function (event) {

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const rotateX =
            ((y / rect.height) - 0.5) * -5;

        const rotateY =
            ((x / rect.width) - 0.5) * 5;

        card.style.transform =
            "perspective(1000px) " +
            "rotateX(" + rotateX + "deg) " +
            "rotateY(" + rotateY + "deg) " +
            "translateY(-8px)";
    });

    card.addEventListener("mouseleave", function () {

        card.style.transform =
            "perspective(1000px) " +
            "rotateX(0deg) " +
            "rotateY(0deg) " +
            "translateY(0)";
    });
});