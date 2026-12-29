"use client";

import { css } from "@compiled/react";
import NextLink from "next/link";

const footerStyles = css({
  borderTop: "1px solid var(--border)",
  backgroundColor: "var(--surface)",
  transitionProperty: "background-color, border-color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const footerInner = css({
  maxWidth: "1120px",
  marginInline: "auto",
  paddingInline: "16px",
  paddingBlock: "24px",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  "@media (min-width: 720px)": {
    paddingInline: "24px",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});

const footerText = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.875rem",
  lineHeight: 1.6,
});

const footerLinks = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "14px",
  fontSize: "0.875rem",
});

const footerLink = css({
  color: "var(--text-muted)",
  textDecoration: "none",
  transition: "color var(--duration) var(--ease)",
  "&:hover": {
    color: "var(--accent-strong)",
  },
});

export function SiteFooter() {
  return (
    <footer css={footerStyles}>
      <div css={footerInner}>
        <p css={footerText}>
          <strong>Compiled CSS Lab</strong> · ejemplo modernizado de with-compiled-css con Next.js
          16 y Compiled v2.
        </p>
        <div css={footerLinks}>
          <NextLink href="/componentes" css={footerLink}>
            Componentes
          </NextLink>
          <NextLink href="/laboratorio" css={footerLink}>
            Laboratorio
          </NextLink>
          <NextLink href="/como-funciona" css={footerLink}>
            Cómo funciona
          </NextLink>
          <a
            href="https://compiledcssinjs.com/docs/installation"
            target="_blank"
            rel="noopener noreferrer"
            css={footerLink}
          >
            Docs de Compiled
          </a>
          <a
            href="https://github.com/igormclven/with-compiled-css"
            target="_blank"
            rel="noopener noreferrer"
            css={footerLink}
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
