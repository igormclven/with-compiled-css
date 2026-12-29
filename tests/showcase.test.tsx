import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ComponentShowcase } from "@/components/showcase/component-showcase";
import { TestProviders } from "./test-utils";

function renderShowcase() {
  return render(
    <TestProviders>
      <ComponentShowcase />
    </TestProviders>,
  );
}

describe("ComponentShowcase", () => {
  it("renders buttons, counter and conditional composition", async () => {
    const user = userEvent.setup();
    renderShowcase();

    await user.click(screen.getByRole("button", { name: "Acción principal" }));
    expect(screen.getByTestId("button-counter")).toHaveTextContent("Pulsado 1 vez.");
    await user.click(screen.getByRole("button", { name: "Acción principal" }));
    expect(screen.getByTestId("button-counter")).toHaveTextContent("Pulsado 2 veces.");

    const demo = screen.getByTestId("composition-demo");
    expect(demo).toHaveAttribute("data-highlighted", "false");
    const toggle = screen.getByRole("button", { name: "Resaltar panel" });
    await user.click(toggle);
    expect(demo).toHaveAttribute("data-highlighted", "true");
    expect(screen.getByRole("button", { name: "Quitar resaltado" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(demo.className).toContain("_");
  });

  it("validates the form and shows accessible errors and success", async () => {
    const user = userEvent.setup();
    renderShowcase();

    await user.click(screen.getByRole("button", { name: "Enviar" }));
    expect(screen.getByText("Escribe al menos 2 caracteres")).toBeInTheDocument();
    expect(screen.getByText("Introduce un email válido")).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-describedby",
      "showcase-email-error",
    );

    const nameInput = screen.getByLabelText("Nombre");
    await user.type(nameInput, "Ada Lovelace");
    expect(screen.queryByText("Escribe al menos 2 caracteres")).not.toBeInTheDocument();

    await user.type(screen.getByLabelText("Email"), "ada@ejemplo.com");
    await user.click(screen.getByRole("button", { name: "Enviar" }));
    expect(screen.getByText("Formulario enviado. Gracias, Ada Lovelace.")).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre")).not.toHaveAttribute("aria-invalid");
  });

  it("toggles the accessible switch", async () => {
    const user = userEvent.setup();
    renderShowcase();

    const control = screen.getByRole("switch", { name: "Notificaciones" });
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("Las notificaciones están activadas.")).toBeInTheDocument();

    await user.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
    expect(screen.getByText("Las notificaciones están desactivadas.")).toBeInTheDocument();
  });

  it("navigates tabs by click and keyboard", async () => {
    const user = userEvent.setup();
    renderShowcase();

    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    await user.click(screen.getByRole("tab", { name: "Tokens" }));
    expect(screen.getByRole("tab", { name: "Tokens" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/cambiar el acento/)).toBeVisible();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Accesibilidad" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Accesibilidad" })).toHaveFocus();
    expect(screen.getByText(/Usa las flechas izquierda/)).toBeVisible();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Tokens" })).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Código" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Cada panel se asocia/)).toBeVisible();
  });

  it("opens and closes the dialog with Escape and confirmation", async () => {
    const user = userEvent.setup();
    renderShowcase();

    const trigger = screen.getByRole("button", { name: "Abrir dialog" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Confirmar acción" });
    expect(dialog).toBeVisible();
    expect(within(dialog).getByRole("button", { name: "Cancelar" })).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Confirmar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Acción confirmada en el dialog.")).toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("renders tooltip, keyframes, responsive grid and legacy comparison", () => {
    renderShowcase();

    const tooltipButton = screen.getByRole("button", { name: "¿Qué es una clase atómica?" });
    expect(tooltipButton).toHaveAttribute("aria-describedby", "tooltip-atomic");
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent(
      "Una clase por propiedad y valor",
    );

    expect(screen.getByTestId("spinner-demo")).toBeInTheDocument();
    expect(screen.getByText("1 columna")).toBeInTheDocument();
    expect(screen.getByText("2 columnas")).toBeInTheDocument();
    expect(screen.getByText("3 columnas")).toBeInTheDocument();

    const heading = screen.getByRole("heading", { name: "De ClassNames y styled a css y cssMap" });
    expect(heading).toBeInTheDocument();
    expect(screen.getAllByText("ClassNames (render prop)").length).toBeGreaterThan(0);
  });
});
