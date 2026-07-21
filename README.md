# Essentials · Boda Dolo & Radha

Página informativa e interactiva con recordatorios útiles para invitados el día de la boda.

- **URL prevista:** https://essentials.bodadoloyradha.com
- **Ecosistema:** [Web principal](https://bodadoloyradha.com) · [Alérgenos](https://alergenos.bodadoloyradha.com) · [Moments](https://moments.bodadoloyradha.com)

## Descripción visual

Experiencia mobile-first con estética mediterránea (papel marfil, verde oscuro, oro envejecido y terracota). Incluye:

- Hero editorial con ilustración de celebración y botánica animada
- Seis recordatorios con composiciones e ilustraciones SVG propias
- Checklist opcional con progreso persistente en `localStorage`
- Recorrido del día (Iglesia → Cóctel → Cena → Fiesta)
- Compartir vía Web Share API o copia al portapapeles

No usa imágenes de stock ni servicios externos para las ilustraciones.

## Stack

- Vite
- React 19
- TypeScript (estricto)
- CSS moderno (variables + animaciones propias)
- Vitest + Testing Library
- Despliegue estático en GitHub Pages

Sin backend, Supabase, cookies, analítica ni autenticación.

## Requisitos

- Node.js 22+ (recomendado)
- npm 10+
- Opcional para regenerar la imagen social: Python 3 + Pillow (`pip3 install pillow`)

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

Abre la URL que muestre Vite (normalmente `http://localhost:5173`).

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run typecheck` | Comprobación TypeScript |
| `npm run lint` | Lint con Oxlint |
| `npm run test` | Tests unitarios/integración |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualiza el build |
| `npm run generate:og` | Regenera `og-image.png` y `apple-touch-icon.png` |

## Tests

```bash
npm run test
```

Cubre renderizado de recordatorios, checklist, persistencia, progreso, reinicio, compartir (Share API + fallback) y enlaces externos.

## Build

```bash
npm run build
```

El resultado queda en `dist/` listo para GitHub Pages (`base: '/'` por dominio personalizado).

## Despliegue (GitHub Pages)

El workflow `.github/workflows/deploy.yml`:

1. Instala dependencias con `npm ci`
2. Ejecuta `typecheck`, `lint`, `test` y `build`
3. Publica el artefacto `dist` en GitHub Pages

`public/CNAME` contiene:

```text
essentials.bodadoloyradha.com
```

### Activar Pages en el repositorio

1. Crea el repo `boda-essentials` en GitHub (usuario `rtavera23` u organización)
2. Sube el código a la rama `main`
3. En **Settings → Pages**:
   - Source: **GitHub Actions**
4. Espera a que el workflow `Deploy GitHub Pages` termine en verde

### Dominio personalizado (GoDaddy)

Crea este registro DNS:

```text
Tipo: CNAME
Nombre: essentials
Valor: rtavera23.github.io
```

En GitHub Pages, confirma el dominio personalizado `essentials.bodadoloyradha.com` y espera la propagación DNS (puede tardar minutos u horas).

> Este repositorio queda preparado, pero el alta del repo, el DNS y la publicación requieren tu acceso a GitHub/GoDaddy.

## Cómo editar textos

Todos los contenidos editables están en:

```text
src/data/essentials.ts
```

Ahí están el `SITE` (SEO, fechas, enlaces) y el array `essentials` (recordatorios).

## Cómo modificar colores

Variables CSS en:

```text
src/styles/globals.css
```

Bloque `:root` (`--background`, `--green`, `--gold`, `--terracotta`, tipografías, radios…).

## Cómo añadir un nuevo recordatorio

1. Añade un ítem en `essentials` (`src/data/essentials.ts`)
2. Si necesitas una ilustración nueva, créala en `src/components/illustrations/`
3. Conéctala en `EssentialCard.tsx`
4. Añade estilos/animación en `globals.css` / `animations.css` si aplica

La checklist y el progreso se adaptan automáticamente al número de ítems.

## Cómo crear una nueva ilustración

1. Crea un componente SVG en `src/components/illustrations/`
2. Exporta desde `index.ts`
3. Usa `aria-hidden` si es decorativa, o `role="img"` + `<title>` si informa
4. Añade clase `.is-animated` y keyframes en `animations.css`

## Cómo desactivar una animación

- Respeta automáticamente `prefers-reduced-motion`
- Para desactivar una ilustración concreta, pásale `animated={false}`
- Para desactivar globalmente, comenta/elimina keyframes en `src/styles/animations.css`

## Cómo actualizar enlaces

Edita `SITE.links` en `src/data/essentials.ts`:

- `main` → web principal
- `allergens` → alérgenos
- `moments` → Moments

## Estructura principal

```text
src/
  components/
    Header.tsx
    Hero.tsx
    EssentialCard.tsx
    ChecklistProgress.tsx
    WeddingJourney.tsx
    ShareButton.tsx
    Footer.tsx
    illustrations/
  data/essentials.ts
  hooks/
  styles/
  App.tsx
public/
  CNAME
  favicon.svg
  og-image.png
  site.webmanifest
.github/workflows/deploy.yml
```

## Licencia / uso

Proyecto privado para la boda de Dolo & Radha. Ilustraciones y assets creados para este sitio.
