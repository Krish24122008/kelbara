"use client";

const KEY = "kelbara_order_source";

export function captureOrderSource(): string {
  if (typeof window === "undefined") return "Direct";
  try {
    const sp = new URLSearchParams(window.location.search);
    const ref =
      sp.get("ref") ||
      sp.get("influencer") ||
      sp.get("utm_source") ||
      sp.get("source");

    if (ref && ref.trim()) {
      const cleaned = ref.trim().slice(0, 60);
      sessionStorage.setItem(KEY, cleaned);
      return cleaned;
    }

    const existing = sessionStorage.getItem(KEY);
    if (existing) return existing;

    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host && !host.includes(window.location.hostname)) {
        sessionStorage.setItem(KEY, host);
        return host;
      }
    }
  } catch {
    // ignore storage errors
  }
  return "Direct";
}

export function getOrderSource(): string {
  if (typeof window === "undefined") return "Direct";
  try {
    return sessionStorage.getItem(KEY) || "Direct";
  } catch {
    return "Direct";
  }
}
