"use client";

import { css } from "@compiled/react";
import { useEffect, useRef, useState } from "react";
import { LuCheck, LuX } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Card, SectionHeading } from "@/components/ui/primitives";

const cardContent = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  minHeight: "150px",
});

const subheading = css({
  margin: 0,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
});

const hintText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.875rem",
  lineHeight: 1.6,
});

const statusText = css({
  margin: 0,
  color: "var(--success)",
  fontWeight: 600,
  fontSize: "0.875rem",
});

const overlayStyles = css({
  position: "fixed",
  inset: 0,
  zIndex: 60,
  display: "grid",
  placeItems: "center",
  padding: "16px",
  backgroundColor: "rgba(8, 7, 14, 0.6)",
});

const dialogPanel = css({
  width: "min(100%, 440px)",
  maxWidth: "100%",
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "var(--pad-card)",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  boxShadow: "var(--shadow-lg)",
});

const dialogTitle = css({
  margin: 0,
  fontSize: "1.2rem",
  letterSpacing: "-0.02em",
});

const dialogText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.925rem",
  lineHeight: 1.65,
});

const dialogActions = css({
  display: "flex",
  justifyContent: "flex-end",
  flexWrap: "wrap",
  gap: "8px",
  marginTop: "6px",
});

export function DialogShowcase() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  function closeDialog() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <section aria-labelledby="dialog-heading">
      <SectionHeading
        id="dialog-heading"
        eyebrow="Foco y teclado"
        title="Dialog modal"
        description='Un modal con role="dialog", aria-modal, cierre con Escape y clic en el fondo, foco inicial en el botón cancelar y restauración del foco al disparador.'
      />
      <Card>
        <div css={cardContent}>
          <h3 css={subheading}>Confirmación accesible</h3>
          <Button
            ref={triggerRef}
            variant="secondary"
            onClick={() => {
              setConfirmed(false);
              setOpen(true);
            }}
          >
            Abrir dialog
          </Button>
          <p css={hintText}>
            El fondo bloquea el scroll del documento mientras el dialog está abierto.
          </p>
          {confirmed ? <output css={statusText}>Acción confirmada en el dialog.</output> : null}
        </div>
      </Card>

      {open ? (
        <div
          role="presentation"
          css={overlayStyles}
          data-testid="dialog-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
            }
          }}
        >
          <dialog
            open
            aria-modal="true"
            aria-labelledby="dialog-title"
            aria-describedby="dialog-description"
            css={dialogPanel}
          >
            <h2 id="dialog-title" css={dialogTitle}>
              Confirmar acción
            </h2>
            <p id="dialog-description" css={dialogText}>
              ¿Quieres confirmar esta acción de demostración? No se enviará nada a ningún servidor.
            </p>
            <div css={dialogActions}>
              <Button ref={cancelRef} variant="ghost" onClick={closeDialog}>
                <LuX aria-hidden="true" />
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setConfirmed(true);
                  closeDialog();
                }}
              >
                <LuCheck aria-hidden="true" />
                Confirmar
              </Button>
            </div>
          </dialog>
        </div>
      ) : null}
    </section>
  );
}
