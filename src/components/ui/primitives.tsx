"use client";

import { css, cssMap } from "@compiled/react";
import type { HTMLAttributes, ReactNode } from "react";

const cardStyles = css({
  backgroundColor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding: "var(--pad-card)",
  boxShadow: "var(--shadow-sm)",
  transitionProperty: "background-color, border-color, box-shadow",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
});

export function Card({
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div css={cardStyles} {...props}>
      {children}
    </div>
  );
}

const badgeBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  paddingInline: "10px",
  paddingBlock: "3px",
  borderRadius: "999px",
  fontSize: "0.75rem",
  fontWeight: 600,
  letterSpacing: "0.02em",
  lineHeight: 1.4,
  whiteSpace: "nowrap",
});

const badgeTones = cssMap({
  accent: {
    backgroundColor: "var(--accent-soft)",
    color: "var(--accent-strong)",
  },
  neutral: {
    backgroundColor: "var(--bg-subtle)",
    color: "var(--text-muted)",
  },
  success: {
    backgroundColor: "var(--success-soft)",
    color: "var(--success)",
  },
  warning: {
    backgroundColor: "var(--warning-soft)",
    color: "var(--warning)",
  },
  danger: {
    backgroundColor: "var(--danger-soft)",
    color: "var(--danger)",
  },
});

export type BadgeTone = keyof typeof badgeTones;

export function Badge({
  tone = "neutral",
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  children: ReactNode;
}) {
  return (
    <span css={[badgeBase, badgeTones[tone]]} {...props}>
      {children}
    </span>
  );
}

export function VisuallyHidden({ children }: { children: ReactNode }) {
  return (
    <span
      css={{
        position: "absolute",
        width: "1px",
        height: "1px",
        padding: 0,
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        border: 0,
      }}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        marginBottom: "24px",
      }}
    >
      {eyebrow ? (
        <span
          css={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent-strong)",
          }}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        id={id}
        css={{
          margin: 0,
          fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
          lineHeight: 1.15,
          letterSpacing: "-0.03em",
          color: "var(--text)",
        }}
      >
        {title}
      </h2>
      {description ? (
        <p
          css={{
            margin: 0,
            maxWidth: "65ch",
            color: "var(--text-muted)",
            fontSize: "0.975rem",
            lineHeight: 1.7,
          }}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div
      css={{
        backgroundColor: "var(--code-bg)",
        color: "var(--code-text)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        minWidth: 0,
      }}
    >
      {label ? (
        <div
          css={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingInline: "16px",
            paddingBlock: "10px",
            borderBottom: "1px solid var(--code-surface)",
            color: "var(--code-muted)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
          }}
        >
          {label}
        </div>
      ) : null}
      <pre
        css={{
          margin: 0,
          padding: "16px",
          overflowX: "auto",
          fontSize: "0.8125rem",
          lineHeight: 1.65,
          maxWidth: "100%",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
