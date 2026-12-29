import { describe, expect, it } from "vitest";
import {
  ACCENT_OPTIONS,
  ACCENT_TOKENS,
  DEFAULT_LAB_SETTINGS,
  LAB_STORAGE_KEY,
  RADIUS_TOKENS,
  buildThemeInitScript,
  clearStoredSettings,
  findOptionLabel,
  getLabSnippet,
  getTokenRows,
  loadStoredSettings,
  mergeLabSettings,
  parseLabSettings,
  resolveMode,
  saveStoredSettings,
  type LabSettings,
} from "@/lib/lab-settings";

describe("lab settings", () => {
  it("exposes defaults and options", () => {
    expect(DEFAULT_LAB_SETTINGS).toEqual({
      mode: "system",
      accent: "blue",
      radius: "md",
      density: "comfortable",
      motion: true,
    });
    expect(ACCENT_OPTIONS.map((option) => option.value)).toEqual(["blue", "purple", "red", "teal"]);
    expect(ACCENT_TOKENS.blue.light.accent).toBe("#2563eb");
    expect(RADIUS_TOKENS.xl).toBe("18px");
  });

  it("parses valid settings and rejects invalid shapes", () => {
    const valid: LabSettings = {
      mode: "dark",
      accent: "teal",
      radius: "xl",
      density: "compact",
      motion: false,
    };
    expect(parseLabSettings(valid)).toEqual(valid);
    expect(parseLabSettings(null)).toBeNull();
    expect(parseLabSettings("nope")).toBeNull();
    expect(parseLabSettings({ ...valid, extra: true })).toBeNull();
    expect(parseLabSettings({ ...valid, accent: "pink" })).toBeNull();
    expect(parseLabSettings({ ...valid, motion: "yes" })).toBeNull();
    expect(parseLabSettings({ ...valid, mode: undefined })).toBeNull();
  });

  it("merges partial patches and ignores invalid values", () => {
    const next = mergeLabSettings(DEFAULT_LAB_SETTINGS, { accent: "red", motion: false });
    expect(next).toEqual({
      ...DEFAULT_LAB_SETTINGS,
      accent: "red",
      motion: false,
    });
    expect(mergeLabSettings(next, { accent: "nope", radius: "sm" })).toEqual({
      ...next,
      radius: "sm",
    });
    expect(mergeLabSettings(next, "not-an-object")).toBe(next);
    expect(mergeLabSettings(next, null)).toBe(next);
  });

  it("resolves system mode using the media query preference", () => {
    expect(resolveMode("light", true)).toBe("light");
    expect(resolveMode("dark", false)).toBe("dark");
    expect(resolveMode("system", true)).toBe("dark");
    expect(resolveMode("system", false)).toBe("light");
  });

  it("loads, saves and clears settings with error-safe storage helpers", () => {
    const storage = new Map<string, string>();
    const fakeStorage = {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
    };

    expect(loadStoredSettings(null)).toBeNull();
    expect(loadStoredSettings(fakeStorage)).toBeNull();

    const settings: LabSettings = {
      mode: "light",
      accent: "purple",
      radius: "sm",
      density: "compact",
      motion: true,
    };
    expect(saveStoredSettings(fakeStorage, settings)).toBe(true);
    expect(storage.get(LAB_STORAGE_KEY)).toBe(JSON.stringify(settings));
    expect(loadStoredSettings(fakeStorage)).toEqual(settings);

    storage.set(LAB_STORAGE_KEY, "{broken");
    expect(loadStoredSettings(fakeStorage)).toBeNull();

    expect(clearStoredSettings(fakeStorage)).toBe(true);
    expect(storage.has(LAB_STORAGE_KEY)).toBe(false);

    const brokenStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("full");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    };
    expect(loadStoredSettings(brokenStorage)).toBeNull();
    expect(saveStoredSettings(brokenStorage, settings)).toBe(false);
    expect(clearStoredSettings(brokenStorage)).toBe(false);
    expect(saveStoredSettings(null, settings)).toBe(false);
    expect(clearStoredSettings(null)).toBe(false);
  });

  it("resolves labels, snippets and token rows", () => {
    expect(findOptionLabel(ACCENT_OPTIONS, "teal")).toBe("Turquesa");
    const settings: LabSettings = {
      mode: "dark",
      accent: "red",
      radius: "xl",
      density: "compact",
      motion: false,
    };
    const snippet = getLabSnippet(settings);
    expect(snippet).toContain("modo: oscuro");
    expect(snippet).toContain("acento: rojo");
    expect(snippet).toContain("radio: grande");
    expect(snippet).toContain("densidad: compacta");
    expect(snippet).toContain("movimiento: desactivado");
    expect(snippet).toContain('import { css } from "@compiled/react";');
    expect(snippet).toContain('data-accent="red"');
    expect(snippet).toContain('data-motion="off"');
    expect(snippet).toContain("#f87171");

    const rows = getTokenRows(settings, "dark");
    expect(rows).toContainEqual({ name: "--accent", value: "#f87171" });
    expect(rows).toContainEqual({ name: "--radius", value: "18px" });
    expect(rows).toContainEqual({ name: "--duration", value: "0ms" });
    expect(rows).toContainEqual({ name: "data-theme", value: "dark" });
  });

  it("builds a bootstrap script with the stored key and defaults", () => {
    const script = buildThemeInitScript();
    expect(script).toContain(LAB_STORAGE_KEY);
    expect(script).toContain('"accent":"blue"');
    expect(script).toContain("localStorage");
    expect(script).toContain("prefers-color-scheme: dark");
    expect(script).toContain("dataset.theme");
  });
});
