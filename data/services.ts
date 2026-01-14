export type Service = {
  slug: string;
  title: string;
  short: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
};

export const services: Service[] = [
  {
    slug: "manicura-clasica",
    title: "Manicura clásica",
    short: "Cuidado esencial para unas manos impecables, con acabado natural o esmaltado.",
    bullets: ["Limado y forma", "Cutícula y preparación", "Hidratación y masaje breve", "Esmalte opcional (según preferencia)"],
    ctaLabel: "Pedir cita",
    ctaHref: "/contacto/"
  },
  {
    slug: "semipermanente",
    title: "Manicura semipermanente",
    short: "Brillo y duración con un acabado pulido. Ideal si quieres olvidarte del retoque diario.",
    bullets: ["Preparación cuidadosa", "Aplicación en capas finas", "Consejos de mantenimiento", "Recomendación de retoque (según crecimiento)"],
    ctaLabel: "Consultar disponibilidad",
    ctaHref: "/contacto/"
  },
  {
    slug: "gel-acrilico",
    title: "Uñas gel/acrílico o refuerzo",
    short: "Para mayor resistencia o para alargar la uña. Servicio sujeto a valoración previa.",
    bullets: ["Valoración según tu uña", "Refuerzo para uñas frágiles", "Alargado (si aplica)", "Mantenimiento periódico"],
    ctaLabel: "Cuéntame tu idea",
    ctaHref: "/contacto/"
  },
  {
    slug: "retirada",
    title: "Retirada segura",
    short: "Retirada sin arrancar, cuidando la lámina ungueal y el estado de tu uña.",
    bullets: ["Retirada respetuosa", "Limpieza y acabado", "Hidratación", "Recomendación de cuidados en casa"],
    ctaLabel: "Reservar retirada",
    ctaHref: "/contacto/"
  },
  {
    slug: "nail-art",
    title: "Nail art personalizado",
    short: "Diseños a medida para tu estilo, temporada o evento. Del minimal al más elaborado.",
    bullets: ["Inspiración y asesoramiento", "Diseños minimalistas o detallados", "Opciones según presupuesto/tiempo", "Acabado premium"],
    ctaLabel: "Ver Nail Art",
    ctaHref: "/nail-art-borriol/"
  },
  {
    slug: "hombres",
    title: "Manicura para hombres",
    short: "Cuidado discreto y profesional: manos limpias, cutícula trabajada y acabado natural o mate.",
    bullets: ["Acabado natural o mate", "Higiene y preparación", "Hidratación", "Rutina de mantenimiento sencilla"],
    ctaLabel: "Ver Manicura para hombres",
    ctaHref: "/manicura-hombre-borriol/"
  }
];
