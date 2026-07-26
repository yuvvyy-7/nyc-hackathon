import supabaseClient from "./supabase.js";

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password
    });

    if (error) {
        console.error(error.message);
        alert(error.message);
        return;
    }

    alert("Account created successfully!");

    window.location.href = "./login.html";
});