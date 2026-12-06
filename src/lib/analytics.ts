// PostHog is loaded by the snippet in index.html, on getmitori.com only, so local
// previews send nothing. Every interest signal on the page is its own event.
type PostHog = {
  capture: (event: string, properties?: Record<string, unknown>, options?: Record<string, unknown>) => void;
  __loaded?: boolean;
};

declare global {
  interface Window {
    posthog?: PostHog;
  }
}

export function track(event: string, properties: Record<string, unknown> = {}) {
  window.posthog?.capture(event, properties, { transport: "sendBeacon" });
  if (import.meta.env.DEV) console.info("[analytics]", event, properties);
}

/** True on getmitori.com when an ad blocker kept PostHog from loading, so a sign-up would be lost. */
export function analyticsBlocked() {
  return location.hostname === "getmitori.com" && !window.posthog?.__loaded;
}
