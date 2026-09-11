"use server";

import { contactSchema, ContactFormData } from "@/lib/contact-schema";
import { siteConfig } from "@/config/site";
import { defaultRateLimiter } from "@/lib/rate-limiter";

export interface ContactFormState {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
}

import { headers } from "next/headers";

// Utility to sanitize strings for email headers to prevent CRLF injection
function sanitizeHeader(str: string): string {
  return str.replace(/[\r\n]/g, "").trim();
}

export async function submitContactInquiry(
  clientIp: string,
  formData: ContactFormData
): Promise<ContactFormState> {
  try {
    const headerList = headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    const resolvedIp = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : headerList.get("x-real-ip") || clientIp || "127.0.0.1";

    // 1. Rate Limiting Check
    const allowed = await defaultRateLimiter.isAllowed(resolvedIp);
    if (!allowed) {
      return {
        success: false,
        message: "Submission limit reached for this period. Please wait 60 seconds or contact us directly via WhatsApp or email.",
      };
    }

    // 2. Validate input using Zod Schema
    const validatedData = contactSchema.safeParse(formData);

    if (!validatedData.success) {
      const fieldErrors: Record<string, string> = {};
      validatedData.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });

      return {
        success: false,
        message: "Please correct the highlighted fields and try again.",
        errors: fieldErrors,
      };
    }

    const data = validatedData.data;

    // 3. Honeypot check for bots
    if (data.website_hp && data.website_hp.length > 0) {
      // Privacy-safe quiet log
      console.log(`[Security] Honeypot trigger blocked from IP: ${clientIp.substring(0, 7)}***`);
      return {
        success: true,
        message: "Your inquiry has been received.",
      };
    }

    // 4. Sanitize inputs for headers
    const safeName = sanitizeHeader(data.name);
    const safeEmail = sanitizeHeader(data.email);
    const safeService = sanitizeHeader(data.service);

    // 5. Dispatch Email or Log privacy-safe status
    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey && apiKey !== "re_your_api_key_here") {
      try {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || "notifications@hantalyze.com",
            to: process.env.CONTACT_EMAIL || siteConfig.email,
            subject: `New Project Inquiry: ${safeService} - ${safeName}`,
            text: `
Service Category: ${safeService}
Sender Name: ${safeName}
Sender Email: ${safeEmail}
Company: ${data.company ? sanitizeHeader(data.company) : "N/A"}
Phone: ${data.phone ? sanitizeHeader(data.phone) : "N/A"}
Timeline: ${data.timeline ? sanitizeHeader(data.timeline) : "N/A"}
Budget: ${data.budget ? sanitizeHeader(data.budget) : "N/A"}

Project Details:
${data.message}
            `,
          }),
        });

        if (!response.ok) {
          // Privacy-safe error log (no PII logged)
          console.error(`[Contact Action] Email dispatch failed with status: ${response.status}`);
          return {
            success: false,
            message: "Our primary automated email delivery experienced an issue. Please click below to contact us directly via WhatsApp or email.",
          };
        }
      } catch (emailErr) {
        console.error("[Contact Action] Outbound network error");
        return {
          success: false,
          message: "Our network delivery experienced an issue. Please contact us directly via WhatsApp or email.",
        };
      }
    } else {
      // Privacy-safe development log (no raw PII logged)
      console.log(`[Contact Action - Dev Mode] Inquiry logged for service: ${safeService}`);
    }

    return {
      success: true,
      message: "Thank you — your project inquiry has been received! Our engineering team will review your specifications and contact you within 24 hours.",
    };
  } catch (error) {
    console.error("[Contact Action] Exception occurred during submission");
    return {
      success: false,
      message: "An unexpected error occurred. Please contact us directly at hantalyze@gmail.com or via WhatsApp.",
    };
  }
}
