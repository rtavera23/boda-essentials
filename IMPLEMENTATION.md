# Implementación · boda-essentials

## Arquitectura

- **Stack:** Vite + React 19 + TypeScript estricto + CSS moderno (sin UI kit).
- **Despliegue:** sitio estático en GitHub Pages con dominio `essentials.bodadoloyradha.com` (`base: '/'`, `public/CNAME`).
- **CI:** GitHub Actions (`typecheck` → `lint` → `test` → `build` → publish `dist`).
- **Datos:** textos e IDs de recordatorios en `src/data/essentials.ts`.
- **Estado:** checklist en `localStorage` vía `useChecklist` (sin red).

Alineación con hermanos (`boda-alergenos`, `boda-photocall`): tipografías Cormorant Garamond + Source Sans 3, marca Dolo & Radha / 25·07·2026 / Valencia, enlaces a apex / alérgenos / moments. Paleta mediterránea del brief (marfil, verde oscuro, oro, terracota).

## Diseño visual

- Fondo marfil, superficies cálidas, tarjetas con composiciones alternadas (clara / verde / terracota).
- Mucho aire, titulares editoriales, ilustraciones line-art que sobresalen.
- Mobile-first; experiencia tipo “mini revista interactiva”, no grid de SaaS.

## Componentes

Header, Hero, Intro, ChecklistProgress, EssentialCard×6, WeddingJourney, ShareButton, Footer + ilustraciones SVG propias.

## Ilustraciones (SVG originales)

Fan, Allergens (+ QR decorativo), DanceShoes, Phone, Clock, Celebration, BotanicalDecoration.

## Animaciones

Apertura/balanceo de abanico, labels de alérgenos, scan line QR, zapatos en ritmo, batería, confeti contenido, reveal al scroll — todo con `prefers-reduced-motion`.

## Riesgos

- Safari `100vh` → `dvh` + fallbacks.
- Fuentes externas → `font-display: swap` + stacks de sistema.
- Persistencia checklist → clave namespaced; reset discreto.

## Criterios de aceptación

`npm run typecheck && lint && test && build` en verde; responsive 320–1440; a11y AA; OG/manifest/favicon; CNAME + workflow listos.
