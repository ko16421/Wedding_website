import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface RsvpPayload {
  name: string;
  email: string;
  attending: string;
  starter?: string;
  main?: string;
  dessert?: string;
  dietary?: string;
  parking?: string;
  message?: string;
}

function isString(v: unknown, max = 2000): v is string {
  return typeof v === "string" && v.length <= max;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const body = (await req.json()) as RsvpPayload;

    if (
      !isString(body.name, 200) || !body.name.trim() ||
      !isString(body.email, 320) || !body.email.includes("@") ||
      !isString(body.attending, 100) || !body.attending.trim()
    ) {
      return new Response(JSON.stringify({ error: "Invalid input" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

    const { error } = await supabase.from("rsvps").insert({
      name: body.name.trim(),
      email: body.email.trim(),
      attending: body.attending,
      starter: body.starter ?? null,
      main: body.main ?? null,
      dessert: body.dessert ?? null,
      dietary: body.dietary ?? null,
      parking: body.parking ?? null,
      message: body.message ?? null,
    });

    if (error) throw error;

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    console.error("submit-rsvp error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ success: false, error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
