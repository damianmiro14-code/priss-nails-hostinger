import type { Metadata } from "next";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/siteUrl";
import { getSeo } from "@/data/seo";

export function buildMetadata(pathname: string): Metadata {
  const entry = getSeo(pathname);
  const title = entry?.title ?? `${site.name} | Manicura en ${site.city}`;
  const description =
    entry?.description ??
    `Estudio de manicura en ${site.city} (${site.province}). Reserva por WhatsApp.`;

  const keywords = [
    entry?.primaryKeyword,
    ...(entry?.secondaryKeywords ? entry.secondaryKeywords.split(";").map((s: string) => s.trim()) : [])
  ]
    .filter(Boolean)
    .slice(0, 12) as string[];

  const canonical = absoluteUrl(pathname);

  return {
    title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: canonical,
      siteName: site.name,
      title,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.jpg"]
    }
  };
}

