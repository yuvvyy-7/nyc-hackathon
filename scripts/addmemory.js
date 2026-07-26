import supabaseClient from "./supabase.js";

const memoryForm = document.getElementById("memory-form");

const message = document.getElementById("memory-message");

memoryForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title =
        document.getElementById("memory-title").value.trim();

    const content =
        document.getElementById("memory-content").value.trim();

    const memoryType =
        document.getElementById("memory-type").value;


    // Get currently logged-in user

    const {
        data: { user },
        error: userError
    } = await supabaseClient.auth.getUser();


    if (userError) {

        console.error(userError);

        message.textContent =
            "Something went wrong. Please try again.";

        return;
    }


    // Make sure user is logged in

    if (!user) {

        message.textContent =
            "You need to be logged in to save a memory.";

        setTimeout(() => {
            window.location.href = "./login.html";
        }, 1500);

        return;
    }


    // Insert memory into Supabase

    const { data, error } = await supabaseClient
        .from("memories")
        .insert([
            {
                user_id: user.id,
                title: title,
                content: content,
                memory_type: memoryType
            }
        ])
        .select();


    if (error) {

        console.error("Error saving memory:", error);

        message.textContent =
            error.message;

        return;
    }


    console.log("Memory saved:", data);

    message.textContent =
        "Your memory has been kept ✦";


    // Clear form

    memoryForm.reset();

});