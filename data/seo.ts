export const seo = {
  "/": {
    "title": "Manicura en Borriol (Castellón) | Nail Art y Manicura para Hombres",
    "description": "Estudio de manicura en Borriol: manicura clásica, semipermanente y nail art a medida. Manicura para hombres. Reserva por WhatsApp hoy.",
    "h1": "Manicura profesional en Borriol (Castellón)",
    "primaryKeyword": "manicura borriol",
    "secondaryKeywords": "nail art borriol; manicura hombre borriol; uñas castellón"
  },
  "/servicios/": {
    "title": "Servicios de manicura en Borriol | Semipermanente, gel y más",
    "description": "Servicios de manicura en Borriol: semipermanente, gel/acrílico, refuerzo, retirada y diseños nail art. Atención a mujeres y hombres.",
    "h1": "Servicios de manicura en Borriol",
    "primaryKeyword": "servicios manicura borriol",
    "secondaryKeywords": "manicura semipermanente borriol; uñas gel borriol; retirada esmalte borriol"
  },
  "/nail-art-borriol/": {
    "title": "Nail Art en Borriol | Diseños personalizados y tendencias",
    "description": "Nail art en Borriol: diseños personalizados, minimalistas o atrevidos. Inspiración, asesoramiento y acabado duradero. Reserva tu cita.",
    "h1": "Nail Art en Borriol: diseños a medida",
    "primaryKeyword": "nail art borriol",
    "secondaryKeywords": "uñas decoradas borriol; diseños uñas castellón; uñas tendencia"
  },
  "/manicura-hombre-borriol/": {
    "title": "Manicura para hombres en Borriol | Cuidado y acabado natural",
    "description": "Manicura masculina en Borriol: limpieza, cutícula, hidratación y acabado natural o mate. Ideal para manos cuidadas sin brillo.",
    "h1": "Manicura para hombres en Borriol",
    "primaryKeyword": "manicura hombre borriol",
    "secondaryKeywords": "manicura masculina castellón; cuidado manos hombre"
  },
  "/galeria/": {
    "title": "Galería de uñas | Manicura y Nail Art en Borriol",
    "description": "Galería de trabajos reales: manicura, semipermanente y nail art. Inspírate y elige tu próximo diseño en Borriol.",
    "h1": "Galería de trabajos de manicura",
    "primaryKeyword": "galería uñas borriol",
    "secondaryKeywords": "fotos nail art borriol; diseños uñas"
  },
  "/opiniones/": {
    "title": "Opiniones de clientes | Manicura en Borriol",
    "description": "Reseñas y experiencias de clientes. Descubre por qué eligen nuestro estudio de manicura en Borriol.",
    "h1": "Opiniones sobre nuestra manicura en Borriol",
    "primaryKeyword": "reseñas manicura borriol",
    "secondaryKeywords": "opiniones nail art borriol; salón uñas borriol"
  },
  "/zonas/": {
    "title": "Manicura cerca de ti | Borriol y alrededores (Castellón)",
    "description": "Atendemos en Borriol y cercanías: Castellón, Vila-real, Almassora, Benicàssim. Cómo llegar y reservar en minutos.",
    "h1": "Manicura en Borriol y alrededores",
    "primaryKeyword": "manicura cerca de mi borriol",
    "secondaryKeywords": "manicura castellón; uñas vila-real; uñas almassora; uñas benicàssim"
  },
  "/contacto/": {
    "title": "Contacto y reservas | Manicura en Borriol",
    "description": "Reserva tu cita de manicura en Borriol por WhatsApp o llamada. Horarios, ubicación y cómo llegar.",
    "h1": "Contacto y reservas en Borriol",
    "primaryKeyword": "manicura borriol contacto",
    "secondaryKeywords": "reservar manicura borriol; whatsapp manicura borriol"
  },
  "/sobre/": {
    "title": "Sobre el estudio | Manicura en Borriol",
    "description": "Conoce el estudio, la forma de trabajar y el enfoque en higiene, detalle y duración. Manicura y nail art en Borriol.",
    "h1": "Sobre nuestro estudio de manicura",
    "primaryKeyword": "estudio manicura borriol",
    "secondaryKeywords": "salón uñas borriol; higiene manicura"
  },
  "/faq/": {
    "title": "Preguntas frecuentes | Manicura en Borriol",
    "description": "Resolvemos dudas: duración, cuidados, citas, retirada, diseño, higiene y manicura para hombres en Borriol.",
    "h1": "FAQ de manicura en Borriol",
    "primaryKeyword": "preguntas manicura borriol",
    "secondaryKeywords": "duración semipermanente; retirada gel; cuidados uñas"
  },
  "/blog/": {
    "title": "Blog de manicura | Consejos y tendencias en Borriol",
    "description": "Consejos de cuidado de uñas, tendencias nail art y guías rápidas. Enfoque local Borriol/Castellón.",
    "h1": "Blog de manicura y nail art",
    "primaryKeyword": "blog manicura borriol",
    "secondaryKeywords": "cuidado uñas; tendencias uñas 2026; nail art ideas"
  }
} as const;
export type SeoEntry = (typeof seo)[keyof typeof seo];

export function getSeo(pathname: string) {
  // Normaliza para que '/servicios' y '/servicios/' coincidan
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (seo as any)[normalized] ?? null;
}
