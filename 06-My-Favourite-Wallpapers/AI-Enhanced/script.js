document.addEventListener("DOMContentLoaded", function () {

    // Select All Wallpaper Images

    const images = document.querySelectorAll("body > img");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ---------------- SCROLL REVEAL ANIMATION ----------------

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const delay = Number(
                        entry.target.dataset.delay
                    );

                    setTimeout(function () {

                        entry.target.classList.add("show");

                    }, delay);

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.1
        });


        images.forEach(function (image, index) {

            image.classList.add("reveal");

            image.dataset.delay = (index % 4) * 150;

            observer.observe(image);

        });

    }


    // ---------------- 3D IMAGE HOVER EFFECT ----------------

    if (!reducedMotion && window.matchMedia("(hover: hover)").matches) {

        images.forEach(function (image) {

            image.addEventListener("mousemove", function (event) {

                const rect = image.getBoundingClientRect();

                const x = event.clientX - rect.left;

                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;

                const centerY = rect.height / 2;

                const rotateX = (centerY - y) / centerY * 8;

                const rotateY = (x - centerX) / centerX * 8;

                image.style.transform = `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-10px)
                    scale(1.05)
                `;

            });


            image.addEventListener("mouseleave", function () {

                image.style.transform = "";

            });

        });

    }


    // ---------------- CREATE FULLSCREEN GALLERY ----------------

    const lightbox = document.createElement("dialog");

    lightbox.className = "lightbox";

    lightbox.setAttribute("aria-label", "Wallpaper viewer");


    // Create Fullscreen Image

    const fullImage = document.createElement("img");

    fullImage.alt = "Fullscreen wallpaper";


    // Create Close Button

    const closeButton = document.createElement("button");

    closeButton.className = "close-btn";

    closeButton.innerHTML = "&times;";

    closeButton.setAttribute("aria-label", "Close image");


    // Create Previous Button

    const prevButton = document.createElement("button");

    prevButton.className = "prev-btn";

    prevButton.innerHTML = "&#10094;";

    prevButton.setAttribute("aria-label", "Previous image");


    // Create Next Button

    const nextButton = document.createElement("button");

    nextButton.className = "next-btn";

    nextButton.innerHTML = "&#10095;";

    nextButton.setAttribute("aria-label", "Next image");


    // Create Image Counter

    const counter = document.createElement("div");

    counter.className = "image-counter";

    counter.setAttribute("aria-live", "polite");


    // Add Elements to Lightbox

    lightbox.appendChild(fullImage);

    lightbox.appendChild(closeButton);

    lightbox.appendChild(prevButton);

    lightbox.appendChild(nextButton);

    lightbox.appendChild(counter);

    document.body.appendChild(lightbox);


    // ---------------- CURRENT IMAGE INDEX ----------------

    let currentIndex = 0;


    // ---------------- DISPLAY IMAGE ----------------

    function showImage(index) {

        currentIndex = (index + images.length) % images.length;

        fullImage.src = images[currentIndex].src;

        fullImage.alt = images[currentIndex].alt;

        counter.textContent =
            `${currentIndex + 1} / ${images.length}`;


        // Image Transition Animation

        if (!reducedMotion) {

            fullImage.animate(

                [
                    {
                        opacity: 0,
                        transform: "scale(0.85)"
                    },

                    {
                        opacity: 1,
                        transform: "scale(1)"
                    }
                ],

                {
                    duration: 400,
                    easing: "ease-out"
                }

            );

        }

    }


    // ---------------- OPEN FULLSCREEN IMAGE ----------------

    function openLightbox(index) {

        showImage(index);

        lightbox.showModal();

        document.body.style.overflow = "hidden";

    }


    images.forEach(function (image, index) {

        image.tabIndex = 0;

        image.setAttribute("role", "button");

        image.setAttribute(
            "aria-label",
            `Open wallpaper ${index + 1}`
        );

        image.addEventListener("click", function () {

            openLightbox(index);

        });


        // Keyboard Accessibility

        image.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openLightbox(index);
            }

        });

    });


    // ---------------- CLOSE FULLSCREEN IMAGE ----------------

    closeButton.addEventListener("click", function () {

        lightbox.close();

    });


    lightbox.addEventListener("close", function () {

        document.body.style.overflow = "";

    });


    // Close When Clicking Outside Image

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.close();
        }

    });


    // ---------------- NEXT IMAGE ----------------

    nextButton.addEventListener("click", function () {

        showImage(currentIndex + 1);

    });


    // ---------------- PREVIOUS IMAGE ----------------

    prevButton.addEventListener("click", function () {

        showImage(currentIndex - 1);

    });


    // ---------------- KEYBOARD CONTROLS ----------------

    document.addEventListener("keydown", function (event) {

        if (!lightbox.open) {
            return;
        }

        if (event.key === "ArrowRight") {

            showImage(currentIndex + 1);

        }

        if (event.key === "ArrowLeft") {

            showImage(currentIndex - 1);

        }

        if (event.key === "Escape") {

            lightbox.close();

        }

    });


    // ---------------- MOBILE SWIPE EFFECT ----------------

    let touchStartX = 0;

    let touchEndX = 0;

    lightbox.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

    }, {
        passive: true
    });


    lightbox.addEventListener("touchend", function (event) {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (difference > 60) {

            showImage(currentIndex + 1);

        } else if (difference < -60) {

            showImage(currentIndex - 1);

        }

    }, {
        passive: true
    });

});