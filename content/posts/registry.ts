export type PostMeta = { slug: string; title: string; description: string; date: string; tags: string[] };
export const posts: PostMeta[] = [
  { slug: "cuanto-dura-manicura-semipermanente", title: "¿Cuánto dura la manicura semipermanente? Guía y cuidados", description: "Qué influye en la duración, señales para mantenimiento y hábitos que ayudan a conservar el brillo.", date: "2026-01-10", tags: ["semipermanente", "cuidados", "duración"] },
  { slug: "nail-art-minimalista-ideas-elegantes", title: "Nail art minimalista: 15 ideas elegantes para diario", description: "Inspiración sencilla y sofisticada: líneas finas, french micro, tonos nude y detalles discretos.", date: "2026-01-08", tags: ["nail art", "ideas", "minimalista"] },
  { slug: "manicura-para-hombres-que-incluye", title: "Manicura para hombres: qué incluye y cada cuánto hacerla", description: "Qué se hace en una manicura masculina, acabados naturales/mate y rutina simple entre citas.", date: "2026-01-06", tags: ["hombres", "cuidado manos", "rutina"] },
  { slug: "retirar-semipermanente-sin-danar", title: "Cómo retirar semipermanente sin dañar la uña: errores comunes", description: "Qué evitar (arrancar, limar en exceso) y cuándo conviene pedir retirada segura.", date: "2026-01-04", tags: ["retirada", "salud uña", "semipermanente"] },
  { slug: "unas-fragiles-como-fortalecer", title: "Uñas frágiles: causas, hábitos y cómo fortalecerlas", description: "Factores típicos (agua, químicos, golpes) y una rutina realista para mejorar resistencia.", date: "2026-01-02", tags: ["uñas frágiles", "fortalecer", "hábitos"] },
  { slug: "tendencias-unas-2026-colores-estilos", title: "Tendencias de uñas en 2026: colores y estilos que más veremos", description: "Una selección de tendencias para inspirarte, con opciones discretas y otras más atrevidas.", date: "2026-01-01", tags: ["tendencias", "2026", "estilos"] },
].sort((a,b)=> (a.date < b.date ? 1 : -1));

export async function loadPost(slug: string) {
  switch (slug) {
    case "cuanto-dura-manicura-semipermanente": return await import("@/content/posts/cuanto-dura-manicura-semipermanente.mdx");
    case "nail-art-minimalista-ideas-elegantes": return await import("@/content/posts/nail-art-minimalista-ideas-elegantes.mdx");
    case "manicura-para-hombres-que-incluye": return await import("@/content/posts/manicura-para-hombres-que-incluye.mdx");
    case "retirar-semipermanente-sin-danar": return await import("@/content/posts/retirar-semipermanente-sin-danar.mdx");
    case "unas-fragiles-como-fortalecer": return await import("@/content/posts/unas-fragiles-como-fortalecer.mdx");
    case "tendencias-unas-2026-colores-estilos": return await import("@/content/posts/tendencias-unas-2026-colores-estilos.mdx");
    default: return null;
  }
}
