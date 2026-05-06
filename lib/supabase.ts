import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials not configured. Some features may not work.");
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder_key"
);

export interface Purchase {
  id: string;
  stripe_session_id: string;
  email: string;
  amount: number;
  status: string;
  download_token: string;
  created_at: string;
}

export async function recordPurchase(
  sessionId: string,
  email: string,
  amount: number
): Promise<string> {
  const downloadToken = generateToken();

  const { error } = await supabase.from("purchases").insert({
    stripe_session_id: sessionId,
    email,
    amount,
    status: "completed",
    download_token: downloadToken,
  });

  if (error) {
    console.error("Error recording purchase:", error);
    // Return token anyway so download still works
  }

  return downloadToken;
}

export async function getPurchaseByToken(
  token: string
): Promise<Purchase | null> {
  const { data, error } = await supabase
    .from("purchases")
    .select("*")
    .eq("download_token", token)
    .single();

  if (error) {
    console.error("Error fetching purchase:", error);
    return null;
  }

  return data;
}

export async function getPurchaseBySessionId(
  sessionId: string
): Promise<Purchase | null> {
  const { data, error } = await supabase
    .from("purchases")
    .select("*")
    .eq("stripe_session_id", sessionId)
    .single();

  if (error) {
    console.error("Error fetching purchase by session:", error);
    return null;
  }

  return data;
}

function generateToken(): string {
  const array = new Uint8Array(32);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(array);
  } else {
    for (let i = 0; i < array.length; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(array)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
