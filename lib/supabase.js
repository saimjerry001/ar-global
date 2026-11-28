import { createClient } from "@supabase/supabase-js";

// The publishable (anon) key is designed to be public and ships in the browser.
// Security is enforced by Supabase Row Level Security, not by hiding this key.
const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ialtmikjijevkiixownr.supabase.co";
const anon =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_I1CN-monjADqoFecKUdF3Q_LmNbwMlN";

export const supabase = createClient(url, anon);
