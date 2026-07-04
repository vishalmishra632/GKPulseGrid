import type { Lead } from "@/lib/leads/lead";

/** A composed message ready to hand to any transport. */
export type ComposedEmail = { subject: string; html: string; text: string };

/** Rows shown in the email, in the order a reader wants them. */
function leadRows(lead: Lead): { label: string; value: string }[] {
  const rows = [
    { label: "Name", value: lead.name },
    { label: "Email", value: lead.email },
    { label: "Phone", value: lead.phone?.trim() ? lead.phone : "—" },
    { label: "Service", value: lead.serviceLabel },
  ];
  return rows;
}

/** Escapes user-supplied text so it can't inject markup into the HTML email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Builds the HTML + plain-text lead email. Dark card matching the brand. */
export function buildLeadEmail(lead: Lead): ComposedEmail {
  const subject = `New enquiry — ${lead.serviceLabel} (${lead.name})`;
  const rows = leadRows(lead)
    .map(
      (row) => `
        <tr>
          <td style="padding:10px 0;color:#8a93a6;font:500 13px/1.4 Arial,sans-serif;width:120px;vertical-align:top;">${row.label}</td>
          <td style="padding:10px 0;color:#e8ecf4;font:400 15px/1.5 Arial,sans-serif;">${escapeHtml(row.value)}</td>
        </tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html>
  <body style="margin:0;background:#0b0f1a;padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#111726;border:1px solid #202838;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px;border-bottom:1px solid #202838;">
          <p style="margin:0;color:#22d3ee;font:600 13px/1 Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;">GKPulseGrid · New lead</p>
          <h1 style="margin:8px 0 0;color:#f6f8fc;font:600 22px/1.3 Arial,sans-serif;">${escapeHtml(lead.name)} wants to talk</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 32px 28px;">
          <p style="margin:0 0 8px;color:#8a93a6;font:500 13px/1.4 Arial,sans-serif;">Message</p>
          <div style="padding:16px;background:#0b0f1a;border:1px solid #202838;border-radius:12px;color:#e8ecf4;font:400 15px/1.6 Arial,sans-serif;white-space:pre-wrap;">${escapeHtml(lead.message)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 32px;border-top:1px solid #202838;color:#5c6373;font:400 12px/1.5 Arial,sans-serif;">
          Submitted ${escapeHtml(lead.submittedAt)} · Reply directly to reach ${escapeHtml(lead.name)}.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `New GKPulseGrid enquiry`,
    ``,
    ...leadRows(lead).map((row) => `${row.label}: ${row.value}`),
    ``,
    `Message:`,
    lead.message,
    ``,
    `Submitted ${lead.submittedAt}`,
  ].join("\n");

  return { subject, html, text };
}
