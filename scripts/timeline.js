import supabaseClient from "./supabase.js";


const timeline = document.getElementById("timeline");

const loading = document.getElementById("loading");

const emptyState = document.getElementById("empty-state");



// Get logged-in user

const {
    data: { user },
    error: userError
} = await supabaseClient.auth.getUser();



if (userError) {

    console.error(
        "Error getting user:",
        userError
    );

    loading.textContent =
        "Unable to load your account.";

}



// If user isn't logged in

if (!user) {

    window.location.href =
        "./login.html";

}



// Fetch memories

const {
    data: memories,
    error
} = await supabaseClient

    .from("memories")

    .select("*")

    .eq("user_id", user.id)

    .order("created_at", {
        ascending: false
    });



if (error) {

    console.error(
        "Error fetching memories:",
        error
    );

    loading.textContent =
        "Something went wrong while loading your memories.";

}



// Stop loading

loading.classList.add("hidden");



// No memories

if (!memories || memories.length === 0) {

    emptyState.classList.remove("hidden");

}



// We have memories

else {

    timeline.classList.remove("hidden");


    memories.forEach(memory => {

        const memoryElement =
            createTimelineMemory(memory);

        timeline.appendChild(
            memoryElement
        );

    });

}



// Create timeline item

function createTimelineMemory(memory) {

    const wrapper =
        document.createElement("div");


    wrapper.className =
        "relative pl-16 pb-10";



    // Timeline dot

    const dot =
        document.createElement("div");


    dot.className =
        "absolute left-3.5 top-2 w-5 h-5 bg-zinc-700 border-4 border-zinc-200 rounded-full";



    // Card

    const card =
        document.createElement("div");


    card.className =
        "bg-zinc-300 border border-zinc-400 rounded-xl p-6 shadow-sm hover:shadow-md transition";



    // Date

    const date =
        new Date(memory.created_at);


    const formattedDate =
        date.toLocaleDateString(
            "en-US",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    const formattedTime =
        date.toLocaleTimeString(
            "en-US",
            {
                hour: "numeric",
                minute: "2-digit"
            }
        );



    // Type label

    const type =
        getMemoryType(memory.memory_type);



    card.innerHTML = `

        <div class="flex items-center justify-between mb-3">

            <span class="text-xs uppercase tracking-wider text-zinc-500">
                ${type}
            </span>

            <span class="text-xs text-zinc-500">
                ${formattedDate} · ${formattedTime}
            </span>

        </div>


        <h2 class="text-2xl mb-3">
            ${escapeHTML(memory.title)}
        </h2>


        <p class="text-zinc-700 leading-relaxed whitespace-pre-wrap">
            ${escapeHTML(memory.content)}
        </p>

    `;



    wrapper.appendChild(dot);

    wrapper.appendChild(card);


    return wrapper;

}



// Memory type formatting

function getMemoryType(type) {

    const types = {

        memory: "🧠 Memory",

        promise: "🤝 Promise",

        idea: "💡 Idea",

        note: "📝 Note"

    };


    return types[type] ||
        "📝 Note";

}



// Prevent HTML injection

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}