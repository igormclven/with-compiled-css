import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ComponentShowcase } from "@/components/showcase/component-showcase";

export const metadata: Metadata = {
  title: "Componentes",
  description:
    "Galería de componentes accesibles construidos con Compiled: botones, formularios, tabs, dialog, tooltips, keyframes y más.",
};

export default function ComponentsPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Galería"
        title="Componentes hechos con Compiled"
        description="Sin librería de UI: cada patrón está construido desde cero con React 19, TypeScript y estilos compilados a clases atómicas. Todo es accesible por teclado y responde a los tokens CSS del laboratorio."
      />
      <ComponentShowcase />
    </PageContainer>
  );
}
