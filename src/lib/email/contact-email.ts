export interface ContactEmailInput {
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
}

export interface EmailPayload {
  subject: string;
  html: string;
  text: string;
}

/**
 * Escapes characters with special meaning in HTML to prevent injection vulnerabilities.
 * Covers &, <, >, ", and '.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Strips carriage returns and newlines from single-line header values to defend against header injection.
 */
export function cleanHeader(value: string): string {
  return value.replace(/[\r\n]/g, " ").trim();
}

/**
 * Formats a multiline user message for HTML display by escaping all dangerous characters
 * and converting line breaks into <br /> tags.
 */
function formatMessageHtml(rawMessage: string): string {
  const escaped = escapeHtml(rawMessage.trim());
  return escaped.replace(/\r?\n/g, "<br />");
}

/**
 * Constructs the custom Hantalyze transactional email template.
 * Designed with an email-safe table structure, inline CSS, high-contrast dark navy branding,
 * light readable content container, and full plain-text fallback.
 */
export function buildContactInquiryEmail(data: ContactEmailInput): EmailPayload {
  const cleanName = cleanHeader(data.name);
  const cleanEmail = cleanHeader(data.email);
  const cleanService = cleanHeader(data.service);
  const companyDisplay = data.company?.trim() ? data.company.trim() : "Not provided";
  const budgetDisplay = data.budget?.trim() ? data.budget.trim() : "Not provided";
  const timelineDisplay = data.timeline?.trim() ? data.timeline.trim() : "Not provided";

  const subject = `New Hantalyze project inquiry — ${cleanService} — ${cleanName}`;
  const mailtoSubject = encodeURIComponent(`Re: Hantalyze Project Inquiry — ${cleanService}`);

  const html = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #06101F; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; color: #1E293B;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #06101F; padding: 36px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #1E293B;">
          
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #06101F; padding: 32px 32px 28px 32px; border-bottom: 2px solid #2563EB;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <div style="font-size: 20px; font-weight: 800; letter-spacing: 0.12em; color: #ffffff; text-transform: uppercase;">
                      HANTALYZE
                    </div>
                    <div style="font-size: 12px; font-weight: 600; color: #58CBFF; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 4px;">
                      New Project Inquiry
                    </div>
                  </td>
                  <td align="right" style="vertical-align: top;">
                    <span style="font-size: 11px; color: #64748B; letter-spacing: 0.04em;">hantalyze.com</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Notification Lead -->
          <tr>
            <td style="padding: 28px 32px 12px 32px; background-color: #ffffff;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F0F7FF; border-left: 4px solid #2563EB; border-radius: 4px; padding: 14px 18px;">
                <tr>
                  <td style="font-size: 13px; line-height: 1.5; color: #1E3A8A;">
                    A new project brief was submitted through <strong>hantalyze.com</strong> for <strong>${escapeHtml(cleanService)}</strong>.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Client & Scope Details Table -->
          <tr>
            <td style="padding: 12px 32px 24px 32px; background-color: #ffffff;">
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748B; margin-bottom: 12px;">
                Inquiry Specifications
              </div>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; font-size: 14px;">
                <tr style="border-bottom: 1px solid #F1F5F9;">
                  <td style="padding: 10px 0; color: #64748B; width: 110px; font-weight: 500;">Client</td>
                  <td style="padding: 10px 0; color: #0F172A; font-weight: 600;">${escapeHtml(cleanName)}</td>
                </tr>
                <tr style="border-bottom: 1px solid #F1F5F9;">
                  <td style="padding: 10px 0; color: #64748B; font-weight: 500;">Email</td>
                  <td style="padding: 10px 0;">
                    <a href="mailto:${escapeHtml(cleanEmail)}" style="color: #2563EB; text-decoration: none; font-weight: 600;">${escapeHtml(cleanEmail)}</a>
                  </td>
                </tr>
                <tr style="border-bottom: 1px solid #F1F5F9;">
                  <td style="padding: 10px 0; color: #64748B; font-weight: 500;">Company</td>
                  <td style="padding: 10px 0; color: #0F172A;">${escapeHtml(companyDisplay)}</td>
                </tr>
                <tr style="border-bottom: 1px solid #F1F5F9;">
                  <td style="padding: 10px 0; color: #64748B; font-weight: 500;">Service</td>
                  <td style="padding: 10px 0; color: #0F172A; font-weight: 600;">${escapeHtml(cleanService)}</td>
                </tr>
                <tr style="border-bottom: 1px solid #F1F5F9;">
                  <td style="padding: 10px 0; color: #64748B; font-weight: 500;">Budget</td>
                  <td style="padding: 10px 0; color: #0F172A;">${escapeHtml(budgetDisplay)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #64748B; font-weight: 500;">Timeline</td>
                  <td style="padding: 10px 0; color: #0F172A;">${escapeHtml(timelineDisplay)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Project Brief Body -->
          <tr>
            <td style="padding: 0 32px 28px 32px; background-color: #ffffff;">
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748B; margin-bottom: 8px;">
                Project Brief
              </div>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 18px 20px;">
                <tr>
                  <td style="font-size: 14px; line-height: 1.65; color: #1E293B; word-break: break-word;">
                    ${formatMessageHtml(data.message)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Action CTA -->
          <tr>
            <td style="padding: 0 32px 36px 32px; background-color: #ffffff;">
              <table border="0" cellpadding="0" cellspacing="0" role="presentation">
                <tr>
                  <td align="center" style="border-radius: 6px; background-color: #2563EB;">
                    <a href="mailto:${escapeHtml(cleanEmail)}?subject=${mailtoSubject}" target="_blank" style="display: inline-block; padding: 13px 26px; font-size: 14px; font-weight: 600; color: #ffffff; text-decoration: none; border-radius: 6px;">
                      Reply to ${escapeHtml(cleanName)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
              <div style="font-size: 12px; color: #64748B; margin-top: 12px; line-height: 1.4;">
                You can also hit &ldquo;Reply&rdquo; in your email client to respond directly to the sender.
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #06101F; padding: 24px 32px; border-top: 1px solid #1E293B; text-align: center;">
              <div style="font-size: 13px; font-weight: 700; color: #F8FAFC; letter-spacing: 0.06em;">
                HANTALYZE
              </div>
              <div style="font-size: 12px; color: #94A3B8; margin-top: 4px;">
                Build. Automate. Analyze. Grow. &middot; <a href="https://hantalyze.com" style="color: #58CBFF; text-decoration: none;">hantalyze.com</a>
              </div>
              <div style="font-size: 11px; color: #64748B; margin-top: 8px;">
                Delivered securely via Brevo Transactional API for Hantalyze.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "==================================================",
    "HANTALYZE — NEW PROJECT INQUIRY",
    "==================================================",
    "",
    `A new project brief was submitted through hantalyze.com.`,
    "",
    `Name:      ${cleanName}`,
    `Email:     ${cleanEmail}`,
    `Company:   ${companyDisplay}`,
    `Service:   ${cleanService}`,
    `Budget:    ${budgetDisplay}`,
    `Timeline:  ${timelineDisplay}`,
    "",
    "--------------------------------------------------",
    "PROJECT BRIEF",
    "--------------------------------------------------",
    data.message.trim(),
    "",
    "--------------------------------------------------",
    `Reply directly to this email or write to: ${cleanEmail}`,
    "",
    "Hantalyze · Build. Automate. Analyze. Grow.",
    "https://hantalyze.com",
    "==================================================",
  ].join("\n");

  return { subject, html, text };
}
