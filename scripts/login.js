import supabaseClient from "./supabase.js";

console.log("login.js loaded");

const loginForm = document.getElementById("login-form");

console.log("Login form:", loginForm);

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("Form submitted");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    console.log("Email:", email);
    console.log("Password entered:", password.length > 0);

    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        console.error("LOGIN ERROR:", error);
        alert(error.message);
        return;
    }

    console.log("LOGIN SUCCESS:", data.user);

    window.location.href = "./dashboard.html";
});