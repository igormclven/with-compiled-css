"use client";

import { css, cssMap } from "@compiled/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  LuBookOpen,
  LuGithub,
  LuHouse,
  LuLayoutGrid,
  LuMonitor,
  LuMoon,
  LuSlidersHorizontal,
  LuSun,
} from "react-icons/lu";
import { useLabSettings } from "@/components/lab/lab-provider";
import { MODE_OPTIONS, findOptionLabel, type ModeName } from "@/lib/lab-settings";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: LuHouse },
  { href: "/componentes", label: "Componentes", icon: LuLayoutGrid },
  { href: "/laboratorio", label: "Laboratorio", icon: LuSlidersHorizontal },
  { href: "/como-funciona", label: "Cómo funciona", icon: LuBookOpen },
] as const;

const MODE_CYCLE: ModeName[] = ["light", "dark", "system"];

const headerStyles = css({
  position: "sticky",
  top: 0,
  zIndex: 30,
  borderBottom: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  transitionProperty: "background-color, border-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const headerInner = css({
  maxWidth: "1120px",
  marginInline: "auto",
  paddingInline: "16px",
  paddingBlock: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "10px 12px",
  "@media (min-width: 768px)": {
    paddingInline: "24px",
  },
});

const brandStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  color: "var(--text)",
  textDecoration: "none",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  flexShrink: 0,
  borderRadius: "var(--radius-sm)",
});

const brandMark = css({
  width: "34px",
  height: "34px",
  borderRadius: "10px",
  display: "grid",
  placeItems: "center",
  backgroundImage: "linear-gradient(135deg, #2563eb 0%, #7c3aed 55%, #dc2626 100%)",
  color: "#ffffff",
  fontFamily: "var(--font-mono)",
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "-0.04em",
});

const brandName = css({
  fontSize: "1rem",
  lineHeight: 1.2,
});

const navStyles = css({
  order: 3,
  flexBasis: "100%",
  display: "flex",
  alignItems: "center",
  gap: "4px",
  flexWrap: "wrap",
  "@media (min-width: 900px)": {
    order: 2,
    flexBasis: "auto",
    justifyContent: "center",
  },
});

const navLinkBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  paddingInline: "10px",
  paddingBlock: "7px",
  borderRadius: "calc(var(--radius-sm) + 2px)",
  fontSize: "0.875rem",
  fontWeight: 500,
  textDecoration: "none",
  transitionProperty: "color, background-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const navLinkVariants = cssMap({
  idle: {
    color: "var(--text-muted)",
    backgroundColor: "transparent",
    "&:hover": {
      color: "var(--text)",
      backgroundColor: "var(--bg-subtle)",
    },
  },
  active: {
    color: "var(--accent-strong)",
    backgroundColor: "var(--accent-soft)",
  },
});

const actionsStyles = css({
  order: 2,
  display: "flex",
  alignItems: "center",
  gap: "4px",
  "@media (min-width: 900px)": {
    order: 3,
  },
});

const iconButton = css({
  display: "inline-grid",
  placeItems: "center",
  width: "36px",
  height: "36px",
  borderRadius: "10px",
  border: "1px solid transparent",
  backgroundColor: "transparent",
  color: "var(--text-muted)",
  fontSize: "1.05rem",
  transitionProperty: "color, background-color, border-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
  "&:hover": {
    color: "var(--text)",
    backgroundColor: "var(--bg-subtle)",
  },
});

export function SiteHeader() {
  const pathname = usePathname();
  const { settings, updateSettings } = useLabSettings();

  const currentLabel = findOptionLabel(MODE_OPTIONS, settings.mode);
  const nextMode = MODE_CYCLE[(MODE_CYCLE.indexOf(settings.mode) + 1) % MODE_CYCLE.length];
  const ModeIcon =
    settings.mode === "light" ? LuSun : settings.mode === "dark" ? LuMoon : LuMonitor;

  return (
    <header css={headerStyles}>
      <div css={headerInner}>
        <NextLink href="/" css={brandStyles} aria-label="Compiled CSS Lab, ir al inicio">
          <span css={brandMark} aria-hidden="true">
            {"{ }"}
          </span>
          <span css={brandName}>Compiled CSS Lab</span>
        </NextLink>

        <nav aria-label="Navegación principal" css={navStyles}>
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <NextLink
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                css={[navLinkBase, navLinkVariants[isActive ? "active" : "idle"]]}
              >
                <Icon aria-hidden="true" />
                {item.label}
              </NextLink>
            );
          })}
        </nav>

        <div css={actionsStyles}>
          <button
            type="button"
            css={iconButton}
            aria-label={`Cambiar modo de color (actual: ${currentLabel.toLowerCase()})`}
            title={`Modo de color: ${currentLabel}. Pulsa para cambiar.`}
            onClick={() => updateSettings({ mode: nextMode })}
          >
            <ModeIcon aria-hidden="true" />
          </button>
          <a
            href="https://github.com/igormclven/with-compiled-css"
            target="_blank"
            rel="noopener noreferrer"
            css={iconButton}
            aria-label="Repositorio en GitHub"
            title="Repositorio en GitHub"
          >
            <LuGithub aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
