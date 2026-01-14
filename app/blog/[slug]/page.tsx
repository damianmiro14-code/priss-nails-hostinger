import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { buildMetadata } from "@/lib/metadata";
import { posts, loadPost } from "@/content/posts/registry";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingJsonLd } from "@/lib/blogStructuredData";
import { absoluteUrl } from "@/lib/siteUrl";

type Params = { slug: string };

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = posts.find((p) => p.slug === slug);
  if (!meta) return buildMetadata("/blog/");
  return {
    ...buildMetadata(`/blog/${slug}/`),
    title: meta.title,
    description: meta.description
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const mdxModule = await loadPost(slug);
  if (!mdxModule) return notFound();

  const meta = posts.find((p) => p.slug === slug);
  if (!meta) return notFound();

  const Post = mdxModule.default;
  const url = absoluteUrl(`/blog/${slug}/`);

  return (
    <>
      <JsonLd
        data={blogPostingJsonLd({
          title: meta.title,
          description: meta.description,
          datePublished: meta.date,
          url
        })}
      />

      <Container>
        <article className="py-10 sm:py-14">
          <p className="text-xs font-semibold tracking-widest uppercase text-wine-700">{meta.date}</p>
          <h1 className="font-serif text-wine-900">{meta.title}</h1>
          <p className="text-wine-900/70">{meta.description}</p>

          <div className="mt-8 rounded-xl2 border border-wine-900/10 bg-white/70 p-6 shadow-soft mdx">
            <Post />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/blog/" className="text-sm text-wine-800 underline">
              Volver al blog
            </Link>
            <Link href="/contacto/" className="text-sm text-wine-800 underline">
              Reservar por WhatsApp
            </Link>
          </div>
        </article>
      </Container>
    </>
  );
}

