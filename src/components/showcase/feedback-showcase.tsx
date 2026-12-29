"use client";

import { css, cssMap, keyframes } from "@compiled/react";
import { LuCircleAlert, LuCircleCheck, LuInfo, LuTriangleAlert } from "react-icons/lu";
import { Badge, Card, SectionHeading } from "@/components/ui/primitives";

const gridStyles = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 880px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

const cardContent = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  minWidth: 0,
});

const subheading = css({
  margin: 0,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
});

const hintText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.875rem",
  lineHeight: 1.65,
});

const alertBase = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "10px",
  paddingInline: "12px",
  paddingBlock: "10px",
  borderRadius: "var(--radius)",
  fontSize: "0.85rem",
  lineHeight: 1.55,
});

const alertVariants = cssMap({
  info: {
    backgroundColor: "var(--accent-soft)",
    color: "var(--accent-strong)",
  },
  success: {
    backgroundColor: "var(--success-soft)",
    color: "var(--success)",
  },
  warning: {
    backgroundColor: "var(--warning-soft)",
    color: "var(--warning)",
  },
  danger: {
    backgroundColor: "var(--danger-soft)",
    color: "var(--danger)",
  },
});

const alertIcon = css({
  flexShrink: 0,
  marginTop: "2px",
  fontSize: "1rem",
});

const badgeRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
});

const tooltipWrap = css({
  position: "relative",
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "8px",
  "&:hover [role='tooltip'], &:focus-within [role='tooltip']": {
    opacity: 1,
    visibility: "visible",
    transform: "translateY(0)",
  },
});

const tooltipTrigger = css({
  paddingInline: "12px",
  paddingBlock: "8px",
  borderRadius: "var(--radius)",
  border: "1px dashed var(--border-strong)",
  backgroundColor: "var(--surface)",
  color: "var(--text)",
  fontSize: "0.875rem",
  fontWeight: 600,
  transitionProperty: "border-color, background-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
  "&:hover": {
    borderColor: "var(--accent)",
    backgroundColor: "var(--bg-subtle)",
  },
});

const tooltipBubble = css({
  position: "absolute",
  top: "calc(100% + 8px)",
  left: 0,
  zIndex: 10,
  maxWidth: "280px",
  paddingInline: "12px",
  paddingBlock: "8px",
  borderRadius: "var(--radius)",
  backgroundColor: "var(--text)",
  color: "var(--bg)",
  fontSize: "0.8125rem",
  lineHeight: 1.5,
  opacity: 0,
  visibility: "hidden",
  transform: "translateY(-4px)",
  pointerEvents: "none",
  transitionProperty: "opacity, transform, visibility",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const spin = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(360deg)" },
});

const pulse = keyframes({
  "0%": { opacity: 0.35, transform: "scale(0.85)" },
  "50%": { opacity: 1, transform: "scale(1.1)" },
  "100%": { opacity: 0.35, transform: "scale(0.85)" },
});

const animationRow = css({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "18px",
  padding: "16px",
  borderRadius: "var(--radius)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
});

const spinner = css({
  width: "34px",
  height: "34px",
  borderRadius: "999px",
  border: "3px solid var(--border-strong)",
  borderTopColor: "var(--accent)",
  animationName: spin,
  animationDuration: "var(--spin-duration)",
  animationTimingFunction: "linear",
  animationIterationCount: "infinite",
});

const pulseDot = css({
  width: "12px",
  height: "12px",
  borderRadius: "999px",
  backgroundColor: "var(--accent)",
  animationName: pulse,
  animationDuration: "var(--spin-duration)",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
});

const animationLegend = css({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  fontSize: "0.8rem",
  color: "var(--text-muted)",
});

const responsiveGrid = css({
  display: "grid",
  gap: "8px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 640px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
});

const responsiveCell = css({
  paddingInline: "10px",
  paddingBlock: "12px",
  borderRadius: "var(--radius-sm)",
  backgroundColor: "var(--accent-soft)",
  color: "var(--accent-strong)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.78rem",
  textAlign: "center",
});

const detailsStyles = css({
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--bg-subtle)",
  paddingInline: "14px",
  paddingBlock: "10px",
});

const summaryStyles = css({
  cursor: "pointer",
  fontSize: "0.9rem",
  fontWeight: 600,
  color: "var(--text)",
});

const detailsText = css({
  margin: "8px 0 0",
  color: "var(--text-muted)",
  fontSize: "0.85rem",
  lineHeight: 1.65,
});

