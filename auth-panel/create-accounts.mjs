import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xjhrhppzkgsunvvtpfsa.supabase.co";
const supabaseAnonKey = "sb_publishable_sRBABaQfPVXS_DOi750cog_qT1Yv1Q1";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createAccounts() {
  console.log("Creating Admin account...");
  const { data: adminData, error: adminError } = await supabase.auth.signUp({
    email: "admin@devcraft.com",
    password: "Password123!",
    options: {
      data: {
        name: "Admin User",
        role: "admin"
      }
    }
  });

  if (adminError) {
    console.error("Failed to create admin:", adminError.message);
  } else {
    console.log("Admin account created successfully:", adminData.user.email);
  }

  console.log("Creating Developer account...");
  const { data: devData, error: devError } = await supabase.auth.signUp({
    email: "developer@devcraft.com",
    password: "Password123!",
    options: {
      data: {
        name: "Developer User",
        role: "developer"
      }
    }
  });

  if (devError) {
    console.error("Failed to create developer:", devError.message);
  } else {
    console.log("Developer account created successfully:", devData.user.email);
  }
}

createAccounts();
