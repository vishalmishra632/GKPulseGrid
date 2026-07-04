import type { Lead } from "@/lib/leads/lead";

export type WhatsAppResult = { ok: boolean; skipped?: boolean; error?: string };

const graphApiVersion = "v21.0";

/** A compact lead summary for the notification message. */
function buildLeadMessage(lead: Lead): string {
  const phoneLine = lead.phone?.trim() ? `\nPhone: ${lead.phone}` : "";
  return (
    `🔔 New GKPulseGrid enquiry\n\n` +
    `Name: ${lead.name}\n` +
    `Email: ${lead.email}${phoneLine}\n` +
    `Service: ${lead.serviceLabel}\n\n` +
    `"${lead.message}"`
  );
}

/**
 * Notifies the business on WhatsApp about a new lead via the Meta WhatsApp Cloud
 * API. This is best-effort by design: if credentials are missing or the send
 * fails, we log and return a non-ok result — the caller still succeeds on email
 * so a WhatsApp outage never blocks a customer. The transport is isolated here
 * so swapping to Twilio (see the block below) is a one-file change.
 */
export async function sendWhatsAppNotification(lead: Lead): Promise<WhatsAppResult> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_ID;
  const to = process.env.WHATSAPP_TO;

  if (!token || !phoneId || !to) {
    console.warn("[whatsapp] Credentials missing — skipping WhatsApp notification (email still sent).");
    return { ok: false, skipped: true };
  }

  try {
    const response = await fetch(`https://graph.facebook.com/${graphApiVersion}/${phoneId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { preview_url: false, body: buildLeadMessage(lead) },
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(`[whatsapp] Send failed (${response.status}): ${detail}`);
      return { ok: false, error: `WhatsApp API responded ${response.status}` };
    }
    return { ok: true };
  } catch (cause) {
    console.error("[whatsapp] Send threw:", cause);
    return { ok: false, error: cause instanceof Error ? cause.message : "Unknown WhatsApp error." };
  }
}

/*
 * --- Note: business-initiated messages ------------------------------------
 * The plain "text" message above is delivered when the recipient is inside a
 * 24-hour customer-service window. For unsolicited notifications, Meta requires
 * a PRE-APPROVED template. To use one, set WHATSAPP_TEMPLATE_NAME/LANG and swap
 * the request body for:
 *
 *   body: JSON.stringify({
 *     messaging_product: "whatsapp",
 *     to,
 *     type: "template",
 *     template: {
 *       name: process.env.WHATSAPP_TEMPLATE_NAME,
 *       language: { code: process.env.WHATSAPP_TEMPLATE_LANG ?? "en" },
 *       components: [{ type: "body", parameters: [
 *         { type: "text", text: lead.name },
 *         { type: "text", text: lead.serviceLabel },
 *       ] }],
 *     },
 *   })
 *
 * --- Alternative transport: Twilio WhatsApp --------------------------------
 * `npm i twilio`, set TWILIO_ACCOUNT_SID/TWILIO_AUTH_TOKEN/TWILIO_WHATSAPP_FROM,
 * then replace the fetch with:
 *
 *   import twilio from "twilio";
 *   const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
 *   await client.messages.create({
 *     from: `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`,
 *     to: `whatsapp:${to}`,
 *     body: buildLeadMessage(lead),
 *   });
 *   return { ok: true };
 * ---------------------------------------------------------------------------
 */
