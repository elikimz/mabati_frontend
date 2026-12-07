import { GOOGLE_ADS } from "../config";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversion(eventName: "quote_request" | "phone_call") {
  if (typeof window === "undefined") return;
  window.gtag?.("event", eventName, {
    send_to: eventName === "quote_request"
      ? `${GOOGLE_ADS.conversionId}/${GOOGLE_ADS.quoteLabel}`
      : `${GOOGLE_ADS.conversionId}/${GOOGLE_ADS.callLabel}`,
    transport_type: "beacon",
  });
}

export function trackPhoneClick() {
  trackConversion("phone_call");
}
