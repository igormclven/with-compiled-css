import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Playground } from "@/components/playground/playground";
import { LAB_STORAGE_KEY } from "@/lib/lab-settings";
import { TestProviders } from "./test-utils";

function renderPlayground() {
  return render(
    <TestProviders>
      <Playground />
    </TestProviders>,
  );
}

describe("Playground", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("updates controls, preview, inspector, snippet and resets", async () => {
    renderPlayground();
    await waitFor(() => {
      expect(screen.getByText("Preferencias cargadas")).toBeInTheDocument();
    });

    expect(screen.getByRole("button", { name: "Sistema" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Azul" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Oscuro" }));
    expect(screen.getByRole("button", { name: "Oscuro" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("preview-mode")).toHaveTextContent("Modo activo: Oscuro");

    fireEvent.click(screen.getByRole("button", { name: "Púrpura" }));
    expect(screen.getByRole("button", { name: "Púrpura" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Grande" }));
    expect(screen.getByTestId("meta-radius")).toHaveTextContent("Grande · 18px");

    fireEvent.click(screen.getByRole("button", { name: "Compacta" }));
    expect(screen.getByTestId("meta-density")).toHaveTextContent("Compacta · 12px");

    fireEvent.click(screen.getByRole("switch", { name: "Animaciones" }));
    expect(screen.getByRole("switch", { name: "Animaciones" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
    expect(screen.getByTestId("meta-motion")).toHaveTextContent("Detenido");
    expect(document.documentElement.dataset.motion).toBe("off");

    const inspector = screen.getByTestId("token-inspector");
    expect(inspector).toHaveTextContent("--accent");
    expect(inspector).toHaveTextContent("#a78bfa");
    expect(inspector).toHaveTextContent("18px");
    expect(inspector).toHaveTextContent("0ms");

    const snippet = screen.getByTestId("copy-status").parentElement?.querySelector("pre code");
    expect(snippet?.textContent).toContain('data-accent="purple"');
    expect(snippet?.textContent).toContain('data-motion="off"');

    await waitFor(() => {
      const stored = JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}") as Record<
        string,
        unknown
      >;
      expect(stored).toMatchObject({
        mode: "dark",
        accent: "purple",
        radius: "xl",
        density: "compact",
        motion: false,
      });
    });

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Restablecer" }));
    });

    expect(screen.getByRole("button", { name: "Sistema" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Azul" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("meta-motion")).toHaveTextContent("Activado");
    await waitFor(() => {
      expect(window.localStorage.getItem(LAB_STORAGE_KEY)).toBeNull();
    });
  });

  it("copies the snippet and reports success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderPlayground();
    await waitFor(() => {
      expect(screen.getByText("Preferencias cargadas")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Copiar snippet/i }));

    await waitFor(() => {
      expect(screen.getByText("Snippet copiado al portapapeles.")).toBeInTheDocument();
    });
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('import { css } from "@compiled/react";'),
    );
    expect(screen.getByRole("button", { name: /Copiado/i })).toBeInTheDocument();
  });

  it("uses the execCommand fallback when the Clipboard API fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: execCommand,
    });

    renderPlayground();
    await waitFor(() => {
      expect(screen.getByText("Preferencias cargadas")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Copiar snippet/i }));

    await waitFor(() => {
      expect(screen.getByText("Snippet copiado al portapapeles.")).toBeInTheDocument();
    });
    expect(writeText).toHaveBeenCalled();
    expect(execCommand).toHaveBeenCalledWith("copy");
  });

  it("shows an error when copying fails completely", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: vi.fn().mockReturnValue(false),
    });

    renderPlayground();
    await waitFor(() => {
      expect(screen.getByText("Preferencias cargadas")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Copiar snippet/i }));

    await waitFor(() => {
      expect(
        screen.getByText("No se pudo copiar al portapapeles. Selecciona el texto manualmente."),
      ).toBeInTheDocument();
    });
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});
