import { absoluteUrl } from "@/lib/siteUrl";
import { posts } from "@/content/posts/registry";

export const revalidate = 86400; // 24h

const staticRoutes = [
  "/",
  "/servicios/",
  "/nail-art-borriol/",
  "/manicura-hombre-borriol/",
  "/galeria/",
  "/opiniones/",
  "/zonas/",
  "/contacto/",
  "/sobre/",
  "/faq/",
  "/blog/",
  "/aviso-legal/",
  "/politica-privacidad/",
  "/politica-cookies/"
] as const;

function urlEntry(pathname: string, lastmod?: string) {
  const loc = absoluteUrl(pathname);
  const mod = lastmod ?? new Date().toISOString().split("T")[0];
  return `<url><loc>${loc}</loc><lastmod>${mod}</lastmod></url>`;
}

export function GET() {
  const urls = [
    ...staticRoutes.map((r) => urlEntry(r)),
    ...posts.map((p) => urlEntry(`/blog/${p.slug}/`, p.date))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    "\n"
  )}\n</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400"
    }
  });
}
