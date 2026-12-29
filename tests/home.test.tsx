import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExploreCards } from "@/components/home/explore-cards";
import { HomeHero } from "@/components/home/home-hero";
import { OriginalDemos } from "@/components/home/original-demos";
import { SsrProof } from "@/components/home/ssr-proof";

describe("home sections", () => {
  it("renders the hero with title, copy and calls to action", () => {
    render(<HomeHero />);
    expect(screen.getByRole("heading", { level: 1, name: "Compiled CSS Lab" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Explorar componentes/ })).toHaveAttribute(
      "href",
      "/componentes",
    );
    expect(screen.getByRole("link", { name: /Abrir laboratorio/ })).toHaveAttribute(
      "href",
      "/laboratorio",
    );
    expect(screen.getByText(/Estilos compilados en build time/)).toBeVisible();
  });

  it("renders the three original demos with legacy and modern labels", () => {
    render(<OriginalDemos />);
    expect(screen.getByRole("heading", { name: "ClassNames" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "styled con prop dinámica" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "css prop" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Styled button" })).toBeVisible();
    expect(screen.getByText("Caja con borde rojo")).toBeVisible();
    expect(screen.getByText("CSS prop")).toBeVisible();
    expect(screen.getAllByText("Moderno")).toHaveLength(1);
  });

  it("renders cards linking to the other routes", () => {
    render(<ExploreCards />);
    expect(screen.getByRole("link", { name: /Componentes/ })).toHaveAttribute(
      "href",
      "/componentes",
    );
    expect(screen.getByRole("link", { name: /Laboratorio/ })).toHaveAttribute(
      "href",
      "/laboratorio",
    );
    expect(screen.getByRole("link", { name: /Cómo funciona/ })).toHaveAttribute(
      "href",
      "/como-funciona",
    );
  });

  it("renders the SSR proof and code output", () => {
    render(<SsrProof />);
    expect(screen.getByRole("heading", { name: "Estilos listos antes de hidratar" })).toBeVisible();
    expect(screen.getAllByText(/data-cmpld/).length).toBeGreaterThan(0);
  });
});
