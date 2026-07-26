const supabaseClient = window.supabase.createClient(
    "https://llciaqgktbghojlpjatp.supabase.co",
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsY2lhcWdrdGJnaG9qbHBqYXRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNDEzMzQsImV4cCI6MjEwMDYxNzMzNH0.Iw_wNogSOFylDSFmUAiKAEkNJR4pW2zwc_nsiEgxRZg"
);

console.log("Connected to Supabase");

export default supabaseClient;