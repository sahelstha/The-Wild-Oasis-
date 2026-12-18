import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://rbqfalkhitrvcitdazcv.supabase.co";
const supabaseKey = "sb_publishable_94wFfOn33EKY0EmDVujTSQ_vKBlgz_5";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
