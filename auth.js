
import { supabase } from "./supabase.js";

// GET HTML ELEMENTS
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");

const authTitle = document.getElementById("auth-title");
const authDescription = document.getElementById("auth-description");
const authMessage = document.getElementById("auth-message");

// SHOW MESSAGE
function showMessage(message, isError = false) {
    authMessage.textContent = message;
    authMessage.style.color = isError ? "#c0392b" : "#39845a";
}

// SWITCH BETWEEN LOGIN AND SIGN UP
loginTab.addEventListener("click", () => {

    loginForm.hidden = false;
    signupForm.hidden = true;

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    authTitle.textContent = "Welcome Back.";
    authDescription.textContent =
        "Sign in to access your account.";

    showMessage("");

});

signupTab.addEventListener("click", () => {

    loginForm.hidden = true;
    signupForm.hidden = false;

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    authTitle.textContent = "Join SEIA.";
    authDescription.textContent =
        "Create your own SEIA account.";

    showMessage("");

});

// SIGN UP FUNCTION
signupForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;

    showMessage("Creating your account...");

    const { data, error } = await supabase.auth.signUp({

        email: email,
        password: password,

        options: {
            data: {
                full_name: name
            }
        }

    });

    if (error) {
        showMessage(error.message, true);
        return;
    }

    if (data.session) {
        showMessage("Account created successfully! You are now signed in.");
        const destination =
            sessionStorage.getItem("seia_redirect");

        sessionStorage.removeItem("seia_redirect");

        window.location.href =
            destination || "account.html";
    } else {
        showMessage(
            "Account created! Please check your email to confirm your account."
        );
    }

});

// LOGIN FUNCTION
loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    showMessage("Signing in...");

    const { data, error } = await supabase.auth.signInWithPassword({

        email: email,
        password: password

    });

    if (error) {
        showMessage(error.message, true);
        return;
    }

    showMessage("Login successful!");

    const redirectPage =
    sessionStorage.getItem("seia_redirect");

if (redirectPage) {

    sessionStorage.removeItem("seia_redirect");

    window.location.href = redirectPage;

} else {

    window.location.href = "account.html";

}

});
