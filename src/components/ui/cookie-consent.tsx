"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cookie, X, Check } from "lucide-react";
import { getConsentStatus, setConsentStatus } from "@/lib/analytics";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if consent has already been chosen
    const current = getConsentStatus();
    if (current === null) {
      // Delay presentation slightly so it does not interfere with initial page paint
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setConsentStatus("accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    setConsentStatus("declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="region"
          aria-label="Cookie and telemetry consent"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 pointer-events-auto"
        >
          <div className="relative rounded-2xl bg-slate-950/90 text-white p-5 shadow-2xl border border-slate-800 backdrop-blur-xl space-y-3.5">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-cyan-400 flex items-center justify-center border border-blue-500/30">
                  <Cookie className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white tracking-tight">
                  Privacy & Telemetry Preferences
                </h4>
              </div>
              <button
                type="button"
                onClick={handleDecline}
                className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
                aria-label="Dismiss cookie notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              We use essential cookies to operate this website and privacy-conscious telemetry to analyze performance and Core Web Vitals. We never sell your data. Read our{" "}
              <Link
                href="/privacy"
                className="text-cyan-400 hover:underline font-medium"
              >
                Privacy Policy
              </Link>
              .
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleAccept}
                className="flex-1 py-2 px-3 rounded-lg bg-primary-blue hover:bg-blue-600 text-white text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-1.5 focus:outline-hidden focus:ring-2 focus:ring-blue-400"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Accept Analytics</span>
              </button>
              <button
                type="button"
                onClick={handleDecline}
                className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium border border-slate-700 transition-colors focus:outline-hidden focus:ring-2 focus:ring-slate-500"
              >
                <span>Necessary Only</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
