import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLabSettings } from "@/components/lab/lab-provider";
import { DEFAULT_LAB_SETTINGS, LAB_STORAGE_KEY } from "@/lib/lab-settings";
import { TestProviders } from "./test-utils";

function Probe() {
  const { settings, resolvedMode, ready, updateSettings, resetSettings } = useLabSettings();
  return (
    <div>
      <output data-testid="state">
        {settings.mode}|{settings.accent}|{settings.radius}|{settings.density}|
        {String(settings.motion)}|{resolvedMode}|{String(ready)}
      </output>
      <button type="button" onClick={() => updateSettings({ accent: "teal", motion: false })}>
        Cambiar
      </button>
      <button type="button" onClick={resetSettings}>
        Reset
      </button>
    </div>
  );
}

function renderProbe() {
  return render(
    <TestProviders>
      <Probe />
    </TestProviders>,
  );
}

describe("LabProvider", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it("throws when used outside the provider", () => {
    expect(() => renderHook(() => useLabSettings())).toThrow(/LabProvider/);
  });

  it("applies defaults, marks ready and persists updates", async () => {
    renderProbe();
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent(
        "system|blue|md|comfortable|true|light|true",
      );
    });

    expect(document.documentElement.dataset.mode).toBe("system");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.dataset.accent).toBe("blue");
    expect(document.documentElement.dataset.radius).toBe("md");
    expect(document.documentElement.dataset.density).toBe("comfortable");
    expect(document.documentElement.dataset.motion).toBe("on");

    await act(async () => {
      screen.getByRole("button", { name: "Cambiar" }).click();
    });

    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent(
        "system|teal|md|comfortable|false|light|true",
      );
    });
    expect(document.documentElement.dataset.accent).toBe("teal");
    expect(document.documentElement.dataset.motion).toBe("off");
    await waitFor(() => {
      const stored = JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}") as Record<
        string,
        unknown
      >;
      expect(stored).toMatchObject({ accent: "teal", motion: false });
    });
  });

  it("restores stored settings on mount", async () => {
    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({
        mode: "dark",
        accent: "red",
        radius: "xl",
        density: "compact",
        motion: false,
      }),
    );

    renderProbe();

    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("dark|red|xl|compact|false|dark|true");
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.dataset.motion).toBe("off");
  });

  it("ignores malformed stored values", async () => {
    window.localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify({ mode: "dark" }));
    renderProbe();

    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent(
        `${DEFAULT_LAB_SETTINGS.mode}|blue|md|comfortable|true|light|true`,
      );
    });
  });

  it("resets to defaults and clears storage", async () => {
    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({
        mode: "dark",
        accent: "teal",
        radius: "sm",
        density: "compact",
        motion: false,
      }),
    );
    renderProbe();
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("dark|teal|sm|compact|false|dark|true");
    });

    await act(async () => {
      screen.getByRole("button", { name: "Reset" }).click();
    });

    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent(
        "system|blue|md|comfortable|true|light|true",
      );
    });
    await waitFor(() => {
      expect(window.localStorage.getItem(LAB_STORAGE_KEY)).toBeNull();
    });
  });

  it("keeps working when storage throws", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    renderProbe();
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent(
        "system|blue|md|comfortable|true|light|true",
      );
    });

    await act(async () => {
      screen.getByRole("button", { name: "Cambiar" }).click();
    });
    expect(screen.getByTestId("state")).toHaveTextContent(
      "system|teal|md|comfortable|false|light|true",
    );
  });

  it("reacts to prefers-color-scheme changes in system mode", async () => {
    let listener: ((event: MediaQueryListEvent) => void) | null = null;
    const originalMatchMedia = window.matchMedia;

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: (_: string, cb: (event: MediaQueryListEvent) => void) => {
        listener = cb;
      },
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as unknown as typeof window.matchMedia;

    try {
      renderProbe();
      await waitFor(() => {
        expect(screen.getByTestId("state")).toHaveTextContent(
          "system|blue|md|comfortable|true|light|true",
        );
      });

      await act(async () => {
        listener?.({ matches: true } as MediaQueryListEvent);
      });

      await waitFor(() => {
        expect(screen.getByTestId("state")).toHaveTextContent(
          "system|blue|md|comfortable|true|dark|true",
        );
      });
      expect(document.documentElement.dataset.theme).toBe("dark");
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