const fullWidthCard = css({
  gridColumn: "1 / -1",
});

const ALERTS = [
  {
    tone: "info",
    icon: LuInfo,
    text: "Las reglas se compilan en build time y se deduplican por valor.",
  },
  { tone: "success", icon: LuCircleCheck, text: "Formulario enviado correctamente." },
  {
    tone: "warning",
    icon: LuTriangleAlert,
    text: "El modo sistema sigue la preferencia del sistema operativo.",
  },
  { tone: "danger", icon: LuCircleAlert, text: "No se pudo copiar al portapapeles." },
] as const;

export function FeedbackShowcase() {
  return (
    <section aria-labelledby="feedback-heading">
      <SectionHeading
        id="feedback-heading"
        eyebrow="Feedback y movimiento"
        title="Alertas, tooltip, keyframes y responsive"
        description="Patrones cotidianos resueltos con CSS compilado: variantes con cssMap, selectores :hover y :focus-within, animaciones con keyframes y media queries."
      />
      <div css={gridStyles}>
        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Alertas y badges</h3>
            {ALERTS.map((alert) => {
              const Icon = alert.icon;
              return (
                <div key={alert.tone} css={[alertBase, alertVariants[alert.tone]]}>
                  <Icon aria-hidden="true" css={alertIcon} />
                  <span>{alert.text}</span>
                </div>
              );
            })}
            <div css={badgeRow}>
              <Badge tone="accent">CSS atómico</Badge>
              <Badge tone="neutral">SSR</Badge>
              <Badge tone="success">Accesible</Badge>
              <Badge tone="warning">Legacy</Badge>
              <Badge tone="danger">Error</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Tooltip accesible</h3>
            <div css={tooltipWrap} data-testid="tooltip-demo">
              <button type="button" css={tooltipTrigger} aria-describedby="tooltip-atomic">
                ¿Qué es una clase atómica?
              </button>
              <span role="tooltip" id="tooltip-atomic" css={tooltipBubble}>
                Una clase por propiedad y valor, por ejemplo <code>_syaz13q2</code>, que se combina
                con otras para formar estilos completos.
              </span>
            </div>
            <p css={hintText}>
              El tooltip aparece al pasar el ratón o al enfocar el botón con el teclado, usando los
              selectores <code>:hover</code> y <code>:focus-within</code>.
            </p>
          </div>
        </Card>

        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Animaciones con keyframes</h3>
            <div css={animationRow}>
              <span css={spinner} data-testid="spinner-demo" role="presentation" />
              <span css={pulseDot} aria-hidden="true" />
              <div css={animationLegend}>
                <span>spinner · keyframes spin</span>
                <span>pulso · keyframes pulse</span>
              </div>
            </div>
            <p css={hintText}>
              La duración usa <code>--spin-duration</code>: si desactivas el movimiento en el
              laboratorio o tu sistema pide reducir movimiento, la animación se detiene.
            </p>
          </div>
        </Card>

        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Media queries</h3>
            <div css={responsiveGrid} data-testid="responsive-grid">
              <span css={responsiveCell}>1 columna</span>
              <span css={responsiveCell}>2 columnas</span>
              <span css={responsiveCell}>3 columnas</span>
            </div>
            <p css={hintText}>
              La rejilla pasa de una a tres columnas a partir de 640px. Las media queries se
              compilan dentro de las clases atómicas.
            </p>
          </div>
        </Card>
      </div>

      <div css={[fullWidthCard, { marginTop: "16px" }]}>
        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Detalles plegables</h3>
            <details css={detailsStyles}>
              <summary css={summaryStyles}>
                ¿Se puede usar Compiled directamente en Server Components?
              </summary>
              <p css={detailsText}>
                No: el runtime de @compiled/react usa createContext y no está disponible en el
                entorno React Server Components. Los componentes con estilos compilados se marcan
                con &quot;use client&quot;.
              </p>
            </details>
            <details css={detailsStyles}>
              <summary css={summaryStyles}>¿Cómo se cambia el tema sin recompilar?</summary>
              <p css={detailsText}>
                Con CSS variables: los componentes apuntan a var(--accent), var(--radius) y
                var(--pad-card), y el laboratorio solo actualiza esos tokens en el documento.
              </p>
            </details>
          </div>
        </Card>
      </div>
    </section>
  );
}
