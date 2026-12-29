"use client";

import { css, cssMap } from "@compiled/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Card, SectionHeading } from "@/components/ui/primitives";

const TABS = [
  {
    id: "codigo",
    label: "Código",
    content:
      "Cada panel se asocia a su disparador mediante aria-controls y aria-labelledby, y la pestaña activa es la única con tabIndex 0.",
  },
  {
    id: "tokens",
    label: "Tokens",
    content:
      "Los tokens viven en CSS variables: cambiar el acento, el radio o la densidad no requiere recompilar estilos.",
  },
  {
    id: "accesibilidad",
    label: "Accesibilidad",
    content:
      "Usa las flechas izquierda y derecha, Inicio y Fin para moverte entre pestañas sin ratón.",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

const cardContent = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

const tabList = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "4px",
  borderBottom: "1px solid var(--border)",
});

const tabBase = css({
  paddingInline: "12px",
  paddingBlock: "10px",
  marginBottom: "-1px",
  backgroundColor: "transparent",
  border: "none",
  borderBottomWidth: "2px",
  borderBottomStyle: "solid",
  fontSize: "0.9rem",
  fontWeight: 600,
  cursor: "pointer",
  transitionProperty: "color, border-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const tabVariants = cssMap({
  idle: {
    color: "var(--text-muted)",
    borderBottomColor: "transparent",
    "&:hover": {
      color: "var(--text)",
    },
  },
  active: {
    color: "var(--accent-strong)",
    borderBottomColor: "var(--accent)",
  },
});

const panelStyles = css({
  paddingTop: "12px",
  color: "var(--text-muted)",
  fontSize: "0.9375rem",
  lineHeight: 1.7,
});

const hintText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.85rem",
  lineHeight: 1.6,
});

export function TabsShowcase() {
  const [activeId, setActiveId] = useState<TabId>("codigo");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = TABS.findIndex((tab) => tab.id === activeId);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setActiveId(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  }

  return (
    <section aria-labelledby="tabs-heading">
      <SectionHeading
        id="tabs-heading"
        eyebrow="Patrón WAI-ARIA"
        title="Tabs accesibles"
        description="Un componente construido desde cero con Compiled: roles, estados ARIA y navegación completa con teclado, sin dependencias externas."
      />
      <Card>
        <div css={cardContent}>
          <div
            role="tablist"
            aria-label="Detalles de los tabs"
            tabIndex={-1}
            css={tabList}
            onKeyDown={handleKeyDown}
          >
            {TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  css={[tabBase, tabVariants[isActive ? "active" : "idle"]]}
                  onClick={() => setActiveId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {TABS.map((tab) => (
            <div
              key={tab.id}
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              hidden={tab.id !== activeId}
              tabIndex={0}
              css={panelStyles}
            >
              {tab.content}
            </div>
          ))}

          <p css={hintText}>
            Prueba a pulsar las pestañas con las flechas del teclado o con Inicio/Fin.
          </p>
        </div>
      </Card>
    </section>
  );
}
