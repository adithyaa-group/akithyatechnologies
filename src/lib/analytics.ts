declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = "akithya-analytics-consent";

export function track(event: string, props: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, props);
  if (process.env.NODE_ENV === "development") console.debug("[analytics]", event, props);
}
