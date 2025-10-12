// Supabase Configuration
// URL dan ANON KEY dari project Supabase
const SUPABASE_URL = "https://ozjswibkllchkfunalla.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96anN3aWJrbGxjaGtmdW5hbGxhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyNTM4NjgsImV4cCI6MjA3NTgyOTg2OH0.D1GEyPPehGCtV3TmK_ulF1AkiYXA2PzfHcvIhwoFTVs";

// Inisialisasi Supabase Client
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
