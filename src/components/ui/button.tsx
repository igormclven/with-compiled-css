"use client";

import { css, cssMap } from "@compiled/react";
import NextLink from "next/link";
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

const baseStyles = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  borderRadius: "var(--radius)",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "transparent",
  fontWeight: 600,
  lineHeight: 1.2,
  textDecoration: "none",
  cursor: "pointer",
  transitionProperty: "background-color, border-color, color, box-shadow, transform",
  transitionDuration: "var(--duration)",
  transitionTimingFunction: "var(--ease)",
  "&:disabled": {
    opacity: 0.55,
    cursor: "not-allowed",
  },
  "&:active:not(:disabled)": {
    transform: "translateY(1px)",
  },
});

const variants = cssMap({
  primary: {
    backgroundColor: "var(--accent)",
    color: "var(--accent-contrast)",
    borderColor: "var(--accent)",
    "&:hover:not(:disabled)": {
      backgroundColor: "var(--accent-strong)",
      borderColor: "var(--accent-strong)",
    },
  },
  secondary: {
    backgroundColor: "var(--surface)",
    color: "var(--text)",
    borderColor: "var(--border-strong)",
    "&:hover:not(:disabled)": {
      backgroundColor: "var(--bg-subtle)",
      borderColor: "var(--accent)",
    },
  },
  ghost: {
    backgroundColor: "transparent",
    color: "var(--text-muted)",
    borderColor: "transparent",
    "&:hover:not(:disabled)": {
      backgroundColor: "var(--bg-subtle)",
      color: "var(--text)",
    },
  },
  danger: {
    backgroundColor: "var(--danger-soft)",
    color: "var(--danger)",
    borderColor: "transparent",
    "&:hover:not(:disabled)": {
      borderColor: "var(--danger)",
    },
  },
});

const sizes = cssMap({
  sm: {
    minHeight: "32px",
    paddingInline: "12px",
    fontSize: "0.875rem",
  },
  md: {
    minHeight: "var(--control-height)",
    paddingInline: "16px",
    fontSize: "0.9375rem",
  },
});

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", type = "button", ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} css={[baseStyles, variants[variant], sizes[size]]} {...props} />
  );
});

interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <NextLink href={href} css={[baseStyles, variants[variant], sizes[size]]} {...props}>
      {children}
    </NextLink>
  );
}

interface ExternalLinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ExternalButtonLink({
  href,
  variant = "secondary",
  size = "md",
  children,
  ...props
}: ExternalLinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      css={[baseStyles, variants[variant], sizes[size]]}
      {...props}
    >
      {children}
    </a>
  );
}
