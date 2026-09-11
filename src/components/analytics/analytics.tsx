"use client";

import React, { useState, useEffect } from "react";
import Script from "next/script";
import { getConsentStatus, ConsentStatus } from "@/lib/analytics";
import { CookieConsent } from "@/components/ui/cookie-consent";

export function Analytics() {
  const [consent, setConsent] = useState<ConsentStatus>(null);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    setConsent(getConsentStatus());

    const handleConsentChange = (e: Event) => {
      const customEvent = e as CustomEvent<ConsentStatus>;
      setConsent(customEvent.detail);
    };

    window.addEventListener("hantalyze:consent-changed", handleConsentChange);
    return () => {
      window.removeEventListener("hantalyze:consent-changed", handleConsentChange);
    };
  }, []);

  const shouldLoadThirdParty = Boolean(gaId && consent === "accepted");

  return (
    <>
      <CookieConsent />

      {shouldLoadThirdParty && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script
            id="gtag-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}
    </>
  );
}
