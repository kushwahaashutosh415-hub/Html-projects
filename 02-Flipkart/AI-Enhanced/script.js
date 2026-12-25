// Select elements
const logo = document.querySelector("header div");
const navLinks = document.querySelectorAll("header a");
const flipkartLink = document.querySelector("main a");
const footer = document.querySelector("footer");
const paragraph = document.querySelector("main p");

// Correct logo spelling
logo.textContent = "Flipkart";

// Logo click functionality
logo.style.cursor = "pointer";

logo.addEventListener("click", () => {
    window.location.reload();
});

// Navigation functionality
navLinks.forEach((link) => {

    // Smooth hover effect
    link.style.transition = "0.3s";

    link.addEventListener("mouseenter", () => {
        link.style.color = "#ffcc00";
    });

    link.addEventListener("mouseleave", () => {
        link.style.color = "";
    });

    // Navigation click events
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const page = link.textContent.trim();

        if (page === "Home") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else if (page === "About") {
            alert("Welcome to Flipkart! Explore millions of products.");
        } else if (page === "Contact") {
            alert("Visit the official Flipkart Help Centre for support.");
        }
    });
});

// Open official Flipkart website in a new tab
flipkartLink.target = "_blank";
flipkartLink.rel = "noopener noreferrer";

// Paragraph fade-in animation
paragraph.animate(
    [
        { opacity: 0, transform: "translateY(30px)" },
        { opacity: 1, transform: "translateY(0)" }
    ],
    {
        duration: 1000,
        easing: "ease-out"
    }
);

// Automatically update copyright year
const year = new Date().getFullYear();

footer.innerHTML = `Copyright © ${year} Flipkart | All Rights Reserved`;