
/* =========================================
   01. SEIA HEADER SCROLL INTERACTION
========================================= */

// Get the website header
const header = document.querySelector(".site-header");

// Check the scroll position
function updateHeader() {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("is-compact");

    } else {

        header.classList.remove("is-compact");

    }

}

// Listen for scrolling
window.addEventListener("scroll", updateHeader, {
    passive: true
});

// Set the correct header state when the page loads
updateHeader();



/* =========================================
   02. SEIA DARK MODE
========================================= */

// Get the dark mode button
const themeButton = document.getElementById("theme-toggle");

// Read the previously saved theme
const savedTheme = localStorage.getItem("seia-theme");

// Apply the saved theme
if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}

// Update the button text
if (themeButton) {

    themeButton.textContent =
        document.body.classList.contains("dark-mode")
            ? "Light Mode"
            : "Dark Mode";


    // Listen for button clicks
    themeButton.addEventListener("click", function() {

        // Switch between light and dark mode
        document.body.classList.toggle("dark-mode");

        // Check if dark mode is active
        const isDark =
            document.body.classList.contains("dark-mode");

        // Update the button and save the preference
        if (isDark) {

            themeButton.textContent = "Light Mode";

            localStorage.setItem("seia-theme", "dark");

        } else {

            themeButton.textContent = "Dark Mode";

            localStorage.setItem("seia-theme", "light");

        }

    });

}



/* =========================================
   03. SEIA CATEGORY INTERACTION
========================================= */

// Get all portfolio category cards
const categoryCards = document.querySelectorAll(".category-card");

// Loop through every category card
categoryCards.forEach(function(card) {

    // Listen for a click
    card.addEventListener("click", function() {

        // Remove active state from all cards
        categoryCards.forEach(function(item) {

            item.classList.remove("is-active");

        });

        // Activate the selected card
        card.classList.add("is-active");

    });

});



/* =========================================
   04. PROJECT IMAGE EDGE COLOR DETECTION
========================================= */

// Get all project images
const projectImages = document.querySelectorAll(".project-image");


// Function for detecting the dominant edge color
function getImageEdgeColor(image) {

    // Create a temporary canvas
    const canvas = document.createElement("canvas");

    const context = canvas.getContext("2d", {
        willReadFrequently: true
    });

    // Stop if canvas context is unavailable
    if (!context) {
        return "rgb(180, 180, 180)";
    }

    // Set the canvas size
    const sampleSize = 50;

    canvas.width = sampleSize;
    canvas.height = sampleSize;

    // Draw the image into the canvas
    context.drawImage(
        image,
        0,
        0,
        sampleSize,
        sampleSize
    );

    // Get image pixel information
    const imageData = context.getImageData(
        0,
        0,
        sampleSize,
        sampleSize
    );

    const pixels = imageData.data;

    // Store sampled edge colors
    const colors = [];

    // Sample the outer edges of the image
    for (let y = 0; y < sampleSize; y++) {

        for (let x = 0; x < sampleSize; x++) {

            const isEdge =
                x < 5 ||
                x >= sampleSize - 5 ||
                y < 5 ||
                y >= sampleSize - 5;

            if (isEdge) {

                const index = (y * sampleSize + x) * 4;

                const red = pixels[index];
                const green = pixels[index + 1];
                const blue = pixels[index + 2];
                const alpha = pixels[index + 3];

                if (alpha > 200) {

                    colors.push({
                        red: red,
                        green: green,
                        blue: blue
                    });

                }

            }

        }

    }

    // Calculate the average edge color
    let totalRed = 0;
    let totalGreen = 0;
    let totalBlue = 0;

    colors.forEach(function(color) {

        totalRed += color.red;
        totalGreen += color.green;
        totalBlue += color.blue;

    });

    const totalColors = colors.length;

    // Return a fallback color if no pixels were found
    if (totalColors === 0) {

        return "rgb(180, 180, 180)";

    }

    const averageRed = Math.round(totalRed / totalColors);
    const averageGreen = Math.round(totalGreen / totalColors);
    const averageBlue = Math.round(totalBlue / totalColors);

    return `rgb(${averageRed}, ${averageGreen}, ${averageBlue})`;

}


// Apply detected edge color to each project card
function applyImageGlow() {

    projectImages.forEach(function(image) {

        function detectColor() {

            try {

                const edgeColor = getImageEdgeColor(image);

                // Save the detected color as a CSS variable
                const card = image.closest(".project-card");

                if (card) {

                    card.style.setProperty(
                        "--glow-color",
                        edgeColor
                    );

                }

            } catch (error) {

                console.warn(
                    "SEIA could not detect this image color:",
                    image.src,
                    error
                );

            }

        }

        // Detect color after the image loads
        if (image.complete && image.naturalWidth > 0) {

            detectColor();

        } else {

            image.addEventListener("load", detectColor, {
                once: true
            });

        }

    });

}


// Start image color detection
applyImageGlow();





/* =========================================
   05. IMMERSIVE 3D ROTATING GALLERY
========================================= */

const galleryRing = document.querySelector(".gallery-ring");

if (galleryRing) {

    const galleryImages = galleryRing.querySelectorAll("img");

    const totalImages = galleryImages.length;

    const angle = 360 / totalImages;

    const radius = 480;

    galleryImages.forEach(function(image, index) {

        const rotation = index * angle;

        image.style.transform =
            `rotateY(${rotation}deg) translateZ(${radius}px)`;

        // Make each image clickable
        image.addEventListener("click", function() {

            const imagePath = image.getAttribute("src");

            let targetPage = "";

            if (imagePath.includes("/magazine/")) {
                targetPage = "magazine.html";
            }

            else if (imagePath.includes("/poster/")) {
                targetPage = "poster.html";
            }

            else if (imagePath.includes("/advertising/")) {
                targetPage = "advertising.html";
            }

            else if (imagePath.includes("/other-works/")) {
                targetPage = "others.html";
            }

            if (targetPage) {

                window.location.href = targetPage;

            }

        });

    });

}



/* =========================================
   06. SEIA PROJECT CARD INTERACTION
   SINGLE CLICK TO REVEAL INFORMATION
========================================= */

// Get all project cards
const projectCards = document.querySelectorAll(".project-card");

// Loop through every project card
projectCards.forEach(function(card) {

    // Listen for clicks
    card.addEventListener("click", function(event) {

        // Do not interfere with links inside the card
        if (event.target.closest("a")) {

            return;

        }

        // Check if the selected card is already open
        const detailsOpen =
            card.classList.contains("is-details-open");


        // Close all other project cards
        projectCards.forEach(function(otherCard) {

            if (otherCard !== card) {

                otherCard.classList.remove("is-expanded");

                otherCard.classList.remove("is-details-open");

            }

        });


        // Toggle the selected card
        if (!detailsOpen) {

            card.classList.add("is-expanded");

            card.classList.add("is-details-open");

        } else {

            card.classList.remove("is-expanded");

            card.classList.remove("is-details-open");

        }

    });

});



/* =========================================
   07. SEIA CATEGORY NAVIGATION
========================================= */

// Get all project category links
const projectCategoryLinks = document.querySelectorAll(
    ".project-details a"
);


// Listen for category link clicks
projectCategoryLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Close all expanded cards
        projectCards.forEach(function(card) {

            card.classList.remove("is-expanded");

            card.classList.remove("is-details-open");

        });

    });

});
