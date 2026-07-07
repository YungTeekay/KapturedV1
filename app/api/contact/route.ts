import { NextResponse } from "next/server";

/**
 * Stubbed contact endpoint for the mockup.
 * It validates presence of the core fields, logs the payload, and returns ok.
 *
 * ⇩ TO GO LIVE: plug an email provider in here (e.g. Resend):
 *
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: "site@kaptured.studio",
 *     to: "hello@kaptured.studio",
 *     subject: `New enquiry — ${body.service}`,
 *     replyTo: body.email,
 *     text: `...`,
 *   });
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body?.name || !body?.email || !body?.message) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    // Placeholder: this is where the enquiry would be emailed/stored.
    console.log("[contact] new enquiry:", body);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }
}
