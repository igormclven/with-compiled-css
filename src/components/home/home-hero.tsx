"use client";

import { css } from "@compiled/react";
import { LuArrowRight, LuSlidersHorizontal, LuSparkles } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/button";
import { Badge, CodeBlock } from "@/components/ui/primitives";

const heroStyles = css({
  display: "grid",
  gap: "32px",
  alignItems: "center",
  paddingBottom: "52px",
  "@media (min-width: 940px)": {
    gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
    gap: "48px",
    paddingBottom: "72px",
  },
});

const copyStyles = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "18px",
  minWidth: 0,
});

const titleStyles = css({
  margin: 0,
  fontSize: "clamp(2.5rem, 6.4vw, 4.6rem)",
  lineHeight: 0.98,
  letterSpacing: "-0.055em",
  color: "var(--text)",
});

const accentWord = css({
  backgroundImage: "linear-gradient(120deg, var(--accent) 0%, #7c3aed 55%, #dc2626 100%)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
});

const leadStyles = css({
  margin: 0,
  maxWidth: "56ch",
  color: "var(--text-muted)",
  fontSize: "clamp(1rem, 1.6vw, 1.15rem)",
  lineHeight: 1.7,
});

const actionsStyles = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
  marginTop: "4px",
});

const chipsStyles = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginTop: "6px",
});

const codeCardStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  minWidth: 0,
});

const compiledHint = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "8px",
  color: "var(--text-muted)",
  fontSize: "0.8125rem",
  lineHeight: 1.6,
});

const atomicClass = css({
  fontFamily: "var(--font-mono)",
  fontSize: "0.78rem",
  paddingInline: "7px",
  paddingBlock: "2px",
  borderRadius: "6px",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
  color: "var(--text)",
});

const HERO_CODE = `import { css } from "@compiled/react";

const card = css({
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
});

export function Demo() {
  return (
    <article css={card}>
      Compilado en build time
    </article>
  );
}`;

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" css={heroStyles}>
      <div css={copyStyles}>
        <Badge tone="accent">
          <LuSparkles aria-hidden="true" />
          Next.js 16 · React 19 · Compiled 2
        </Badge>
        <h1 id="hero-heading" css={titleStyles}>
          <span css={accentWord}>Compiled</span> CSS Lab
        </h1>
        <p css={leadStyles}>
          Estilos compilados en build time a clases atómicas, renderizados en servidor con etiquetas{" "}
          <code>&lt;style data-cmpld&gt;</code> y temas dinámicos con CSS variables. Explora
          componentes accesibles y experimenta con tokens sin recompilar.
        </p>
        <div css={actionsStyles}>
          <ButtonLink href="/componentes">
            Explorar componentes
            <LuArrowRight aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/laboratorio" variant="secondary">
            <LuSlidersHorizontal aria-hidden="true" />
            Abrir laboratorio
          </ButtonLink>
        </div>
        <div css={chipsStyles}>
          <Badge tone="neutral">Turbopack + Babel plugin</Badge>
          <Badge tone="neutral">TypeScript estricto</Badge>
          <Badge tone="neutral">SSR con estilos inline</Badge>
          <Badge tone="neutral">Sin librería de UI</Badge>
        </div>
      </div>

      <div css={codeCardStyles}>
        <CodeBlock code={HERO_CODE} label="src/components/demo.tsx" />
        <div css={compiledHint}>
          <span>Compilado a clases atómicas:</span>
          <code css={atomicClass}>_syaz13q2</code>
          <code css={atomicClass}>_ca0qftgi</code>
          <code css={atomicClass}>_2rko1l7b</code>
          <span>+ una etiqueta &lt;style data-cmpld&gt; por componente.</span>
        </div>
      </div>
    </section>
  );
}
