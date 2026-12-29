"use client";

import { css, cssMap } from "@compiled/react";
import { useLabSettings } from "@/components/lab/lab-provider";
import { Badge } from "@/components/ui/primitives";
import {
  DENSITY_OPTIONS,
  DENSITY_TOKENS,
  RADIUS_OPTIONS,
  RADIUS_TOKENS,
  findOptionLabel,
  getTokenRows,
} from "@/lib/lab-settings";

const wrapperStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  minWidth: 0,
});

const headerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "10px",
});

const headingStyles = css({
  margin: 0,
  fontSize: "1.1rem",
  letterSpacing: "-0.02em",
});

const previewSurface = css({
  display: "flex",
  flexDirection: "column",
  gap: "var(--gap-stack)",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  boxShadow: "var(--shadow-lg)",
  transitionProperty: "background-color, border-color, border-radius, padding, box-shadow",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const previewEyebrow = css({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "8px",
});

const previewTitle = css({
  margin: 0,
  fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
  lineHeight: 1.15,
  letterSpacing: "-0.03em",
});

const previewText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.95rem",
  lineHeight: 1.7,
});

const previewButtons = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
});

const previewButtonBase = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "var(--control-height)",
  paddingInline: "14px",
  borderRadius: "var(--radius)",
  fontSize: "0.85rem",
  fontWeight: 600,
  transitionProperty: "background-color, border-color, color, border-radius",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const previewButtonVariants = cssMap({
  primary: {
    backgroundColor: "var(--accent)",
    color: "var(--accent-contrast)",
    border: "1px solid var(--accent)",
  },
  secondary: {
    backgroundColor: "var(--surface)",
    color: "var(--text)",
    border: "1px solid var(--border-strong)",
  },
});

const metaGrid = css({
  display: "grid",
  gap: "8px",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  "@media (max-width: 420px)": {
    gridTemplateColumns: "1fr",
  },
});

const metaItem = css({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  padding: "10px",
  borderRadius: "calc(var(--radius) - 2px)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
  minWidth: 0,
});

const metaLabel = css({
  fontSize: "0.72rem",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "var(--text-muted)",
});

const metaValue = css({
  fontSize: "0.8rem",
  fontWeight: 600,
  fontFamily: "var(--font-mono)",
  overflowWrap: "anywhere",
});

const inspectorCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
});

const inspectorHeading = css({
  margin: 0,
  fontSize: "0.95rem",
  letterSpacing: "-0.01em",
});

const inspectorHint = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.82rem",
  lineHeight: 1.6,
});

const tokenList = css({
  margin: 0,
  display: "grid",
  gap: "6px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 560px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

const tokenRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  paddingInline: "10px",
  paddingBlock: "6px",
  borderRadius: "var(--radius-sm)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
  fontSize: "0.78rem",
  minWidth: 0,
});

const tokenTerm = css({
  color: "var(--text-muted)",
  fontFamily: "var(--font-mono)",
  overflowWrap: "anywhere",
});

const tokenValue = css({
  margin: 0,
  fontWeight: 600,
  fontFamily: "var(--font-mono)",
  overflowWrap: "anywhere",
  textAlign: "right",
});

export function PlaygroundPreview() {
  const { settings, resolvedMode, ready } = useLabSettings();
  const densityLabel = findOptionLabel(DENSITY_OPTIONS, settings.density);
  const radiusLabel = findOptionLabel(RADIUS_OPTIONS, settings.radius);
  const rows = getTokenRows(settings, resolvedMode);

  return (
    <section aria-labelledby="preview-heading" css={wrapperStyles}>
      <div css={headerRow}>
        <h2 id="preview-heading" css={headingStyles}>
          Vista previa
        </h2>
        <Badge tone="accent" data-testid="preview-mode">
          Modo activo: {resolvedMode === "dark" ? "Oscuro" : "Claro"}
        </Badge>
      </div>

      <div css={previewSurface} data-testid="lab-preview">
        <div css={previewEyebrow}>
          <Badge tone="accent">Compiled CSS Lab</Badge>
          <Badge tone="neutral">React 19 · Next.js 16</Badge>
        </div>
        <h3 css={previewTitle}>Tarjeta de ejemplo</h3>
        <p css={previewText}>
          Los estilos de esta tarjeta usan CSS variables para el acento, el radio, la densidad y las
          transiciones. Compiled compila las clases una sola vez; el tema cambia en runtime.
        </p>
        <div css={previewButtons}>
          <span css={[previewButtonBase, previewButtonVariants.primary]}>Acción principal</span>
          <span css={[previewButtonBase, previewButtonVariants.secondary]}>Secundaria</span>
        </div>
        <div css={metaGrid}>
          <div css={metaItem}>
            <span css={metaLabel}>Radio</span>
            <span css={metaValue} data-testid="meta-radius">
              {radiusLabel} · {RADIUS_TOKENS[settings.radius]}
            </span>
          </div>
          <div css={metaItem}>
            <span css={metaLabel}>Densidad</span>
            <span css={metaValue} data-testid="meta-density">
              {densityLabel} · {DENSITY_TOKENS[settings.density].cardPadding}
            </span>
          </div>
          <div css={metaItem}>
            <span css={metaLabel}>Movimiento</span>
            <span css={metaValue} data-testid="meta-motion">
              {settings.motion ? "Activado" : "Detenido"}
            </span>
          </div>
        </div>
      </div>

      <div css={inspectorCard}>
        <h3 css={inspectorHeading}>Inspector de tokens CSS</h3>
        <p css={inspectorHint}>
          {ready
            ? "Valores activos aplicados al documento. Las clases compiladas no cambian; solo cambian las variables."
            : "Leyendo preferencias guardadas…"}
        </p>
        <dl css={tokenList} data-testid="token-inspector">
          {rows.map((row) => (
            <div key={row.name} css={tokenRow}>
              <dt css={tokenTerm}>{row.name}</dt>
              <dd css={tokenValue}>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
