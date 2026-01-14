export const site = {
  name: "Pris's Nails",
  tagline: "Cuando tus uñas brillan, tu confianza también.",
  locale: "es-ES",
  region: "ES",
  city: "Borriol",
  province: "Castellón",
  country: "España",
  // Principal canal de conversión
  whatsapp: {
    // Incluye prefijo de país (España = 34). Formato para wa.me (solo números).
    numberE164Digits: "34608333912",
    display: "608 333 912",
    defaultMessage: "Hola, me gustaría pedir cita en Pris's Nails. ¿Qué disponibilidad tenéis?"
  },
  // Datos pendientes (no se inventan): completa cuando los tengas.
  contact: {
    email: "pendiente@ejemplo.com", // TODO: sustituir por email real
    streetAddress: "", // TODO: calle y número si es público
    postalCode: "", // TODO
    googleMapsUrl: "", // TODO: enlace real si lo quieres
  },
  social: {
    instagramUrl: "", // TODO
    facebookUrl: "", // TODO
    tiktokUrl: "", // TODO
  },
  url: "https://example.com" // TODO: cambia al dominio final
} as const;

export type Site = typeof site;
