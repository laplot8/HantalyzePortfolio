"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { contactSchema, ContactFormData } from "@/lib/contact-schema";
import { submitContactInquiry, ContactFormState } from "@/app/actions/contact";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, MessageSquare } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: preselectedService,
    timeline: "",
    budget: "",
    message: "",
    consent: false,
    website_hp: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverState, setServerState] = useState<ContactFormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerState(null);
    setErrors({});

    // Client-Side Zod Validation
    const clientValidation = contactSchema.safeParse(formData);

    if (!clientValidation.success) {
      const fieldErrors: Record<string, string> = {};
      clientValidation.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    // Track inquiry submission attempt
    trackEvent("contact_start", {
      service: formData.service || "general",
      has_company: Boolean(formData.company),
    });

    // Call Server Action
    const result = await submitContactInquiry("client-ip", formData);

    setIsSubmitting(false);
    setServerState(result);

    if (result.success) {
      trackEvent("contact_success", {
        service: formData.service || "general",
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        timeline: "",
        budget: "",
        message: "",
        consent: false,
        website_hp: "",
      });
    } else if (result.errors) {
      setErrors(result.errors);
    }
  };

  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hantalyze, I would like to discuss a project inquiry."
  )}`;

  return (
    <Card
      id="project-inquiry-form"
      className={`liquid-glass-subtle rounded-2xl p-6 sm:p-10 shadow-elevated transition-all duration-300 ${
        preselectedService ? "ring-2 ring-primary-blue/30 border-blue-200" : ""
      }`}
    >
      <h2 className="text-h3 text-2xl mb-2 font-bold text-primary-text">
        Send Project Scope
      </h2>
      <p className="text-sm text-secondary-text mb-8">
        Fill out your project specifications and our engineering lead will respond within 24 hours.
      </p>

      {/* Success Banner State */}
      {serverState?.success ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-emerald-900 space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <h3 className="font-bold text-lg">Inquiry Received</h3>
          </div>
          <p className="text-sm leading-relaxed">{serverState.message}</p>
          <div className="pt-2">
            <Button
              onClick={() => setServerState(null)}
              variant="secondary"
              size="sm"
              className="bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-100"
            >
              Submit Another Inquiry
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Honeypot Anti-Spam Hidden Input */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="website_hp"
              tabIndex={-1}
              value={formData.website_hp}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          {/* Server Global Error Banner */}
          {serverState?.success === false && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-rose-900 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">{serverState.message}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="underline text-rose-700 hover:text-rose-900 flex items-center gap-1 font-medium"
                  >
                    <Mail className="w-3.5 h-3.5" /> Email Us Directly
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-rose-700 hover:text-rose-900 flex items-center gap-1 font-medium"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Open WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Name & Email Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-primary-text mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={`w-full px-4 py-3 border rounded-lg text-primary-text bg-white outline-none transition-colors ${
                  errors.name
                    ? "border-rose-500 focus:ring-1 focus:ring-rose-500"
                    : "border-border focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
                }`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-rose-600 mt-1 font-medium">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-primary-text mb-2">
                Work Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={`w-full px-4 py-3 border rounded-lg text-primary-text bg-white outline-none transition-colors ${
                  errors.email
                    ? "border-rose-500 focus:ring-1 focus:ring-rose-500"
                    : "border-border focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
                }`}
                placeholder="john@company.com"
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-rose-600 mt-1 font-medium">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Company & Phone Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-secondary-text mb-2">
                Company / Organization (Optional)
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-border rounded-lg text-primary-text bg-white outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue transition-colors"
                placeholder="Acme Corp"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-secondary-text mb-2">
                Phone / WhatsApp (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-border rounded-lg text-primary-text bg-white outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue transition-colors"
                placeholder="+92 300 0000000"
              />
            </div>
          </div>

          {/* Service & Timeline Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="service" className="block text-sm font-semibold text-primary-text mb-2">
                Service Category *
              </label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                aria-invalid={!!errors.service}
                aria-describedby={errors.service ? "service-error" : undefined}
                className={`w-full px-4 py-3 border rounded-lg text-primary-text bg-white outline-none transition-colors ${
                  errors.service
                    ? "border-rose-500 focus:ring-1 focus:ring-rose-500"
                    : "border-border focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
                }`}
              >
                <option value="">Select a service category...</option>
                <option value="web-development">Web Development</option>
                <option value="mobile-app-development">Mobile App Development</option>
                <option value="custom-software">Custom Business Software</option>
                <option value="ai-automation">AI & Automation</option>
                <option value="digital-marketing">Digital Marketing</option>
                <option value="other">Other / Not Sure Yet</option>
              </select>
              {errors.service && (
                <p id="service-error" className="text-xs text-rose-600 mt-1 font-medium">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="timeline" className="block text-sm font-medium text-secondary-text mb-2">
                Target Timeline (Optional)
              </label>
              <select
                id="timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-border rounded-lg text-primary-text bg-white outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue transition-colors"
              >
                <option value="">Select target timeline...</option>
                <option value="asap">As soon as reasonably possible</option>
                <option value="1-month">Within 1 month</option>
                <option value="1-3-months">1 to 3 months</option>
                <option value="3-plus-months">3+ months</option>
                <option value="flexible">Flexible / Not decided</option>
              </select>
            </div>
          </div>

          {/* Project Details Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-primary-text mb-2">
              Project Scope & Requirements *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`w-full px-4 py-3 border rounded-lg text-primary-text bg-white outline-none transition-colors ${
                errors.message
                  ? "border-rose-500 focus:ring-1 focus:ring-rose-500"
                  : "border-border focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
              }`}
              placeholder="Describe what you are trying to build, improve, or automate. What are the key features and goals?"
            />
            {errors.message && (
              <p id="message-error" className="text-xs text-rose-600 mt-1 font-medium">
                {errors.message}
              </p>
            )}
          </div>

          {/* Consent Checkbox */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer text-sm text-secondary-text">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                aria-invalid={!!errors.consent}
                className="mt-1 w-4 h-4 text-primary-blue rounded border-border focus:ring-primary-blue"
              />
              <span>
                I agree to allow Hantalyze to contact me regarding this project inquiry. *
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-rose-600 mt-1 font-medium">
                {errors.consent}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="w-full gap-2 font-semibold"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Submitting Scope...</span>
              </>
            ) : (
              <>
                <span>Submit Project Inquiry</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </Button>

          <p className="text-xs text-muted-text text-center font-mono">
            No Obligation • Data Confidentiality Practices • Direct Technical Review
          </p>
        </form>
      )}
    </Card>
  );
}
