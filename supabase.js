
import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// SEIA SUPABASE CONNECTION
const SUPABASE_URL =
    "https://mycbvabgjhbkyightiyi.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable__m44CLrJgQv22w57d99Grg_ORsQHWZ-";

// CREATE SUPABASE CLIENT
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
