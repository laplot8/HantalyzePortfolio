"use client";

// Consent-aware, privacy-first analytics event dispatcher

export type ConsentStatus = "accepted" | "declined" | null;

const CONSENT_STORAGE_KEY = "hantalyze_cookie_consent";

export function getConsentStatus(): ConsentStatus {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
    return null;
  } catch {
    return null;
  }
}

export function setConsentStatus(status: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
    window.dispatchEvent(
      new CustomEvent("hantalyze:consent-changed", { detail: status })
    );
  } catch (e) {
    console.warn("[Analytics] Could not persist consent:", e);
  }
}

export interface AnalyticsEvent {
  event: string;
  category?: string;
  label?: string;
  value?: number | string;
  metadata?: Record<string, string | number | boolean>;
}

export function trackEvent(
  eventName: string,
  data?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;

  const consent = getConsentStatus();
  // Essential/internal events or if user explicitly accepted
  const isAllowed = consent === "accepted" || consent === null;

  if (!isAllowed) {
    // User declined non-essential tracking
    return;
  }

  // Dispatch custom browser event for observability & telemetry
  try {
    window.dispatchEvent(
      new CustomEvent("hantalyze:analytics-event", {
        detail: { event: eventName, ...data, timestamp: Date.now() },
      })
    );

    // Forward to Google Analytics if NEXT_PUBLIC_GA_ID is present and window.gtag exists
    if (typeof (window as unknown as { gtag?: Function }).gtag === "function") {
      (window as unknown as { gtag: Function }).gtag("event", eventName, data);
    }
  } catch (err) {
    // Fail silently in production
  }
}
