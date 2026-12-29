"use client";

import { css } from "@compiled/react";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const shellStyles = css({
  minHeight: "100dvh",
  display: "flex",
  flexDirection: "column",
  backgroundColor: "var(--bg)",
  color: "var(--text)",
  transitionProperty: "background-color, color",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

const mainStyles = css({
  flex: 1,
  outline: "none",
});

const skipLinkStyles = css({
  position: "absolute",
  left: "16px",
  top: "-100px",
  zIndex: 100,
  paddingInline: "16px",
  paddingBlock: "10px",
  borderRadius: "var(--radius)",
  backgroundColor: "var(--accent)",
  color: "var(--accent-contrast)",
  fontWeight: 600,
  fontSize: "0.9rem",
  textDecoration: "none",
  transition: "top var(--duration) var(--ease)",
  "&:focus": {
    top: "16px",
  },
});

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div css={shellStyles}>
      <a href="#contenido" css={skipLinkStyles}>
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} css={mainStyles}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
