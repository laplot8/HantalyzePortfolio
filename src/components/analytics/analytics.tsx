"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "hantalyze-analytics-consent";

export function Analytics() {
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  useEffect(() => {
    if (!GA_ID) return;
    const saved = window.localStorage.getItem(KEY);
    if (saved === "granted" || saved === "denied") setConsent(saved);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="hantalyze-ga" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { anonymize_ip: true });
          `}</Script>
        </>
      )}
      {consent === null && (
        <div className="consent-banner" role="dialog" aria-label="Analytics preference">
          <p>We use optional analytics to understand website performance. No advertising cookies.</p>
          <div>
            <button onClick={() => { localStorage.setItem(KEY, "denied"); setConsent("denied"); }}>Decline</button>
            <button className="accept" onClick={() => { localStorage.setItem(KEY, "granted"); setConsent("granted"); }}>Allow analytics</button>
          </div>
        </div>
      )}
    </>
  );
}
