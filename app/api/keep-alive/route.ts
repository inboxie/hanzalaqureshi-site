import { supabase } from "@/lib/supabase";

// Vercel calls this a few times a day (see vercel.json). Supabase pauses free projects with little database
// activity over a week, and while it is paused the quiz cannot save emails.
export const dynamic = "force-dynamic";

export async function GET() {
  // Visitors are not allowed to read leads, so this returns no rows. It still runs a real query.
  const { error } = await supabase
    .from("saudi_quiz_leads")
    .select("id")
    .limit(1)
    .abortSignal(AbortSignal.timeout(8000));

  if (error) {
    console.error("Supabase keep-alive failed:", error.message);
    return Response.json({ ok: false }, { status: 503 });
  }
  return Response.json({ ok: true });
}
