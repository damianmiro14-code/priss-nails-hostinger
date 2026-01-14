const DEV_FALLBACK = "http://localhost:3000";

function normalizeBaseUrl(input: string): string {
  const trimmed = input.trim().replace(/\/+$/, "");
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return new URL(withScheme).origin;
}

/**
 * Base URL used for canonical, OpenGraph, sitemap and robots.
 *
 * In production builds we fail fast if it's missing or left as example.com.
 */
export function getSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "").trim();

  if (!raw) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing NEXT_PUBLIC_SITE_URL (or SITE_URL). Set it to your public domain, e.g. https://prissnails.com"
      );
    }
    return DEV_FALLBACK;
  }

  const origin = normalizeBaseUrl(raw);

  if (process.env.NODE_ENV === "production" && /(^|\/)example\.com($|\/)/.test(origin)) {
    throw new Error("NEXT_PUBLIC_SITE_URL is still https://example.com. Set your real domain.");
  }

  return origin;
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(path, base).toString();
}
