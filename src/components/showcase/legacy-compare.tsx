"use client";

import { css } from "@compiled/react";
import { Badge, CodeBlock, SectionHeading } from "@/components/ui/primitives";

const gridStyles = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 880px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

const pairStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minWidth: 0,
});

const comparisonHeader = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  flexWrap: "wrap",
});

const comparisonTitle = css({
  margin: 0,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
});

const LEGACY_CLASSNAMES = `import { ClassNames } from "@compiled/react";

export function Box({ children }) {
  return (
    <ClassNames>
      {({ css }) =>
        children({
          className: css\`
            border: 1px solid red;
            padding: 8px;
          \`,
        })
      }
    </ClassNames>
  );
}`;

const MODERN_CSS = `import { css } from "@compiled/react";

const box = css({
  border: "1px solid var(--danger)",
  padding: "8px",
  borderRadius: "var(--radius-sm)",
});

export function Box({ children }) {
  return <div css={box}>{children}</div>;
}`;

const LEGACY_STYLED = `import { styled } from "@compiled/react";

const Button = styled.button\`
  color: \${(props) => props.color};
  border: 1px solid \${(props) => props.color};
\`;

export function Example() {
  return <Button color="purple">Enviar</Button>;
}`;

const MODERN_CSSMAP = `import { css, cssMap } from "@compiled/react";

const base = css({
  minHeight: "var(--control-height)",
  paddingInline: "16px",
  borderRadius: "var(--radius)",
  border: "1px solid transparent",
});

const variants = cssMap({
  primary: {
    color: "var(--accent-contrast)",
    backgroundColor: "var(--accent)",
    borderColor: "var(--accent)",
  },
});

export function Example() {
  return <button css={[base, variants.primary]}>Enviar</button>;
}`;

export function LegacyCompare() {
  return (
    <section aria-labelledby="migracion-heading">
      <SectionHeading
        id="migracion-heading"
        eyebrow="Migración"
        title="De ClassNames y styled a css y cssMap"
        description="Las APIs legacy siguen funcionando en Compiled 2, pero la documentación actual recomienda css prop, css, cssMap y variables CSS. Esta es la equivalencia práctica."
      />
      <div css={gridStyles}>
        <div css={pairStyles}>
          <div css={comparisonHeader}>
            <h3 css={comparisonTitle}>ClassNames → css prop</h3>
            <Badge tone="warning">Legacy</Badge>
            <Badge tone="success">Moderno</Badge>
          </div>
          <CodeBlock code={LEGACY_CLASSNAMES} label="ClassNames (render prop)" />
          <CodeBlock code={MODERN_CSS} label="css prop compilado" />
        </div>
        <div css={pairStyles}>
          <div css={comparisonHeader}>
            <h3 css={comparisonTitle}>styled dinámico → cssMap</h3>
            <Badge tone="warning">Legacy</Badge>
            <Badge tone="success">Moderno</Badge>
          </div>
          <CodeBlock code={LEGACY_STYLED} label="styled con prop dinámica" />
          <CodeBlock code={MODERN_CSSMAP} label="cssMap + CSS variables" />
        </div>
      </div>
    </section>
  );
}
