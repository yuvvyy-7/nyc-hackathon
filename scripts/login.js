import supabaseClient from "./supabase.js";

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        console.error(error.message);
        alert(error.message);
        return;
    }
    console.log("logged in");

    window.location.href = './dashboard.html';
});