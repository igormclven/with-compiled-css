export const LAB_STORAGE_KEY = "with-compiled-css:lab-settings";

export const MODE_OPTIONS = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Sistema" },
] as const;

export const ACCENT_OPTIONS = [
  { value: "blue", label: "Azul" },
  { value: "purple", label: "Púrpura" },
  { value: "red", label: "Rojo" },
  { value: "teal", label: "Turquesa" },
] as const;

export const RADIUS_OPTIONS = [
  { value: "sm", label: "Pequeño" },
  { value: "md", label: "Mediano" },
  { value: "xl", label: "Grande" },
] as const;

export const DENSITY_OPTIONS = [
  { value: "compact", label: "Compacta" },
  { value: "comfortable", label: "Cómoda" },
] as const;

export type ModeName = (typeof MODE_OPTIONS)[number]["value"];
export type AccentName = (typeof ACCENT_OPTIONS)[number]["value"];
export type RadiusName = (typeof RADIUS_OPTIONS)[number]["value"];
export type DensityName = (typeof DENSITY_OPTIONS)[number]["value"];
export type ResolvedMode = "light" | "dark";

export interface LabSettings {
  mode: ModeName;
  accent: AccentName;
  radius: RadiusName;
  density: DensityName;
  motion: boolean;
}

export const DEFAULT_LAB_SETTINGS: LabSettings = {
  mode: "system",
  accent: "blue",
  radius: "md",
  density: "comfortable",
  motion: true,
};

export const ACCENT_TOKENS: Record<
  AccentName,
  {
    light: { accent: string; strong: string; soft: string };
    dark: { accent: string; strong: string; soft: string };
  }
> = {
  blue: {
    light: { accent: "#2563eb", strong: "#1d4ed8", soft: "#dbeafe" },
    dark: { accent: "#60a5fa", strong: "#93c5fd", soft: "#1e3a5f" },
  },
  purple: {
    light: { accent: "#7c3aed", strong: "#6d28d9", soft: "#ede9fe" },
    dark: { accent: "#a78bfa", strong: "#c4b5fd", soft: "#3b1d6e" },
  },
  red: {
    light: { accent: "#dc2626", strong: "#b91c1c", soft: "#fee2e2" },
    dark: { accent: "#f87171", strong: "#fca5a5", soft: "#5b1616" },
  },
  teal: {
    light: { accent: "#0f766e", strong: "#115e59", soft: "#ccfbf1" },
    dark: { accent: "#2dd4bf", strong: "#5eead4", soft: "#134e4a" },
  },
};

export const RADIUS_TOKENS: Record<RadiusName, string> = {
  sm: "4px",
  md: "10px",
  xl: "18px",
};

export const DENSITY_TOKENS: Record<
  DensityName,
  { cardPadding: string; stackGap: string; controlHeight: string }
> = {
  compact: { cardPadding: "12px", stackGap: "10px", controlHeight: "34px" },
  comfortable: { cardPadding: "20px", stackGap: "16px", controlHeight: "40px" },
};

const modeValues = new Set<string>(MODE_OPTIONS.map((option) => option.value));
const accentValues = new Set<string>(ACCENT_OPTIONS.map((option) => option.value));
const radiusValues = new Set<string>(RADIUS_OPTIONS.map((option) => option.value));
const densityValues = new Set<string>(DENSITY_OPTIONS.map((option) => option.value));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isMode(value: unknown): value is ModeName {
  return typeof value === "string" && modeValues.has(value);
}

function isAccent(value: unknown): value is AccentName {
  return typeof value === "string" && accentValues.has(value);
}

function isRadius(value: unknown): value is RadiusName {
  return typeof value === "string" && radiusValues.has(value);
}

function isDensity(value: unknown): value is DensityName {
  return typeof value === "string" && densityValues.has(value);
}

export function parseLabSettings(value: unknown): LabSettings | null {
  if (!isRecord(value)) return null;

  const keys = Object.keys(value);
  if (keys.length !== 5) return null;

  if (
    !isMode(value.mode) ||
    !isAccent(value.accent) ||
    !isRadius(value.radius) ||
    !isDensity(value.density) ||
    typeof value.motion !== "boolean"
  ) {
    return null;
  }

  return {
    mode: value.mode,
    accent: value.accent,
    radius: value.radius,
    density: value.density,
    motion: value.motion,
  };
}

export function mergeLabSettings(current: LabSettings, patch: unknown): LabSettings {
  if (!isRecord(patch)) return current;

  return {
    mode: isMode(patch.mode) ? patch.mode : current.mode,
    accent: isAccent(patch.accent) ? patch.accent : current.accent,
    radius: isRadius(patch.radius) ? patch.radius : current.radius,
    density: isDensity(patch.density) ? patch.density : current.density,
    motion: typeof patch.motion === "boolean" ? patch.motion : current.motion,
  };
}

