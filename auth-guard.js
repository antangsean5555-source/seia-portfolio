
import { supabase } from "./supabase.js";

/* =========================================
   01. SEIA AUTHENTICATION CHECK
========================================= */

// Check if the user has an active session
async function checkAuthentication() {

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error("SEIA authentication error:", error);
        return false;
    }

    return !!data.session;
}


/* =========================================
   02. DETECT 3D GALLERY DESTINATION
========================================= */

function getGalleryDestination(image) {

    const imagePath = image.getAttribute("src");

    if (imagePath.includes("/magazine/")) {
        return "magazine.html";
    }

    if (imagePath.includes("/poster/")) {
        return "poster.html";
    }

    if (imagePath.includes("/advertising/")) {
        return "advertising.html";
    }

    if (imagePath.includes("/other-works/")) {
        return "others.html";
    }

    return null;
}


/* =========================================
   03. PROTECT CATEGORY BOXES
       AND 3D ROTATING GALLERY
========================================= */

document.addEventListener("click", async (event) => {

    const protectedElement = event.target.closest(
        "[data-requires-auth], .gallery-ring img"
    );

    if (!protectedElement) return;

    // Prevent other scripts from navigating first
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    // Identify destination
    let destination;

    if (protectedElement.matches(".gallery-ring img")) {

        destination = getGalleryDestination(protectedElement);

    } else {

        destination = protectedElement.href;

    }

    if (!destination) return;

    // Check Supabase authentication
    const isAuthenticated = await checkAuthentication();

    if (isAuthenticated) {

        // Allow authenticated users to continue
        window.location.href = destination;

    } else {

        // Save the intended destination
        sessionStorage.setItem(
            "seia_redirect",
            destination
        );

        // Send visitors to login
        window.location.href = "login.html";

    }

}, true);


/* =========================================
   04. PROTECT CATEGORY PAGES
       AGAINST DIRECT URL ACCESS
========================================= */

async function protectCategoryPages() {

    const protectedPages = [
        "magazine.html",
        "poster.html",
        "advertising.html",
        "others.html"
    ];

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    // Only check protected category pages
    if (!protectedPages.includes(currentPage)) return;

    const isAuthenticated = await checkAuthentication();

    if (!isAuthenticated) {

        // Save the requested page
        sessionStorage.setItem(
            "seia_redirect",
            window.location.href
        );

        // Redirect unauthorized visitors
        window.location.replace("login.html");

    }

}

protectCategoryPages();


/* =========================================
   05. KEEP AUTHENTICATION UPDATED
========================================= */

supabase.auth.onAuthStateChange((event, session) => {

    console.log(
        "SEIA authentication status:",
        event,
        !!session
    );

});
