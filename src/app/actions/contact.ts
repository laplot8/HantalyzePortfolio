"use server";

import { headers } from "next/headers";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { allowRequest } from "@/lib/rate-limiter";
import { siteConfig } from "@/config/site";
import { buildContactInquiryEmail, cleanHeader } from "@/lib/email/contact-email";

export type ContactResult = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

export async function submitContact(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { success: false, message: "Please check the highlighted fields.", errors };
  }

  const data = parsed.data;
  if (data.website_hp) {
    return { success: true, message: "Thanks — your inquiry has been received." };
  }

  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || headerStore.get("x-real-ip") || "local";
  if (!allowRequest(ip)) {
    return {
      success: false,
      message: "Too many submissions in a short period. Please wait a minute and try again.",
    };
  }

  const brevoApiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();
  const senderName = (process.env.BREVO_SENDER_NAME?.trim() || "Hantalyze Website").replace(/^["']|["']$/g, "");
  const contactEmail = process.env.CONTACT_EMAIL?.trim() || siteConfig.email;

  if (!brevoApiKey || !senderEmail) {
    console.warn("[contact] Missing BREVO_API_KEY or BREVO_SENDER_EMAIL. Outbound delivery is not configured.");
    return {
      success: false,
      message: "Email delivery is temporarily unavailable. Please contact us directly by email or WhatsApp.",
    };
  }

  const { subject, html, text } = buildContactInquiryEmail(data);

  const requestHeaders: Record<string, string> = {
    accept: "application/json",
    "content-type": "application/json",
    "api-key": brevoApiKey,
  };

  if (process.env.BREVO_SANDBOX === "true") {
    requestHeaders["X-Sib-Sandbox"] = "drop";
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: requestHeaders,
      body: JSON.stringify({
        sender: {
          name: senderName,
          email: senderEmail,
        },
        to: [
          {
            email: contactEmail,
            name: "Hantalyze",
          },
        ],
        replyTo: {
          email: cleanHeader(data.email),
          name: cleanHeader(data.name),
        },
        subject,
        htmlContent: html,
        textContent: text,
        tags: ["website-contact"],
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      console.error(`[contact] Brevo returned status ${response.status}: ${errorBody}`);
      return {
        success: false,
        message: "Email delivery is temporarily unavailable. Please contact us directly by email or WhatsApp.",
      };
    }
  } catch (err) {
    console.error("[contact] outbound email request failed:", err);
    return {
      success: false,
      message: "Email delivery is temporarily unavailable. Please contact us directly by email or WhatsApp.",
    };
  }

  return {
    success: true,
    message: "Thanks — your project brief is on its way to Hantalyze.",
  };
}
