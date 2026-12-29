"use client";

import { css, cssMap } from "@compiled/react";
import { LuMonitor, LuMoon, LuRotateCcw, LuSun } from "react-icons/lu";
import { useLabSettings } from "@/components/lab/lab-provider";
import { Badge } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import {
  ACCENT_OPTIONS,
  ACCENT_TOKENS,
  DENSITY_OPTIONS,
  MODE_OPTIONS,
  RADIUS_OPTIONS,
  type ModeName,
} from "@/lib/lab-settings";

const panelStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  boxShadow: "var(--shadow-sm)",
  alignSelf: "start",
  "@media (min-width: 960px)": {
    position: "sticky",
    top: "92px",
  },
});

const panelTitle = css({
  margin: 0,
  fontSize: "1.1rem",
  letterSpacing: "-0.02em",
});

const controlGroup = css({
  border: 0,
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  minWidth: 0,
});

const legendStyles = css({
  padding: 0,
  fontSize: "0.85rem",
  fontWeight: 600,
  color: "var(--text)",
});

const optionsGrid = css({
  display: "grid",
  gap: "6px",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
});

const optionsGridThree = css({
  display: "grid",
  gap: "6px",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
});

const optionBase = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  paddingInline: "8px",
  paddingBlock: "8px",
  borderRadius: "calc(var(--radius-sm) + 2px)",
  borderWidth: "1px",
  borderStyle: "solid",
  fontSize: "0.84rem",
  fontWeight: 600,
  lineHeight: 1.2,
  cursor: "pointer",
  transitionProperty: "background-color, border-color, color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const optionVariants = cssMap({
  idle: {
    borderColor: "var(--border-strong)",
    backgroundColor: "var(--surface)",
    color: "var(--text-muted)",
    "&:hover": {
      color: "var(--text)",
      backgroundColor: "var(--bg-subtle)",
    },
  },
  active: {
    borderColor: "var(--accent)",
    backgroundColor: "var(--accent-soft)",
    color: "var(--accent-strong)",
  },
});

const accentSwatch = css({
  width: "10px",
  height: "10px",
  borderRadius: "999px",
  flexShrink: 0,
  border: "1px solid rgba(0, 0, 0, 0.15)",
});

const motionRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  paddingInline: "10px",
  paddingBlock: "8px",
  borderRadius: "calc(var(--radius-sm) + 2px)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
});

const motionLabel = css({
  fontSize: "0.85rem",
  fontWeight: 600,
});

const trackBase = css({
  display: "inline-flex",
  alignItems: "center",
  width: "42px",
  height: "24px",
  padding: "3px",
  borderRadius: "999px",
  borderWidth: "1px",
  borderStyle: "solid",
  cursor: "pointer",
  flexShrink: 0,
  transitionProperty: "background-color, border-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const trackVariants = cssMap({
  off: {
    backgroundColor: "var(--bg)",
    borderColor: "var(--border-strong)",
  },
  on: {
    backgroundColor: "var(--accent)",
    borderColor: "var(--accent)",
  },
});

const knobBase = css({
  width: "16px",
  height: "16px",
  borderRadius: "999px",
  backgroundColor: "var(--surface)",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.25)",
  transition: "transform var(--duration) var(--ease)",
});

const knobVariants = cssMap({
  off: { transform: "translateX(0)" },
  on: { transform: "translateX(18px)" },
});

const footerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "10px",
  paddingTop: "4px",
});

const modeIcons: Record<ModeName, typeof LuSun> = {
  light: LuSun,
  dark: LuMoon,
  system: LuMonitor,
};

export function PlaygroundControls() {
  const { settings, ready, updateSettings, resetSettings } = useLabSettings();

  return (
    <aside aria-labelledby="controles-heading" css={panelStyles}>
      <h2 id="controles-heading" css={panelTitle}>
        Controles
      </h2>

      <fieldset css={controlGroup}>
        <legend css={legendStyles}>Modo de color</legend>
        <div css={optionsGridThree}>
          {MODE_OPTIONS.map((option) => {
            const Icon = modeIcons[option.value];
            const isActive = settings.mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                css={[optionBase, optionVariants[isActive ? "active" : "idle"]]}
                onClick={() => updateSettings({ mode: option.value })}
              >
                <Icon aria-hidden="true" />
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset css={controlGroup}>
        <legend css={legendStyles}>Paleta de acento</legend>
        <div css={optionsGrid}>
          {ACCENT_OPTIONS.map((option) => {
            const isActive = settings.accent === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                css={[optionBase, optionVariants[isActive ? "active" : "idle"]]}
                onClick={() => updateSettings({ accent: option.value })}
              >
                <span
                  aria-hidden="true"
                  css={accentSwatch}
                  style={{ backgroundColor: ACCENT_TOKENS[option.value].light.accent }}
                />
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset css={controlGroup}>
        <legend css={legendStyles}>Radio</legend>
        <div css={optionsGridThree}>
          {RADIUS_OPTIONS.map((option) => {
            const isActive = settings.radius === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                css={[optionBase, optionVariants[isActive ? "active" : "idle"]]}
                onClick={() => updateSettings({ radius: option.value })}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset css={controlGroup}>
        <legend css={legendStyles}>Densidad</legend>
        <div css={optionsGrid}>
          {DENSITY_OPTIONS.map((option) => {
            const isActive = settings.density === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                css={[optionBase, optionVariants[isActive ? "active" : "idle"]]}
                onClick={() => updateSettings({ density: option.value })}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset css={controlGroup}>
        <legend css={legendStyles}>Movimiento</legend>
        <div css={motionRow}>
          <span id="lab-motion-label" css={motionLabel}>
            Animaciones
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={settings.motion}
            aria-labelledby="lab-motion-label"
            css={[trackBase, trackVariants[settings.motion ? "on" : "off"]]}
            onClick={() => updateSettings({ motion: !settings.motion })}
          >
            <span css={[knobBase, knobVariants[settings.motion ? "on" : "off"]]} />
          </button>
        </div>
      </fieldset>

      <div css={footerRow}>
        <Button variant="secondary" size="sm" onClick={resetSettings}>
          <LuRotateCcw aria-hidden="true" />
          Restablecer
        </Button>
        <Badge tone={ready ? "success" : "neutral"}>
          {ready ? "Preferencias cargadas" : "Cargando…"}
        </Badge>
      </div>
    </aside>
  );
}
