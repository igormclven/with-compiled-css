"use client";

import { css } from "@compiled/react";
import {
  LuArrowRight,
  LuBookOpen,
  LuBraces,
  LuExternalLink,
  LuLayers,
  LuTerminal,
  LuTriangleAlert,
  LuZap,
} from "react-icons/lu";
import { Badge, Card, CodeBlock, SectionHeading } from "@/components/ui/primitives";

const pageStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "56px",
  "@media (min-width: 768px)": {
    gap: "72px",
  },
});

const pipelineGrid = css({
  display: "grid",
  gap: "14px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 760px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  "@media (min-width: 1040px)": {
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  },
});

const stepCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  minWidth: 0,
});

const stepHeader = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
});

const stepNumber = css({
  width: "30px",
  height: "30px",
  display: "grid",
  placeItems: "center",
  borderRadius: "999px",
  backgroundColor: "var(--accent-soft)",
  color: "var(--accent-strong)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.8rem",
  fontWeight: 700,
  flexShrink: 0,
});

const stepTitle = css({
  margin: 0,
  fontSize: "0.95rem",
  letterSpacing: "-0.01em",
});

const stepText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.84rem",
  lineHeight: 1.65,
});

const twoColumn = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  alignItems: "start",
  "@media (min-width: 920px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

const codePair = css({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minWidth: 0,
});

const codeLabelRow = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  flexWrap: "wrap",
});

const codeLabel = css({
  margin: 0,
  fontSize: "0.95rem",
  letterSpacing: "-0.01em",
});

const noteStyles = css({
  margin: 0,
  padding: "12px 14px",
  borderRadius: "var(--radius)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
  color: "var(--text-muted)",
  fontSize: "0.84rem",
  lineHeight: 1.65,
});

const apiGrid = css({
  display: "grid",
  gap: "14px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 760px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

const apiCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  minWidth: 0,
});

const apiTitle = css({
  margin: 0,
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "8px",
  fontSize: "0.95rem",
  letterSpacing: "-0.01em",
});

const apiText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.85rem",
  lineHeight: 1.65,
});

const limitationsGrid = css({
  display: "grid",
  gap: "14px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 880px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

const limitationCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  minWidth: 0,
});

const limitationHeader = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
});

const limitationIcon = css({
  color: "var(--accent-strong)",
  fontSize: "1rem",
  flexShrink: 0,
});

const limitationTitle = css({
  margin: 0,
  fontSize: "0.95rem",
});

const limitationText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.85rem",
  lineHeight: 1.7,
});

const linksRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
});

const resourceLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  paddingInline: "12px",
  paddingBlock: "8px",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border-strong)",
  backgroundColor: "var(--surface)",
  color: "var(--text)",
  fontSize: "0.85rem",
  fontWeight: 600,
  textDecoration: "none",
  transitionProperty: "border-color, background-color, color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
  "&:hover": {
    borderColor: "var(--accent)",
    backgroundColor: "var(--bg-subtle)",
    color: "var(--accent-strong)",
  },
});

const SOURCE_SNIPPET = `import { css } from "@compiled/react";

const badge = css({
  display: "inline-flex",
  paddingInline: "10px",
  borderRadius: "999px",
  backgroundColor: "var(--accent-soft)",
  color: "var(--accent-strong)",
  "&:hover": { backgroundColor: "var(--accent)" },
});

export function Demo() {
  return <span css={badge}>Compilado</span>;
}`;

const OUTPUT_SNIPPET = `<!-- Salida ilustrativa del Babel plugin -->
<style data-cmpld="true">
  ._1e0c1txw{display:inline-flex}
  ._19bvutgg{padding-left:10px}
  ._2rko1l7b{border-radius:999px}
  ._bfhk1j28{background-color:var(--accent-soft)}
  ._syaz1cj8{color:var(--accent-strong)}
  ._30l3hover:hover{background-color:var(--accent)}
</style>
<span class="_1e0c1txw _19bvutgg _2rko1l7b _bfhk1j28 _syaz1cj8 _30l3hover">
  Compilado
</span>`;

const STEPS = [
  {
    icon: LuBraces,
    title: "Código fuente",
    text: "Escribes JSX con css prop, css(), cssMap() y keyframes() tipados con TypeScript.",
  },
  {
    icon: LuZap,
    title: "Babel plugin",
    text: "Next.js 16 usa Babel automáticamente al detectar .babelrc; @compiled/babel-plugin transforma los estilos con Turbopack.",
  },
  {
    icon: LuLayers,
    title: "CSS atómico",
    text: "Cada declaración se convierte en una clase hasheada y el plugin inyecta <style data-cmpld> junto al componente.",
  },
  {
    icon: LuTerminal,
    title: "SSR e hidratación",
    text: "El HTML del servidor ya incluye los estilos. Al hidratar, el runtime mueve las etiquetas al head y reutiliza la caché.",
  },
] as const;

