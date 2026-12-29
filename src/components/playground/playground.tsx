"use client";

import { css } from "@compiled/react";
import { CodePanel } from "@/components/playground/code-panel";
import { PlaygroundControls } from "@/components/playground/playground-controls";
import { PlaygroundPreview } from "@/components/playground/playground-preview";

const playgroundStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

const layoutGrid = css({
  display: "grid",
  gap: "20px",
  gridTemplateColumns: "1fr",
  alignItems: "start",
  "@media (min-width: 960px)": {
    gridTemplateColumns: "minmax(280px, 340px) minmax(0, 1fr)",
  },
});

export function Playground() {
  return (
    <div css={playgroundStyles} data-testid="playground">
      <div css={layoutGrid}>
        <PlaygroundControls />
        <PlaygroundPreview />
      </div>
      <CodePanel />
    </div>
  );
}
