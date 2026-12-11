"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_KEY } from "@/lib/analytics";

export default function Consent({ gaId }: { gaId: string }) {
  const [choice, setChoice] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    try {
      setChoice(localStorage.getItem(CONSENT_KEY));
    } catch {
      setChoice(null);
    }
    const reset = () => setChoice(null);
    window.addEventListener("reset-consent", reset);
    return () => window.removeEventListener("reset-consent", reset);
  }, []);

  function decide(value: "granted" | "denied") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    const wasGranted = Boolean(window.gtag);
    setChoice(value);
    if (value === "denied" && wasGranted) window.location.reload();
  }

  if (choice === "granted") {
    if (!window.gtag) {
      window.dataLayer = window.dataLayer ?? [];
      window.gtag = function gtag() {
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", gaId);
    }
    return <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />;
  }

  if (choice !== null) return null;

  return (
    <div className="consent" role="region" aria-label="Analytics consent">
      <p>May we use analytics cookies to understand how the site is used? The site works either way.</p>
      <div>
        <button type="button" className="button button-small" onClick={() => decide("granted")}>Allow</button>
        <button type="button" className="button button-small" onClick={() => decide("denied")}>Decline</button>
      </div>
    </div>
  );
}
