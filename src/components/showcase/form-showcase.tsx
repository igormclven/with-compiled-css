"use client";

import { css, cssMap } from "@compiled/react";
import { useState, type FormEvent } from "react";
import { LuCheck } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Card, SectionHeading } from "@/components/ui/primitives";

const gridStyles = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 880px)": {
    gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
  },
});

const cardContent = css({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
});

const subheading = css({
  margin: 0,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
});

const formStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "14px",
});

const fieldStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
});

const labelStyles = css({
  fontSize: "0.875rem",
  fontWeight: 600,
  color: "var(--text)",
});

const inputStyles = css({
  width: "100%",
  minHeight: "var(--control-height)",
  paddingInline: "12px",
  paddingBlock: "8px",
  borderRadius: "var(--radius)",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "var(--border-strong)",
  backgroundColor: "var(--surface)",
  color: "var(--text)",
  fontSize: "0.9375rem",
  transitionProperty: "border-color, box-shadow",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
  "&::placeholder": {
    color: "var(--text-muted)",
    opacity: 0.8,
  },
  "&:hover": {
    borderColor: "var(--accent)",
  },
  "&:focus": {
    outline: "none",
    borderColor: "var(--accent)",
    boxShadow: "0 0 0 3px var(--accent-ring)",
  },
  "&[aria-invalid='true']": {
    borderColor: "var(--danger)",
    boxShadow: "0 0 0 3px var(--danger-soft)",
  },
});

const errorText = css({
  margin: 0,
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  lineHeight: 1.5,
  color: "var(--danger)",
});

const successBox = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  margin: 0,
  paddingInline: "12px",
  paddingBlock: "10px",
  borderRadius: "var(--radius)",
  backgroundColor: "var(--success-soft)",
  color: "var(--success)",
  fontSize: "0.875rem",
  fontWeight: 600,
});

const switchRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px",
  padding: "14px",
  borderRadius: "var(--radius)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px solid var(--border)",
});

const switchLabel = css({
  fontSize: "0.9rem",
  fontWeight: 600,
});

const switchHint = css({
  margin: "2px 0 0",
  fontSize: "0.8rem",
  color: "var(--text-muted)",
});

const trackBase = css({
  display: "inline-flex",
  alignItems: "center",
  width: "44px",
  height: "26px",
  padding: "3px",
  borderRadius: "999px",
  borderWidth: "1px",
  borderStyle: "solid",
  cursor: "pointer",
  flexShrink: 0,
  transitionProperty: "background-color, border-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const trackVariants = cssMap({
  off: {
    backgroundColor: "var(--bg)",
    borderColor: "var(--border-strong)",
  },
  on: {
    backgroundColor: "var(--accent)",
    borderColor: "var(--accent)",
  },
});

const knobBase = css({
  width: "18px",
  height: "18px",
  borderRadius: "999px",
  backgroundColor: "var(--surface)",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.25)",
  transition: "transform var(--duration) var(--ease)",
});

const knobVariants = cssMap({
  off: { transform: "translateX(0)" },
  on: { transform: "translateX(18px)" },
});

const hintText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.875rem",
  lineHeight: 1.6,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
}

export function FormShowcase() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [notifications, setNotifications] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Escribe al menos 2 caracteres";
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Introduce un email válido";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null);
      return;
    }

    setSubmitted(name.trim());
  }

  return (
    <section aria-labelledby="formulario-heading">
      <SectionHeading
        id="formulario-heading"
        eyebrow="Pseudo-clases y aria"
        title="Formulario con validación"
        description="Los campos usan css prop con estados :hover, :focus y [aria-invalid='true']. El formulario valida en cliente y comunica los errores con aria-describedby y aria-live."
      />
      <div css={gridStyles}>
        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Formulario accesible</h3>
            <form css={formStyles} noValidate onSubmit={handleSubmit}>
              <div css={fieldStyles}>
                <label htmlFor="showcase-name" css={labelStyles}>
                  Nombre
                </label>
                <input
                  id="showcase-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  value={name}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "showcase-name-error" : undefined}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) {
                      setErrors((current) => ({ ...current, name: undefined }));
                    }
                  }}
                  css={inputStyles}
                />
                {errors.name ? (
                  <p id="showcase-name-error" css={errorText}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div css={fieldStyles}>
                <label htmlFor="showcase-email" css={labelStyles}>
                  Email
                </label>
                <input
                  id="showcase-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="ada@ejemplo.com"
                  value={email}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "showcase-email-error" : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) {
                      setErrors((current) => ({ ...current, email: undefined }));
                    }
                  }}
                  css={inputStyles}
                />
                {errors.email ? (
                  <p id="showcase-email-error" css={errorText}>
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <Button type="submit">
                  <LuCheck aria-hidden="true" />
                  Enviar
                </Button>
              </div>

              {submitted ? (
                <output css={successBox}>
                  <LuCheck aria-hidden="true" />
                  Formulario enviado. Gracias, {submitted}.
                </output>
              ) : null}
            </form>
          </div>
        </Card>

        <Card>
          <div css={cardContent}>
            <h3 css={subheading}>Switch accesible</h3>
            <div css={switchRow}>
              <div>
                <span id="notifications-label" css={switchLabel}>
                  Notificaciones
                </span>
                <p css={switchHint}>
                  {notifications
                    ? "Las notificaciones están activadas."
                    : "Las notificaciones están desactivadas."}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={notifications}
                aria-labelledby="notifications-label"
                css={[trackBase, trackVariants[notifications ? "on" : "off"]]}
                onClick={() => setNotifications((value) => !value)}
              >
                <span css={[knobBase, knobVariants[notifications ? "on" : "off"]]} />
              </button>
            </div>
            <p css={hintText}>
              Un botón nativo con <code>role=&quot;switch&quot;</code> y <code>aria-checked</code>{" "}
              comunica su estado a lectores de pantalla, mientras el pulgar se anima con una
              transición CSS variable.
            </p>
            <p css={hintText}>
              Para errores de formulario se usa <code>aria-invalid</code> y{" "}
              <code>aria-describedby</code> en lugar de depender solo del color.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
