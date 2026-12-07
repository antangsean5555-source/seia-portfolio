
import { supabase } from "./supabase.js";

// GET ACCOUNT ELEMENTS
const accountName = document.getElementById("account-name");
const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");
const logoutButton = document.getElementById("logout-button");

// CHECK CURRENT USER
async function loadAccount() {

    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        window.location.replace("login.html");
        return;
    }

    const user = data.user;

    const fullName =
        user.user_metadata?.full_name || "SEIA Member";

    accountName.textContent = fullName;
    profileName.textContent = fullName;
    profileEmail.textContent = user.email || "No email available";

}

// LOG OUT
logoutButton.addEventListener("click", async () => {

    logoutButton.disabled = true;
    logoutButton.textContent = "Logging out...";

    const { error } = await supabase.auth.signOut();

    if (error) {
        logoutButton.disabled = false;
        logoutButton.textContent = "Log Out";
        alert(error.message);
        return;
    }

    window.location.replace("login.html");

});

// LOAD ACCOUNT
loadAccount();
