import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { LabProvider } from "@/components/lab/lab-provider";
import { buildThemeInitScript } from "@/lib/lab-settings";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Compiled CSS Lab",
    template: "%s · Compiled CSS Lab",
  },
  description:
    "Ejemplo modernizado de with-compiled-css con Next.js 16, React 19, TypeScript y Compiled v2: estilos compilados en build time, SSR y un laboratorio de tokens con CSS variables.",
  applicationName: "Compiled CSS Lab",
  authors: [{ name: "igormclven", url: "https://github.com/igormclven" }],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: buildThemeInitScript() }} />
      </head>
      <body>
        <LabProvider>
          <AppShell>{children}</AppShell>
        </LabProvider>
      </body>
    </html>
  );
}
