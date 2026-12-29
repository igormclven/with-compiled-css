# Compiled CSS Lab · with-compiled-css

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Figormclven%2Fwith-compiled-css)

Ejemplo modernizado de [`with-compiled-css`](https://github.com/igormclven/with-compiled-css) para **Next.js 16 App Router**, **React 19**, **TypeScript** y **Compiled 2**. Conserva los tres demos originales de 2022 (`ClassNames`, `styled` y `css` prop) como punto de partida de migración y los amplía con una galería de componentes accesibles, un laboratorio de tokens CSS, una guía del pipeline de compilación y pruebas en los tres motores de navegador de Playwright.

## Stack

- Node.js `26.15.1` y npm `12.2.3`
- Next.js `16.5.3` con App Router y Turbopack
- React y React DOM `19.3.1`
- TypeScript `7.1.2` en modo estricto
- `@compiled/react` `2.1.1` y `@compiled/babel-plugin` `4.0.0`
- `@babel/core` `7.29.21` (solo para el transform de Vitest; Compiled aún se apoya en Babel 7)
- `react-icons` `5.7.0` (iconos de Lucide)
- Vitest `5.1.2` + Testing Library + jsdom, Playwright `1.66.1`, Oxlint `1.100.0` y Oxfmt `0.85.0`
- Overrides de seguridad en `package.json` (`svgo@4.1.0`, `css-what@8.1.0`, `domutils@4.1.2`) para dejar `npm audit` en 0 vulnerabilidades; solo afectan al pipeline de compilación de `@compiled/css`.

## Rutas

| Ruta             | Contenido                                                                                                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`              | Hero, código fuente vs salida compilada, los tres demos originales actualizados, tarjetas de acceso y explicación del SSR con estilos inline.                                                              |
| `/componentes`   | Galería accesible hecha desde cero con Compiled: botones, formulario con validación, switch, tabs con teclado, dialog, tooltip, keyframes, media queries, detalles plegables y comparación legacy/moderna. |
| `/laboratorio`   | Laboratorio de tokens CSS: modo claro/oscuro/sistema, 4 acentos, radio, densidad y movimiento, persistencia en `localStorage`, reset, snippet copiable e inspector de tokens.                              |
| `/como-funciona` | Pipeline de compilación, comparación de código fuente y salida compilada, APIs recomendadas, limitaciones reales en Next.js 16 y referencias.                                                              |

Estados incluidos: `loading.tsx`, `error.tsx`, `not-found.tsx` y una página 404 personalizada.

## Funcionalidades

- **Integración moderna con Turbopack:** `.babelrc` con `next/babel` (`preset-react` automático con `importSource: "@compiled/react"`) y `@compiled/babel-plugin`. No se usa `@compiled/webpack-loader` ni el flag `--webpack`.
- **Estilos compilados en build time:** `css` prop, `css()`, `cssMap()`, `keyframes()` y composición de estilos; las reglas se convierten en clases atómicas deduplicadas.
- **SSR con estilos inline:** el HTML del servidor incluye etiquetas `<style data-cmpld="true">` junto al marcado. Al hidratar, el runtime mueve los estilos al `<head>` y reutiliza la caché.
- **Temas dinámicos sin recompilar:** todos los componentes usan CSS variables (`--accent`, `--radius`, `--pad-card`, `--duration`, etc.) definidas en `src/app/globals.css`.
- **App Router híbrido:** layout y páginas son Server Components; los componentes que usan el runtime de Compiled son islas `"use client"`, porque `@compiled/react` no es compatible con React Server Components.
- **Laboratorio persistente:** preferencias validadas, guardadas en `localStorage` (`with-compiled-css:lab-settings`) y restauradas tras recargar.
- **Accesibilidad:** enlace de salto, roles ARIA, tabs con navegación por teclado, dialog con foco gestionado y cierre con Escape, tooltip con `:focus-within`, etiquetas en español y respeto a `prefers-reduced-motion`.
- **Responsive:** diseño adaptable sin scroll horizontal desde 375 px.

## Empezar

```bash
nvm use
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para servir el build de producción:

```bash
npm run build
npm run start
```

## Scripts

| Script                 | Descripción                                                             |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con Turbopack.                                   |
| `npm run build`        | Build de producción.                                                    |
| `npm run start`        | Sirve el build de producción.                                           |
| `npm run typecheck`    | Genera tipos de rutas de Next y ejecuta `tsc --noEmit`.                 |
| `npm run lint`         | Oxlint con reglas de TypeScript, React, Next.js y accesibilidad.        |
| `npm run format`       | Aplica Oxfmt.                                                           |
| `npm run format:check` | Comprueba el formato sin escribir.                                      |
| `npm run test`         | Pruebas unitarias y de componentes con Vitest.                          |
| `npm run test:watch`   | Vitest en modo observador.                                              |
| `npm run test:e2e`     | Playwright contra un build de producción en Chromium, Firefox y WebKit. |
| `npm run audit`        | Auditoría de dependencias con nivel moderado.                           |
| `npm run check`        | Formato, lint, tipos, pruebas y build.                                  |

## Arquitectura

```text
src/
  app/                 Rutas App Router, layout, estados, icono y globals.css
  components/
    lab/               Provider de preferencias del laboratorio
    layout/            Header, footer, contenedor y cabecera de páginas
    home/              Hero, demos originales (legacy), tarjetas y prueba SSR
    showcase/          Galería de componentes, overlays y comparación legacy
    playground/        Controles, vista previa con inspector y panel de código
    docs/              Guía del pipeline y limitaciones
    ui/                Botones, cards, badges, code blocks y primitivas
    states.tsx         Estados de carga, error y 404
  lib/
    lab-settings.ts    Tipos, defaults, validación, snippet, tokens y script de tema
    legacy-colors.ts   Colores originales del ejemplo de 2022
```

### Integración Next.js 16 + Compiled

`.babelrc`:

```json
{
  "presets": [
    [
      "next/babel",
      {
        "preset-react": {
          "runtime": "automatic",
          "importSource": "@compiled/react"
        }
      }
    ]
  ],
  "plugins": [["@compiled/babel-plugin", { "importReact": false }]]
}
```

`tsconfig.json` declara `"jsx": "react-jsx"` y `"jsxImportSource": "@compiled/react"` para que TypeScript conozca el `css` prop.

- **Turbopack + Babel:** Next.js 16 detecta `.babelrc` y ejecuta Babel automáticamente; el build y el desarrollo funcionan con Turbopack por defecto.
- **Sin extracción de CSS:** en Next.js 16 el `CompiledExtractPlugin` choca con el `mini-css-extract-plugin` empaquetado por Next (`unknown property 'cssModules'`). Se mantiene la inyección de estilos en runtime/SSR del ejemplo original.
- **Server Components:** cualquier componente que importe APIs de Compiled debe ser Client Component (`"use client"`). El layout y las páginas siguen siendo Server Components que renderizan islas cliente.
- **Alias `@/*`:** el resolutor por defecto de Compiled no resuelve los paths de `tsconfig.json` al evaluar imports usados dentro de estilos. Las constantes compartidas con los demos legacy se importan con rutas relativas.

### Laboratorio y temas

- `src/app/globals.css` define los tokens semánticos en `:root`, las variantes oscuras bajo `html[data-theme="dark"]`, los acentos bajo `html[data-accent]`, el radio bajo `html[data-radius]`, la densidad bajo `html[data-density]` y el movimiento bajo `html[data-motion]`.
- `buildThemeInitScript()` genera un script inline que aplica los atributos guardados en `localStorage` antes del primer pintado.
- `LabProvider` restaura y valida las preferencias después del montaje, aplica los atributos a `document.documentElement`, escucha cambios de `prefers-color-scheme` y persiste los cambios.
- El tema por defecto es `system`: claro u oscuro según la preferencia del sistema operativo.

### Migración desde el ejemplo original

| Antes (2022)                                   | Ahora                                                                                      |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Pages Router en JavaScript                     | App Router con TypeScript estricto                                                         |
| `@compiled/react ^0.6.7`                       | `@compiled/react 2.1.1`                                                                    |
| `@compiled/webpack-loader` en `next.config.js` | `@compiled/babel-plugin` en `.babelrc` con Turbopack                                       |
| `next: "latest"` (Next 12)                     | Next.js `16.5.3`                                                                           |
| React `^17.0.2`                                | React `19.3.1`                                                                             |
| `.babelrc` con `@babel/plugin-syntax-jsx`      | `.babelrc` con `next/babel` (`importSource: "@compiled/react"`) y `@compiled/babel-plugin` |
| `ClassNames` y `styled` sin marcar             | Se conservan como demos legacy documentados; se recomienda `css` y `cssMap`                |
| `css` prop sin tipado ni JSX import source     | `css` prop tipado con `css()` y `jsxImportSource`                                          |
| Sin lockfile, tipos, lint, pruebas ni CI       | `package-lock.json`, TypeScript, Oxlint, Oxfmt, Vitest, Playwright y `npm run check`       |

## Pruebas

```bash
npm run check
npm run test:e2e
```

- **Vitest + Testing Library:** 31 pruebas que cubren validación/merge de preferencias, helpers de almacenamiento, script de arranque, snippet, provider (restauración, reset, errores de storage y modo sistema), laboratorio (controles, inspector, copia con éxito/fallback/error), galería (botones, formulario, switch, tabs con teclado, dialog con foco y Escape, tooltip, keyframes, detalles), estados y secciones de la portada.
- **Transform de Compiled en Vitest:** `vitest.config.mts` incluye un plugin de Vite que ejecuta `@compiled/babel-plugin` con `@babel/core` antes de transformar, para que los componentes se rendericen con sus clases compiladas reales.
- **Playwright:** 10 casos por navegador (30 ejecuciones) sobre el build de producción en Chromium, Firefox y WebKit. Comprueban errores de consola, estilos compilados reales en el navegador, navegación entre las cuatro rutas, interacciones de la galería, persistencia y reset del laboratorio y del modo de color, copia del snippet, `prefers-reduced-motion`, responsive a 375 px, HTML SSR con estilos `data-cmpld` en todas las rutas y la página 404.

Para instalar los navegadores la primera vez:

```bash
npx playwright install chromium firefox webkit
```

En distribuciones Linux sin las dependencias del sistema para WebKit puede ser necesario ejecutar `npx playwright install-deps`. En sistemas muy nuevos (por ejemplo Arch/CachyOS con ICU más reciente que el esperado por el bundle de WebKit) puede usarse `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` junto con las librerías necesarias en la caché de Playwright.

## Despliegue en Vercel

El proyecto es estático/SSG, no requiere variables de entorno ni backend, y Vercel detecta Next.js automáticamente. El comando de build es `npm run build` (Next.js 16 con Turbopack y Babel vía `.babelrc`).

## Referencias

- [Compiled CSS-in-JS — documentación oficial](https://compiledcssinjs.com/docs/installation)
- [Compiled `css` prop](https://compiledcssinjs.com/docs/api-css-prop)
- [Compiled `cssMap`](https://compiledcssinjs.com/docs/api-cssmap)
- [Next.js Turbopack](https://nextjs.org/docs/app/api-reference/turbopack)
- [Repositorio with-compiled-css](https://github.com/igormclven/with-compiled-css)

## Créditos

- [Compiled](https://github.com/atlassian-labs/compiled) de Atlassian.
- [Next.js](https://nextjs.org) y el ejemplo original `with-compiled-css` de Vercel.
- Iconos de [Lucide](https://lucide.dev) vía `react-icons`.
