import { NextResponse } from "next/server";
import { z } from "zod";
import { buildLeadEmail } from "@/lib/email/leadEmail";
import { sendEmail } from "@/lib/email/sendEmail";
import { toLead } from "@/lib/leads/lead";
import { clientIpFrom, rateLimit } from "@/lib/rate-limit";
import { contactFormSchema, honeypotField } from "@/lib/validation/contact";
import { sendWhatsAppNotification } from "@/lib/whatsapp/sendWhatsAppNotification";

// Resend + nodemailer need the Node runtime, not Edge.
export const runtime = "nodejs";

/** A filled hidden field means a bot filled the form programmatically. */
function isHoneypotTripped(body: unknown): boolean {
  if (typeof body !== "object" || body === null) {
    return false;
  }
  const value = (body as Record<string, unknown>)[honeypotField];
  return typeof value === "string" && value.trim().length > 0;
}

/** Handles a contact submission: rate-limit → honeypot → validate → email → WhatsApp. */
export async function POST(request: Request): Promise<NextResponse> {
  const limit = rateLimit(`contact:${clientIpFrom(request.headers)}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  // Silently accept spam so bots can't learn they were caught, but send nothing.
  if (isHoneypotTripped(body)) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fields: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 },
    );
  }

  const lead = toLead(parsed.data, new Date().toISOString());

  const email = await sendEmail({
    to: process.env.CONTACT_TO_EMAIL ?? "support@gkpulsegrid.com",
    replyTo: lead.email,
    ...buildLeadEmail(lead),
  });

  if (!email.ok) {
    console.error("[contact] Email send failed:", email.error);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message. Please try again, or email us directly." },
      { status: 502 },
    );
  }

  // Best-effort: a WhatsApp problem must never fail a submission the email carried.
  const whatsapp = await sendWhatsAppNotification(lead);
  if (!whatsapp.ok && !whatsapp.skipped) {
    console.warn("[contact] Lead emailed, but the WhatsApp notification did not send.");
  }

  return NextResponse.json({ ok: true });
}
