"use client";

import { css } from "@compiled/react";
import type { ReactNode } from "react";

const containerStyles = css({
  width: "100%",
  maxWidth: "1120px",
  marginInline: "auto",
  paddingInline: "16px",
  paddingTop: "40px",
  paddingBottom: "72px",
  "@media (min-width: 768px)": {
    paddingInline: "24px",
    paddingTop: "56px",
    paddingBottom: "96px",
  },
});

export function PageContainer({ children }: { children: ReactNode }) {
  return <div css={containerStyles}>{children}</div>;
}
