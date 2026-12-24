
const heroImage = document.querySelector(".hero-image");

if (heroImage) {
    heroImage.addEventListener("mousemove", (e) => {
        const rect = heroImage.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 18;
        const rotateX = ((y / rect.height) - 0.5) * -18;

        heroImage.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    heroImage.addEventListener("mouseleave", () => {
        heroImage.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
}

// Smooth entrance animation
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
        ".hero-content, .hero-image"
    );

    elements.forEach((element, index) => {
        element.style.opacity = "0";
        element.style.transform += " translateY(25px)";

        setTimeout(() => {
            element.style.transition =
                "opacity 1s ease, transform 1s ease";

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }, 300 + index * 300);
    });
});

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section-heading, .about, .skills, .projects, .contact, .contact-container, .footer, .project-card"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// 3D PROJECT CARD TILT
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
    });
});

// DARK / LIGHT MODE
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "dark");
    }
});

// SAVE THEME PREFERENCE
if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙";
}