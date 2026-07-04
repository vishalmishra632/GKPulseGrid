import nodemailer from "nodemailer";

export type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Set to the enquirer's address so a reply reaches them directly. */
  replyTo?: string;
};

export type EmailResult =
  | { ok: true; id?: string; simulated?: boolean }
  | { ok: false; error: string };

/**
 * Sends one transactional email through the GoDaddy (Titan) mailbox over SMTP.
 * The whole transport is isolated here so switching back to Resend (see the
 * block below) is a one-file change with no impact on the route or the form.
 *
 * When SMTP isn't configured we simulate a send in development (so the form's
 * happy path is testable locally) and fail loudly in production, where missing
 * credentials are a real misconfiguration.
 */
export async function sendEmail(input: SendEmailInput): Promise<EmailResult> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !user || !password) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        error: "Email transport is not configured (SMTP_HOST/SMTP_USER/SMTP_PASSWORD missing).",
      };
    }
    console.warn("[sendEmail] SMTP not configured — simulating send in development.\n", {
      to: input.to,
      subject: input.subject,
    });
    return { ok: true, simulated: true };
  }

  try {
    const port = Number(process.env.SMTP_PORT ?? 465);
    const transport = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE !== "false" : port === 465,
      auth: { user, pass: password },
    });
    const info = await transport.sendMail({
      from: process.env.SMTP_FROM ?? user,
      to: input.to,
      replyTo: input.replyTo,
      subject: input.subject,
      html: input.html,
      text: input.text,
    });
    return { ok: true, id: info.messageId };
  } catch (cause) {
    return { ok: false, error: cause instanceof Error ? cause.message : "Unknown email error." };
  }
}

/*
 * --- Alternative transport: Resend -----------------------------------------
 * To send via Resend instead of the GoDaddy mailbox, `npm i resend`, set
 * RESEND_API_KEY + RESEND_FROM (a verified-domain sender), and swap the body of
 * sendEmail() for this:
 *
 *   import { Resend } from "resend";
 *
 *   const apiKey = process.env.RESEND_API_KEY;
 *   if (!apiKey) { ...simulate in dev / fail in prod... }
 *   const resend = new Resend(apiKey);
 *   const { data, error } = await resend.emails.send({
 *     from: process.env.RESEND_FROM ?? "GKPulseGrid <onboarding@resend.dev>",
 *     to: input.to,
 *     replyTo: input.replyTo,
 *     subject: input.subject,
 *     html: input.html,
 *     text: input.text,
 *   });
 *   return error ? { ok: false, error: error.message } : { ok: true, id: data?.id };
 * ---------------------------------------------------------------------------
 */
