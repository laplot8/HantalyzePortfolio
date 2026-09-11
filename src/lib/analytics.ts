export const analyticsEvents = {
  startProjectClick: "start_project_click",
  whatsappClick: "whatsapp_click",
  emailClick: "email_click",
  contactFormStart: "contact_form_start",
  contactFormSubmit: "contact_form_submit",
  serviceCtaClick: "service_cta_click",
  caseStudyView: "case_study_view",
} as const;

export type AnalyticsEvent = typeof analyticsEvents[keyof typeof analyticsEvents];

export function trackEvent(event: AnalyticsEvent, properties?: Record<string, any>) {
  if (typeof window === "undefined") return;

  // Window event dispatch for Google Analytics or Vercel Analytics
  if ((window as any).gtag) {
    (window as any).gtag("event", event, properties);
  }

  if ((window as any).va) {
    (window as any).va("event", { name: event, data: properties });
  }

  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics Track] Event: ${event}`, properties || "");
  }
}
