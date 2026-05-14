import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Neplatný e-mail." },
      { status: 400 },
    );
  }

  // STUB: integrate Resend / Mailchimp / etc. here.
  // For now we just log and return success.
  if (process.env.NODE_ENV !== "production") {
    console.info("[newsletter] subscribe stub:", parsed.data.email);
  }

  return NextResponse.json({ ok: true });
}
