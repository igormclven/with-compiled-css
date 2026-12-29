"use client";

import { css } from "@compiled/react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/button";
import { Card, CodeBlock, SectionHeading } from "@/components/ui/primitives";

const layoutStyles = css({
  display: "grid",
  gap: "20px",
  alignItems: "start",
  gridTemplateColumns: "1fr",
  "@media (min-width: 900px)": {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.05fr)",
  },
});

const listStyles = css({
  margin: 0,
  padding: 0,
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

const listItem = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "10px",
  color: "var(--text-muted)",
  fontSize: "0.9375rem",
  lineHeight: 1.65,
});

const checkIcon = css({
  flexShrink: 0,
  marginTop: "3px",
  color: "var(--success)",
  fontSize: "1rem",
});

const ctaRow = css({
  marginTop: "20px",
});

const SSR_SNIPPET = `<!-- HTML renderizado en servidor -->
<style data-cmpld="true">
  ._1e0c1txw{display:flex}
  ._ca0qftgi{padding-top:8px}
  ._2rko1l7b{border-radius:3px}
</style>
<div class="_1e0c1txw _ca0qftgi _2rko1l7b">
  Contenido con estilos atómicos
</div>`;

export function SsrProof() {
  return (
    <section aria-labelledby="ssr-heading">
      <SectionHeading
        id="ssr-heading"
        eyebrow="SSR sin extracción"
        title="Estilos listos antes de hidratar"
        description="Compiled inyecta las reglas atómicas junto al marcado durante el render en servidor. Al hidratar, su runtime mueve las etiquetas al head y reutiliza la caché, sin parpadeos."
      />
      <div css={layoutStyles}>
        <Card>
          <ul css={listStyles}>
            <li css={listItem}>
              <LuCheck aria-hidden="true" css={checkIcon} />
              <span>
                Las reglas se compilan a clases atómicas deduplicadas por propiedad y valor.
              </span>
            </li>
            <li css={listItem}>
              <LuCheck aria-hidden="true" css={checkIcon} />
              <span>
                El HTML del servidor incluye etiquetas <code>&lt;style data-cmpld&gt;</code> junto a
                cada componente cliente.
              </span>
            </li>
            <li css={listItem}>
              <LuCheck aria-hidden="true" css={checkIcon} />
              <span>
                Los temas y variantes en runtime usan CSS variables: cambian sin recompilar y sin
                generar clases nuevas.
              </span>
            </li>
            <li css={listItem}>
              <LuCheck aria-hidden="true" css={checkIcon} />
              <span>
                No se usa extracción de CSS: en Next.js 16 el pipeline de CSS no es compatible con
                el plugin de extracción de Compiled.
              </span>
            </li>
          </ul>
          <div css={ctaRow}>
            <ButtonLink href="/como-funciona" variant="secondary" size="sm">
              Ver el pipeline completo
              <LuArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
        </Card>
        <CodeBlock code={SSR_SNIPPET} label="Salida SSR (ilustrativa)" />
      </div>
    </section>
  );
}
