import supabaseClient from "./supabase.js";

async function checkUser() {

    const {
        data: { user }
    } = await supabaseClient.auth.getUser();

    if (!user) {
        window.location.href = "./login.html";
        return;
    }


}

checkUser();