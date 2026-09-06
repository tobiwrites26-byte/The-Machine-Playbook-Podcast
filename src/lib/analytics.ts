// Google Analytics 4 (gtag.js) initialization.
// Runs once on the client after hydration. No-op during SSR.
// The measurement ID comes from the Google Analytics connector env var only —
// there is deliberately no hardcoded fallback, so if no ID is configured we
// simply never load analytics instead of sending data to a baked-in property.
export const MEASUREMENT_ID: string | undefined =
  import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"] || undefined;

export const ANALYTICS_ENABLED = Boolean(MEASUREMENT_ID);

let initialized = false;

export function initAnalytics() {
  if (initialized) return;
  if (!MEASUREMENT_ID) return; // no ID configured -> analytics stays off
  if (typeof document === "undefined") return; // SSR guard
  initialized = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID);

  // Expose gtag globally for manual event calls if needed.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).gtag = gtag;
}

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}
