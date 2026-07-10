import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xjhrhppzkgsunvvtpfsa.supabase.co";
const supabaseAnonKey = "sb_publishable_sRBABaQfPVXS_DOi750cog_qT1Yv1Q1";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testLogin() {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: "admin@devcraft.com",
    password: "Password123!"
  });

  if (error) {
    console.error("Login failed:", error.message);
  } else {
    console.log("Login successful! User ID:", data.user.id);
  }
}

testLogin();
