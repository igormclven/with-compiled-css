"use client";

import { css } from "@compiled/react";
import NextLink from "next/link";
import { LuArrowRight, LuBookOpen, LuLayoutGrid, LuSlidersHorizontal } from "react-icons/lu";
import { SectionHeading } from "@/components/ui/primitives";

const gridStyles = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 820px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
});

const linkCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  color: "var(--text)",
  textDecoration: "none",
  boxShadow: "var(--shadow-sm)",
  transitionProperty: "border-color, box-shadow, transform",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
  "&:hover": {
    borderColor: "var(--accent)",
    boxShadow: "var(--shadow-lg)",
    transform: "translateY(-2px)",
  },
});

const iconWrap = css({
  width: "40px",
  height: "40px",
  display: "grid",
  placeItems: "center",
  borderRadius: "calc(var(--radius) - 2px)",
  backgroundColor: "var(--accent-soft)",
  color: "var(--accent-strong)",
  fontSize: "1.15rem",
});

const cardTitle = css({
  margin: 0,
  fontSize: "1.1rem",
  letterSpacing: "-0.02em",
});

const cardText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.9rem",
  lineHeight: 1.65,
  flexGrow: 1,
});

const cardCta = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  color: "var(--accent-strong)",
  fontWeight: 600,
  fontSize: "0.875rem",
});

const CARDS = [
  {
    href: "/componentes",
    icon: LuLayoutGrid,
    title: "Componentes",
    text: "Botones, formularios, tabs, dialog, tooltips y animaciones construidos desde cero con Compiled y accesibles por teclado.",
    cta: "Ver galería",
  },
  {
    href: "/laboratorio",
    icon: LuSlidersHorizontal,
    title: "Laboratorio",
    text: "Cambia modo, acento, radio, densidad y movimiento; inspecciona los tokens CSS y copia el snippet compilado.",
    cta: "Experimentar",
  },
  {
    href: "/como-funciona",
    icon: LuBookOpen,
    title: "Cómo funciona",
    text: "El pipeline de compilación, la salida atómica, la migración desde APIs legacy y las limitaciones en Next.js 16.",
    cta: "Leer la guía",
  },
] as const;

export function ExploreCards() {
  return (
    <section aria-labelledby="explorar-heading" css={{ paddingBottom: "56px" }}>
      <SectionHeading
        id="explorar-heading"
        eyebrow="Explora"
        title="Un ejemplo, tres recorridos"
        description="Todo el sitio está estilado con Compiled: los estilos se resuelven en build time y el navegador solo recibe clases atómicas y CSS variables."
      />
      <div css={gridStyles}>
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <NextLink key={card.href} href={card.href} css={linkCard}>
              <span css={iconWrap} aria-hidden="true">
                <Icon />
              </span>
              <h3 css={cardTitle}>{card.title}</h3>
              <p css={cardText}>{card.text}</p>
              <span css={cardCta}>
                {card.cta}
                <LuArrowRight aria-hidden="true" />
              </span>
            </NextLink>
          );
        })}
      </div>
    </section>
  );
}
