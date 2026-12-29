import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NotFoundContent, RouteError, RouteLoading } from "@/components/states";

describe("route states", () => {
  it("renders an accessible loading state", () => {
    render(<RouteLoading />);
    const output = screen.getByRole("status");
    expect(output).toHaveAttribute("aria-busy", "true");
    expect(output).toHaveTextContent("Cargando contenido");
  });

  it("renders the error state with digest and retry action", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    render(<RouteError reset={reset} digest="abc123" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "No se pudo cargar esta sección" }),
    ).toBeVisible();
    expect(screen.getByText("Referencia: abc123")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(reset).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link", { name: /Volver al inicio/ })).toHaveAttribute("href", "/");
  });

  it("renders the not-found content with navigation links", () => {
    render(<NotFoundContent />);
    expect(screen.getByRole("heading", { level: 1, name: "Esta página no existe" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Volver al inicio/ })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Ver componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
  });
});
