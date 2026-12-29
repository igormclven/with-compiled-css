"use client";

import { css, cssMap } from "@compiled/react";
import { useState } from "react";
import { LuPlus, LuSparkles } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Card, SectionHeading } from "@/components/ui/primitives";

const gridStyles = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 880px)": {
    gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.85fr)",
  },
});

const cardContent = css({
  display: "flex",
  flexDirection: "column",
  gap: "14px",
});

const subheading = css({
  margin: 0,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
});

const buttonRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "10px",
});

const hintText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.875rem",
  lineHeight: 1.6,
});

const counterText = css({
  display: "block",
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.875rem",
});

const compBoxBase = css({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  padding: "16px",
  borderRadius: "var(--radius)",
  borderWidth: "1px",
  borderStyle: "solid",
});

const compBoxVariants = cssMap({
  idle: {
    borderColor: "var(--border)",
    backgroundColor: "var(--bg-subtle)",
    boxShadow: "none",
  },
  highlighted: {
    borderColor: "var(--accent)",
    backgroundColor: "var(--accent-soft)",
    boxShadow: "0 0 0 3px var(--accent-ring)",
  },
});

const compTitle = css({
  margin: 0,
  fontWeight: 700,
  fontSize: "0.95rem",
});

const compText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.85rem",
});

export function ButtonShowcase() {
  const [count, setCount] = useState(0);
  const [highlighted, setHighlighted] = useState(false);

  return (
    <section aria-labelledby="botones-heading">
      <SectionHeading
        id="botones-heading"
        eyebrow="cssMap + css prop"
        title="Botones y variantes"
        description="Las variantes se definen con cssMap y se combinan con estilos base mediante el css prop. Las reglas quedan compiladas como clases atómicas y las transiciones responden a las variables de movimiento."
      />
      <div css={gridStyles}>
        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Variantes, tamaños y estados</h3>
            <div css={buttonRow}>
              <Button onClick={() => setCount((value) => value + 1)}>
                <LuSparkles aria-hidden="true" />
                Acción principal
              </Button>
              <Button variant="secondary">Secundario</Button>
              <Button variant="ghost">Fantasma</Button>
              <Button variant="danger">Peligro</Button>
              <Button disabled>Deshabilitado</Button>
              <Button size="sm" variant="secondary">
                Pequeño
              </Button>
              <Button aria-label="Añadir elemento" variant="secondary">
                <LuPlus aria-hidden="true" />
              </Button>
            </div>
            <output aria-live="polite" css={counterText} data-testid="button-counter">
              {count === 0
                ? "Todavía no has pulsado el botón."
                : `Pulsado ${count} ${count === 1 ? "vez" : "veces"}.`}
            </output>
            <p css={hintText}>
              El contador usa estado de React en un Client Component; los estilos del botón no
              cambian en runtime: ya están compilados.
            </p>
          </div>
        </Card>

        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Composición condicional</h3>
            <div
              css={[compBoxBase, compBoxVariants[highlighted ? "highlighted" : "idle"]]}
              data-highlighted={highlighted}
              data-testid="composition-demo"
            >
              <p css={compTitle}>Panel compuesto</p>
              <p css={compText}>
                Un estilo base de layout más una variante de color y sombra desde cssMap.
              </p>
            </div>
            <div css={buttonRow}>
              <Button
                variant={highlighted ? "primary" : "secondary"}
                size="sm"
                aria-pressed={highlighted}
                onClick={() => setHighlighted((value) => !value)}
              >
                {highlighted ? "Quitar resaltado" : "Resaltar panel"}
              </Button>
            </div>
            <p css={hintText}>
              <code>css=&#123;[base, variantes[estado]]&#125;</code> compone clases sin generar
              estilos en runtime.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
