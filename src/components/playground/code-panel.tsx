"use client";

import { css, cssMap } from "@compiled/react";
import { useState } from "react";
import { LuCheck, LuClipboard } from "react-icons/lu";
import { useLabSettings } from "@/components/lab/lab-provider";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/primitives";
import { getLabSnippet } from "@/lib/lab-settings";

const panelStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  minWidth: 0,
});

const headerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "10px",
});

const headingStyles = css({
  margin: 0,
  fontSize: "1.1rem",
  letterSpacing: "-0.02em",
});

const hintStyles = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.85rem",
  lineHeight: 1.6,
});

const statusStyles = css({
  margin: 0,
  fontSize: "0.85rem",
  lineHeight: 1.5,
});

const statusVariants = cssMap({
  idle: { color: "var(--text-muted)" },
  copied: { color: "var(--success)", fontWeight: 600 },
  error: { color: "var(--danger)", fontWeight: 600 },
});

export function CodePanel() {
  const { settings } = useLabSettings();
  const snippet = getLabSnippet(settings);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copySnippet() {
    try {
      let copied = false;

      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(snippet);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const textarea = document.createElement("textarea");
        textarea.value = snippet;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = typeof document.execCommand === "function" && document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!ok) throw new Error("No se pudo copiar");
      }

      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="codigo-heading" css={panelStyles}>
      <div css={headerRow}>
        <h2 id="codigo-heading" css={headingStyles}>
          Snippet de Compiled
        </h2>
        <Button size="sm" variant="secondary" onClick={copySnippet}>
          {status === "copied" ? (
            <LuCheck aria-hidden="true" />
          ) : (
            <LuClipboard aria-hidden="true" />
          )}
          {status === "copied" ? "Copiado" : "Copiar snippet"}
        </Button>
      </div>
      <p css={hintStyles}>
        El fragmento se actualiza con el modo, el acento, el radio, la densidad y el movimiento
        activos. Cópialo para llevarlo a tu proyecto.
      </p>
      <CodeBlock code={snippet} label="src/components/preview.tsx" />
      <p
        css={[statusStyles, statusVariants[status]]}
        role={status === "error" ? "alert" : undefined}
        aria-live="polite"
        data-testid="copy-status"
      >
        {status === "copied"
          ? "Snippet copiado al portapapeles."
          : status === "error"
            ? "No se pudo copiar al portapapeles. Selecciona el texto manualmente."
            : "Puedes copiar el snippet para usarlo en tu proyecto."}
      </p>
    </section>
  );
}