export function resolveMode(mode: ModeName, prefersDark: boolean): ResolvedMode {
  if (mode === "system") {
    return prefersDark ? "dark" : "light";
  }
  return mode;
}

export function loadStoredSettings(storage: Pick<Storage, "getItem"> | null): LabSettings | null {
  if (storage === null) return null;

  try {
    const raw = storage.getItem(LAB_STORAGE_KEY);
    if (raw === null) return null;
    return parseLabSettings(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveStoredSettings(
  storage: Pick<Storage, "setItem"> | null,
  settings: LabSettings,
): boolean {
  if (storage === null) return false;

  try {
    storage.setItem(LAB_STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export function clearStoredSettings(storage: Pick<Storage, "removeItem"> | null): boolean {
  if (storage === null) return false;

  try {
    storage.removeItem(LAB_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function findOptionLabel<T extends string>(
  options: readonly { value: T; label: string }[],
  value: T,
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function getLabSnippet(settings: LabSettings): string {
  const modeLabel = findOptionLabel(MODE_OPTIONS, settings.mode).toLowerCase();
  const accentLabel = findOptionLabel(ACCENT_OPTIONS, settings.accent).toLowerCase();
  const radiusLabel = findOptionLabel(RADIUS_OPTIONS, settings.radius).toLowerCase();
  const densityLabel = findOptionLabel(DENSITY_OPTIONS, settings.density).toLowerCase();
  const motionLabel = settings.motion ? "activado" : "desactivado";
  const accent = ACCENT_TOKENS[settings.accent];
  const tokens = DENSITY_TOKENS[settings.density];

  return `// with-compiled-css · laboratorio
// modo: ${modeLabel} · acento: ${accentLabel} · radio: ${radiusLabel} · densidad: ${densityLabel} · movimiento: ${motionLabel}
// acento (${settings.accent}): ${accent.light.accent} en claro / ${accent.dark.accent} en oscuro
// radio: ${RADIUS_TOKENS[settings.radius]} · padding de tarjeta: ${tokens.cardPadding}

import { css } from "@compiled/react";

const preview = css({
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  transition: "background-color var(--duration) var(--ease)",
});

export function Preview() {
  return (
    <section
      css={preview}
      data-mode="${settings.mode}"
      data-accent="${settings.accent}"
      data-radius="${settings.radius}"
      data-density="${settings.density}"
      data-motion="${settings.motion ? "on" : "off"}"
    >
      <h2>Compiled CSS Lab</h2>
      <p>Estilos compilados en build time y tokens en CSS variables.</p>
    </section>
  );
}`;
}

export interface TokenRow {
  name: string;
  value: string;
}

export function getTokenRows(settings: LabSettings, resolvedMode: ResolvedMode): TokenRow[] {
  const accent = ACCENT_TOKENS[settings.accent][resolvedMode];
  const density = DENSITY_TOKENS[settings.density];

  return [
    { name: "--accent", value: accent.accent },
    { name: "--accent-strong", value: accent.strong },
    { name: "--accent-soft", value: accent.soft },
    { name: "--radius", value: RADIUS_TOKENS[settings.radius] },
    { name: "--pad-card", value: density.cardPadding },
    { name: "--control-height", value: density.controlHeight },
    { name: "--duration", value: settings.motion ? "180ms" : "0ms" },
    { name: "data-theme", value: resolvedMode },
  ];
}

export function buildThemeInitScript(): string {
  const config = JSON.stringify({
    key: LAB_STORAGE_KEY,
    defaults: DEFAULT_LAB_SETTINGS,
    modes: MODE_OPTIONS.map((option) => option.value),
    accents: ACCENT_OPTIONS.map((option) => option.value),
    radii: RADIUS_OPTIONS.map((option) => option.value),
    densities: DENSITY_OPTIONS.map((option) => option.value),
  });

  return `(function(){try{var o=${config};var s={mode:o.defaults.mode,accent:o.defaults.accent,radius:o.defaults.radius,density:o.defaults.density,motion:o.defaults.motion};try{var raw=window.localStorage.getItem(o.key);if(raw){var p=JSON.parse(raw);if(p&&typeof p==="object"){if(o.modes.indexOf(p.mode)!==-1)s.mode=p.mode;if(o.accents.indexOf(p.accent)!==-1)s.accent=p.accent;if(o.radii.indexOf(p.radius)!==-1)s.radius=p.radius;if(o.densities.indexOf(p.density)!==-1)s.density=p.density;if(typeof p.motion==="boolean")s.motion=p.motion;}}}catch(e){}var r=document.documentElement;var dark=s.mode==="dark"||(s.mode==="system"&&typeof window.matchMedia==="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches);r.dataset.mode=s.mode;r.dataset.theme=dark?"dark":"light";r.dataset.accent=s.accent;r.dataset.radius=s.radius;r.dataset.density=s.density;r.dataset.motion=s.motion?"on":"off";}catch(e){}})();`;
}
