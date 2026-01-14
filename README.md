# Pris's Nails â€” Web (Next.js + Tailwind)

Web local (Borriol, CastellÃ³n) optimizada para mÃ³vil y conversiÃ³n por WhatsApp.

## Requisitos
- Node.js 20+ (recomendado)

## Hostinger (Node.js Web App)
- Selecciona Node.js 20.x o 22.x.
- Define `NEXT_PUBLIC_SITE_URL` en variables de entorno con tu dominio pÃºblico.
- Comandos: `npm install` â†’ `npm run build` â†’ `npm run start`.

## InstalaciÃ³n
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```
AbrirÃ¡ `http://localhost:3000`.

## Build / ProducciÃ³n
```bash
npm run build
npm run start
```

## Sustituir imÃ¡genes (IMPORTANTE)
Este repo incluye imÃ¡genes placeholder para que el proyecto sea ejecutable.  
Sustituye estos archivos por tus fotos reales (mismo nombre):
- `public/images/priss-nails-manicura-borriol-hero.jpg` (hero de inicio)
- `public/images/contact-pris.jpg` (foto en Contacto)
- `public/images/gallery-1.jpg` â€¦ `gallery-6.jpg` (galerÃ­a)

## Datos de negocio (IMPORTANTE)
Edita `data/site.ts` para completar:
- Variable de entorno `NEXT_PUBLIC_SITE_URL` (dominio final, ej. https://prissnails.com)
- `contact.email` (email real)
- `contact.streetAddress`, `contact.postalCode` (si procede)
- `contact.googleMapsUrl` (si lo quieres)
- redes sociales (opcional)

