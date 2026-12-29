"use client";

import { css } from "@compiled/react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/primitives";

const headerStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  maxWidth: "820px",
  marginBottom: "32px",
  "@media (min-width: 768px)": {
    marginBottom: "44px",
  },
});

const titleStyles = css({
  margin: 0,
  fontSize: "clamp(2.1rem, 5vw, 3.4rem)",
  lineHeight: 1.05,
  letterSpacing: "-0.045em",
  color: "var(--text)",
});

const descriptionStyles = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
  lineHeight: 1.7,
  maxWidth: "68ch",
});

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
}) {
  return (
    <header css={headerStyles}>
      <div>
        <Badge tone="accent">{eyebrow}</Badge>
      </div>
      <h1 css={titleStyles}>{title}</h1>
      <p css={descriptionStyles}>{description}</p>
    </header>
  );
}
