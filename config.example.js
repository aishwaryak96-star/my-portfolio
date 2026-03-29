// ─── Supabase configuration ───────────────────────────────────────────────────
// Copy this file to config.js and fill in your real values.
// config.js is listed in .gitignore and will never be committed.
//
// These are PUBLIC keys — the Supabase anon key is safe to ship in client-side
// code. Security is enforced by Row Level Security (RLS) on the database, not
// by hiding the key. Configure your `subscribers` table to allow INSERT only
// from anonymous users (no SELECT, UPDATE, or DELETE).
window.ENV = {
  SUPABASE_URL: 'YOUR_SUPABASE_PROJECT_URL_HERE',  // e.g. https://xxxx.supabase.co
  SUPABASE_KEY: 'YOUR_SUPABASE_ANON_KEY_HERE',     // public anon key from Project Settings → API
};
