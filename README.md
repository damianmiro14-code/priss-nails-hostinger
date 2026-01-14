# Pris's Nails — Web (Next.js + Tailwind)

Web local (Borriol, Castellón) optimizada para móvil y conversión por WhatsApp.

## Requisitos
- Node.js 20+ (recomendado)

## Hostinger (Node.js Web App)
- Selecciona Node.js 20.x o 22.x.
- Define `NEXT_PUBLIC_SITE_URL` en variables de entorno con tu dominio público.
- Comandos: `npm install` → `npm run build` → `npm run start`.

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```
Abrirá `http://localhost:3000`.

## Build / Producción
```bash
npm run build
npm run start
```

## Sustituir imágenes (IMPORTANTE)
Este repo incluye imágenes placeholder para que el proyecto sea ejecutable.  
Sustituye estos archivos por tus fotos reales (mismo nombre):
- `public/images/home-hero.jpg` (hero de inicio)
- `public/images/contact-pris.jpg` (foto en Contacto)
- `public/images/gallery-1.jpg` … `gallery-6.jpg` (galería)

## Datos de negocio (IMPORTANTE)
Edita `data/site.ts` para completar:
- Variable de entorno `NEXT_PUBLIC_SITE_URL` (dominio final, ej. https://prissnails.com)
- `contact.email` (email real)
- `contact.streetAddress`, `contact.postalCode` (si procede)
- `contact.googleMapsUrl` (si lo quieres)
- redes sociales (opcional)
