// Select HTML elements
const heading = document.querySelector("h1");
const googleLink = document.querySelector("a");
const googleImage = document.querySelector("img");

// Update heading
heading.textContent = "Click the Image to Open Google";

// Open Google in a new tab
googleLink.target = "_blank";
googleLink.rel = "noopener noreferrer";

// Add image description
googleImage.alt = "Open Google";
googleImage.title = "Click to visit Google";

// Add smooth transition
googleImage.style.transition = "all 0.3s ease";
googleImage.style.cursor = "pointer";

// Mouse hover effect
googleImage.addEventListener("mouseenter", () => {
    googleImage.style.transform = "scale(1.1)";
    googleImage.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
});

// Remove hover effect
googleImage.addEventListener("mouseleave", () => {
    googleImage.style.transform = "scale(1)";
    googleImage.style.boxShadow = "none";
});

// Click animation
googleImage.addEventListener("click", () => {
    googleImage.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(0.9)" },
            { transform: "scale(1)" }
        ],
        {
            duration: 300
        }
    );

    console.log("Google image clicked!");
});

// Image loading error handling
googleImage.addEventListener("error", () => {
    googleImage.replaceWith("Click here to open Google");
});