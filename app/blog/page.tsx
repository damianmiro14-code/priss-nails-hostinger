import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { posts } from "@/content/posts/registry";

export const metadata: Metadata = buildMetadata("/blog/");

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Blog"
        description="Guías y consejos para manicura, nail art y cuidado de uñas. En cada artículo incluimos un bloque local para Borriol."
      />

      <Container>
        <div className="pb-16 grid gap-4 md:grid-cols-2">
          {posts.map((p) => (
            <Card key={p.slug}>
              <CardContent>
                <p className="text-xs font-semibold tracking-widest uppercase text-wine-700">{p.date}</p>
                <h2 className="mt-2 font-serif text-xl text-wine-900">
                  <Link href={`/blog/${p.slug}/`} className="hover:underline">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-7 text-wine-900/70">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-wine-900/10 bg-white/70 px-3 py-1 text-xs text-wine-900/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <Link href={`/blog/${p.slug}/`} className="text-sm text-wine-800 underline">
                    Leer artículo
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}
