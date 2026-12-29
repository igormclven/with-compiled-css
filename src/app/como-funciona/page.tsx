import type { Metadata } from "next";
import { HowItWorks } from "@/components/docs/how-it-works";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Cómo funciona",
  description:
    "Pipeline de compilación de Compiled con Next.js 16, comparación de código fuente y salida compilada, migración de APIs legacy y limitaciones del App Router.",
};

export default function HowItWorksPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Guía técnica"
        title="Cómo funciona Compiled en Next.js 16"
        description="Del TSX con css prop a las clases atómicas y etiquetas style inline en SSR. Además: qué APIs usar hoy, cómo migrar los demos originales y qué límites reales impone Next.js 16."
      />
      <HowItWorks />
    </PageContainer>
  );
}
