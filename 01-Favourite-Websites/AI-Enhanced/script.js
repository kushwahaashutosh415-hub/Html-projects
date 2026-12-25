// Select all website links
const links = document.querySelectorAll("a");

// Add functionality to each link
links.forEach((link) => {

    // Open website in a new tab
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Mouse hover effect
    link.addEventListener("mouseenter", () => {
        link.style.transform = "scale(1.1)";
    });

    // Remove hover effect
    link.addEventListener("mouseleave", () => {
        link.style.transform = "scale(1)";
    });

    // Display message in console when clicked
    link.addEventListener("click", () => {
        console.log(`Opening ${link.textContent}...`);
    });

    // Smooth animation
    link.style.display = "inline-block";
    link.style.transition = "transform 0.3s ease";
});

// Change heading according to time
const heading = document.querySelector("h1");
const hour = new Date().getHours();

if (hour < 12) {
    heading.textContent = "Good Morning! My Favourite Websites";
} else if (hour < 18) {
    heading.textContent = "Good Afternoon! My Favourite Websites";
} else {
    heading.textContent = "Good Evening! My Favourite Websites";
}