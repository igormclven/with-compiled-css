import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Playground } from "@/components/playground/playground";

export const metadata: Metadata = {
  title: "Laboratorio",
  description:
    "Laboratorio interactivo de tokens CSS para Compiled: modo de color, acento, radio, densidad, movimiento, persistencia y snippet copiable.",
};

export default function LabPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Laboratorio"
        title="Laboratorio de tokens"
        description="Cambia modo de color, acento, radio, densidad y movimiento. Los estilos compilados permanecen intactos: las preferencias se aplican con CSS variables y se guardan en tu navegador."
      />
      <Playground />
    </PageContainer>
  );
}
