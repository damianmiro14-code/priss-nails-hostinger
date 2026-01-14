import { site } from "@/data/site";

export function localBusinessJsonLd() {
  // No se inventan datos: se omiten campos hasta que estén confirmados.
  const sameAs = [site.social.instagramUrl, site.social.facebookUrl, site.social.tiktokUrl].filter(Boolean);

  const obj: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.name,
    telephone: `+${site.whatsapp.numberE164Digits}`,
    areaServed: {
      "@type": "City",
      name: site.city
    }
  };

  if (sameAs.length) obj.sameAs = sameAs;

  // Dirección parcial (solo localidad/provincia) si no hay calle/código postal.
  if (site.city || site.province) {
    obj.address = {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.province,
      addressCountry: "ES"
    };
    if (site.contact.streetAddress) obj.address.streetAddress = site.contact.streetAddress;
    if (site.contact.postalCode) obj.address.postalCode = site.contact.postalCode;
  }

  return obj;
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.answer
      }
    }))
  };
}