export function HowItWorks() {
  return (
    <div css={pageStack}>
      <section aria-labelledby="pipeline-heading">
        <SectionHeading
          id="pipeline-heading"
          eyebrow="Pipeline"
          title="De TSX a CSS atómico en cuatro pasos"
          description="Compiled no interpreta estilos en el navegador: los resuelve durante el build. El resultado son clases atómicas deduplicadas y un runtime mínimo para SSR."
        />
        <div css={pipelineGrid}>
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.title} css={stepCard}>
                <div css={stepHeader}>
                  <span css={stepNumber}>{index + 1}</span>
                  <Icon aria-hidden="true" />
                </div>
                <h3 css={stepTitle}>{step.title}</h3>
                <p css={stepText}>{step.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="salida-heading">
        <SectionHeading
          id="salida-heading"
          eyebrow="Entrada y salida"
          title="Lo que escribes y lo que llega al navegador"
          description="El css prop se compila a clases atómicas y a una etiqueta style que viaja con el marcado SSR. Los nombres de clase son ilustrativos."
        />
        <div css={twoColumn}>
          <div css={codePair}>
            <div css={codeLabelRow}>
              <h3 css={codeLabel}>Código fuente</h3>
              <Badge tone="accent">TSX + Compiled</Badge>
            </div>
            <CodeBlock code={SOURCE_SNIPPET} label="src/components/badge.tsx" />
          </div>
          <div css={codePair}>
            <div css={codeLabelRow}>
              <h3 css={codeLabel}>Salida compilada</h3>
              <Badge tone="success">HTML + CSS</Badge>
            </div>
            <CodeBlock code={OUTPUT_SNIPPET} label="HTML renderizado en servidor" />
          </div>
        </div>
        <p css={[noteStyles, { marginTop: "14px" }]}>
          Las variables CSS como <code>--accent-soft</code> o <code>--radius</code> permiten cambiar
          el tema en runtime sin recompilar. Las clases atómicas se deduplican por propiedad y valor
          en todos los componentes.
        </p>
      </section>

      <section aria-labelledby="apis-heading">
        <SectionHeading
          id="apis-heading"
          eyebrow="APIs"
          title="Qué usar hoy en Compiled 2"
          description="La documentación oficial marca styled y ClassNames como APIs deprecadas. Estas son las alternativas recomendadas y su relación con el ejemplo original."
        />
        <div css={apiGrid}>
          <Card>
            <div css={apiCard}>
              <h3 css={apiTitle}>
                css prop + css() <Badge tone="success">Recomendado</Badge>
              </h3>
              <p css={apiText}>
                La forma principal de aplicar estilos. Con <code>jsxImportSource</code> y el plugin
                de Babel configurados, <code>css=&#123;css(&#123;...&#125;)&#125;</code> se compila
                a clases atómicas y se beneficia del tipado de TypeScript.
              </p>
            </div>
          </Card>
          <Card>
            <div css={apiCard}>
              <h3 css={apiTitle}>
                cssMap() <Badge tone="success">Recomendado</Badge>
              </h3>
              <p css={apiText}>
                Reemplaza variantes con props dinámicas: defines un mapa de variantes estáticas y
                eliges una en runtime. Ideal para botones, badges y estados de componentes.
              </p>
            </div>
          </Card>
          <Card>
            <div css={apiCard}>
              <h3 css={apiTitle}>
                keyframes() <Badge tone="success">Recomendado</Badge>
              </h3>
              <p css={apiText}>
                Genera animaciones <code>@keyframes</code> en build time. Combínalas con variables
                CSS como <code>--spin-duration</code> para respetar{" "}
                <code>prefers-reduced-motion</code> y el ajuste de movimiento del laboratorio.
              </p>
            </div>
          </Card>
          <Card>
            <div css={apiCard}>
              <h3 css={apiTitle}>
                ClassNames y styled <Badge tone="warning">Legacy</Badge>
              </h3>
              <p css={apiText}>
                Siguen funcionando en Compiled 2 y se conservan en la portada para mostrar la
                migración desde el ejemplo de 2022. Para código nuevo se prefiere <code>css</code>,{" "}
                <code>cssMap</code> y variables CSS en <code>style</code>.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section aria-labelledby="limitaciones-heading">
        <SectionHeading
          id="limitaciones-heading"
          eyebrow="Next.js 16"
          title="Decisiones y limitaciones reales"
          description="Estas son las restricciones encontradas al integrar Compiled con Next.js 16 App Router y Turbopack, y cómo las resuelve este ejemplo."
        />
        <div css={limitationsGrid}>
          <article css={limitationCard}>
            <div css={limitationHeader}>
              <LuTriangleAlert aria-hidden="true" css={limitationIcon} />
              <h3 css={limitationTitle}>Server Components y createContext</h3>
            </div>
            <p css={limitationText}>
              El runtime de <code>@compiled/react</code> llama a <code>createContext</code>, que no
              existe en el entorno React Server Components. Por eso todos los componentes que usan
              APIs de Compiled llevan <code>&quot;use client&quot;</code>; las páginas y el layout
              siguen siendo Server Components que renderizan islas cliente.
            </p>
          </article>

          <article css={limitationCard}>
            <div css={limitationHeader}>
              <LuTriangleAlert aria-hidden="true" css={limitationIcon} />
              <h3 css={limitationTitle}>Sin extracción de CSS</h3>
            </div>
            <p css={limitationText}>
              En Next.js 16 el plugin <code>CompiledExtractPlugin</code> choca con el{" "}
              <code>mini-css-extract-plugin</code> empaquetado por Next (
              <code>unknown property &apos;cssModules&apos;</code>). Se mantiene la inyección de
              estilos en runtime/SSR, igual que el ejemplo original.
            </p>
          </article>

          <article css={limitationCard}>
            <div css={limitationHeader}>
              <LuTriangleAlert aria-hidden="true" css={limitationIcon} />
              <h3 css={limitationTitle}>Alias de TypeScript en estilos</h3>
            </div>
            <p css={limitationText}>
              El resolutor por defecto del Babel plugin no entiende los paths <code>@/*</code> de
              <code>tsconfig.json</code> al evaluar imports usados dentro de estilos. Las constantes
              de estilo de migración se importan con rutas relativas para evitar el error de
              resolución.
            </p>
          </article>

          <article css={limitationCard}>
            <div css={limitationHeader}>
              <LuTriangleAlert aria-hidden="true" css={limitationIcon} />
              <h3 css={limitationTitle}>Turbopack + Babel, no webpack loader</h3>
            </div>
            <p css={limitationText}>
              Next.js 16 usa Turbopack por defecto y soporta configuración de Babel. La integración
              usa <code>.babelrc</code> con <code>@compiled/babel-plugin</code> en lugar de{" "}
              <code>@compiled/webpack-loader</code>, evitando <code>--webpack</code> y manteniendo
              el flujo moderno del framework.
            </p>
          </article>

          <article css={limitationCard}>
            <div css={limitationHeader}>
              <LuTriangleAlert aria-hidden="true" css={limitationIcon} />
              <h3 css={limitationTitle}>Testing con Vitest</h3>
            </div>
            <p css={limitationText}>
              Vitest no ejecuta Babel por defecto. El proyecto incluye un pequeño plugin de Vite que
              transforma los archivos con <code>@compiled/babel-plugin</code> antes de la
              transformación de Vite, permitiendo probar componentes con Testing Library sin perder
              las clases compiladas.
            </p>
          </article>

          <article css={limitationCard}>
            <div css={limitationHeader}>
              <LuTriangleAlert aria-hidden="true" css={limitationIcon} />
              <h3 css={limitationTitle}>Estilos dinámicos con CSS variables</h3>
            </div>
            <p css={limitationText}>
              Las props dinámicas de <code>styled</code> y los selectores dinámicos tienen
              limitaciones en un modelo de compilación estática. Este ejemplo prioriza variantes con{" "}
              <code>cssMap</code> y tokens con CSS variables, que sí funcionan en runtime.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="recursos-heading">
        <SectionHeading
          id="recursos-heading"
          eyebrow="Referencias"
          title="Para seguir leyendo"
          description="Documentación oficial de Compiled y Next.js, además del código fuente de este ejemplo."
        />
        <div css={linksRow}>
          <a
            href="https://compiledcssinjs.com/docs/installation"
            target="_blank"
            rel="noopener noreferrer"
            css={resourceLink}
          >
            <LuBookOpen aria-hidden="true" />
            Instalación de Compiled
            <LuExternalLink aria-hidden="true" />
          </a>
          <a
            href="https://compiledcssinjs.com/docs/api-css-prop"
            target="_blank"
            rel="noopener noreferrer"
            css={resourceLink}
          >
            <LuArrowRight aria-hidden="true" />
            API css prop
            <LuExternalLink aria-hidden="true" />
          </a>
          <a
            href="https://nextjs.org/docs/app/api-reference/turbopack"
            target="_blank"
            rel="noopener noreferrer"
            css={resourceLink}
          >
            <LuTerminal aria-hidden="true" />
            Turbopack en Next.js
            <LuExternalLink aria-hidden="true" />
          </a>
          <a
            href="https://github.com/igormclven/with-compiled-css"
            target="_blank"
            rel="noopener noreferrer"
            css={resourceLink}
          >
            <LuLayers aria-hidden="true" />
            Repositorio with-compiled-css
            <LuExternalLink aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
