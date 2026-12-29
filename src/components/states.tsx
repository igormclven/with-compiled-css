"use client";

import { css } from "@compiled/react";
import { LuHouse, LuRotateCcw } from "react-icons/lu";
import { Button, ButtonLink } from "@/components/ui/button";

const stateShell = css({
  maxWidth: "760px",
  marginInline: "auto",
  paddingInline: "16px",
  paddingTop: "80px",
  paddingBottom: "96px",
  "@media (min-width: 768px)": {
    paddingInline: "24px",
    paddingTop: "112px",
  },
});

const centered = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: "16px",
});

const eyebrow = css({
  margin: 0,
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--accent-strong)",
});

const title = css({
  margin: 0,
  fontSize: "clamp(2rem, 5vw, 3rem)",
  lineHeight: 1.08,
  letterSpacing: "-0.04em",
});

const description = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "1rem",
  lineHeight: 1.7,
  maxWidth: "56ch",
});

const actions = css({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "10px",
  marginTop: "8px",
});

const digestStyles = css({
  margin: 0,
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  color: "var(--text-muted)",
});

const loadingShell = css({
  display: "block",
  maxWidth: "1120px",
  marginInline: "auto",
  paddingInline: "16px",
  paddingTop: "56px",
  paddingBottom: "72px",
  "@media (min-width: 768px)": {
    paddingInline: "24px",
  },
});

const skeletonBase = css({
  display: "block",
  backgroundColor: "var(--bg-subtle)",
  borderRadius: "var(--radius)",
});

const skeletonPill = css({
  width: "120px",
  height: "24px",
  marginBottom: "16px",
  borderRadius: "999px",
});

const skeletonTitle = css({
  width: "min(100%, 420px)",
  height: "46px",
  marginBottom: "16px",
});

const skeletonText = css({
  width: "min(100%, 560px)",
  height: "18px",
  marginBottom: "32px",
});

const skeletonGrid = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 768px)": {
    gridTemplateColumns: "repeat(3, 1fr)",
  },
});

const skeletonCard = css({
  height: "148px",
});

const loadingText = css({
  marginTop: "16px",
  color: "var(--text-muted)",
  fontSize: "0.875rem",
});

export function RouteLoading() {
  return (
    <output aria-busy="true" css={loadingShell}>
      <span css={[skeletonBase, skeletonPill]} aria-hidden="true" />
      <span css={[skeletonBase, skeletonTitle]} aria-hidden="true" />
      <span css={[skeletonBase, skeletonText]} aria-hidden="true" />
      <span css={skeletonGrid} aria-hidden="true">
        <span css={[skeletonBase, skeletonCard]} />
        <span css={[skeletonBase, skeletonCard]} />
        <span css={[skeletonBase, skeletonCard]} />
      </span>
      <p css={loadingText}>Cargando contenido…</p>
    </output>
  );
}

export function RouteError({ reset, digest }: { reset: () => void; digest?: string }) {
  return (
    <section aria-labelledby="error-heading" css={[stateShell, centered]}>
      <p css={eyebrow}>Algo no ha ido bien</p>
      <h1 id="error-heading" css={title}>
        No se pudo cargar esta sección
      </h1>
      <p css={description}>
        Ha ocurrido un error inesperado al renderizar la página. Puedes reintentar o volver al
        inicio.
      </p>
      {digest ? <p css={digestStyles}>Referencia: {digest}</p> : null}
      <div css={actions}>
        <Button onClick={reset}>
          <LuRotateCcw aria-hidden="true" />
          Reintentar
        </Button>
        <ButtonLink href="/" variant="secondary">
          <LuHouse aria-hidden="true" />
          Volver al inicio
        </ButtonLink>
      </div>
    </section>
  );
}

export function NotFoundContent() {
  return (
    <section aria-labelledby="not-found-heading" css={[stateShell, centered]}>
      <p css={eyebrow}>Error 404</p>
      <h1 id="not-found-heading" css={title}>
        Esta página no existe
      </h1>
      <p css={description}>
        La ruta que buscas no existe o ha cambiado. Vuelve al inicio para seguir explorando Compiled
        CSS Lab.
      </p>
      <div css={actions}>
        <ButtonLink href="/">
          <LuHouse aria-hidden="true" />
          Volver al inicio
        </ButtonLink>
        <ButtonLink href="/componentes" variant="secondary">
          Ver componentes
        </ButtonLink>
      </div>
    </section>
  );
}
