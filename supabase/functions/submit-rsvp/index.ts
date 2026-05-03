const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_sheets/v4";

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
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    const GOOGLE_SHEETS_API_KEY = Deno.env.get("GOOGLE_SHEETS_API_KEY");
    const RSVP_SHEET_ID = Deno.env.get("RSVP_SHEET_ID");

    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");
    if (!GOOGLE_SHEETS_API_KEY) throw new Error("GOOGLE_SHEETS_API_KEY is not configured");
    if (!RSVP_SHEET_ID) throw new Error("RSVP_SHEET_ID is not configured");

    const body = (await req.json()) as RsvpPayload;

    // Basic validation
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

    const row = [
      new Date().toISOString(),
      body.name.trim(),
      body.email.trim(),
      body.attending,
      body.starter ?? "",
      body.main ?? "",
      body.dessert ?? "",
      body.dietary ?? "",
      body.parking ?? "",
      body.message ?? "",
    ];

    const range = "Sheet1!A1";
    const url = `${GATEWAY_URL}/spreadsheets/${RSVP_SHEET_ID}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "X-Connection-Api-Key": GOOGLE_SHEETS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [row] }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Google Sheets append failed [${response.status}]: ${JSON.stringify(data)}`);
    }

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
