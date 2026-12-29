"use client";

import { css } from "@compiled/react";
import { Badge, Card, SectionHeading } from "@/components/ui/primitives";
import { BoxStyles } from "@/components/home/legacy/class-names-box";
import { StyledButton } from "@/components/home/legacy/styled-button";
import { primary, secondary } from "../../lib/legacy-colors";

const gridStyles = css({
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr",
  "@media (min-width: 820px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
});

const demoCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  minWidth: 0,
});

const demoHeader = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "8px",
  flexWrap: "wrap",
});

const demoTitle = css({
  margin: 0,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
});

const stageStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "172px",
  padding: "16px",
  borderRadius: "calc(var(--radius) - 2px)",
  backgroundColor: "var(--bg-subtle)",
  border: "1px dashed var(--border-strong)",
});

const noteStyles = css({
  margin: 0,
  color: "var(--text-muted)",
  fontSize: "0.8375rem",
  lineHeight: 1.6,
});

const apiName = css({
  fontFamily: "var(--font-mono)",
  fontSize: "0.8em",
  paddingInline: "4px",
  borderRadius: "4px",
  backgroundColor: "var(--bg-subtle)",
});

const originalLayout = css({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  width: "100%",
  maxWidth: "190px",
});

const cssPropBox = css({
  marginTop: 8,
  flexGrow: 1,
  minHeight: "68px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "8px",
  borderRadius: "var(--radius-sm)",
  fontFamily: "var(--font-sans)",
  fontSize: "0.875rem",
  fontWeight: 500,
  color: primary,
  border: `1px solid ${primary}`,
  backgroundColor: "var(--surface)",
});

export function OriginalDemos() {
  return (
    <section aria-labelledby="originales-heading" css={{ paddingBottom: "56px" }}>
      <SectionHeading
        id="originales-heading"
        eyebrow="Del ejemplo original"
        title="Tres demos, dos generaciones de APIs"
        description="El ejemplo de 2022 usaba ClassNames, styled con props dinámicas y css prop sin tipos. Aquí siguen vivos para comparar, con notas sobre la API moderna recomendada."
      />
      <div css={gridStyles}>
        <Card>
          <div css={demoCard}>
            <div css={demoHeader}>
              <h3 css={demoTitle}>ClassNames</h3>
              <Badge tone="warning">Legacy</Badge>
            </div>
            <div css={stageStyles}>
              <BoxStyles>{(props) => <div {...props}>Caja con borde rojo</div>}</BoxStyles>
            </div>
            <p css={noteStyles}>
              <code css={apiName}>ClassNames</code> sigue funcionando, pero está deprecada. Para
              estilos atados a JSX usa <code css={apiName}>css</code> o{" "}
              <code css={apiName}>cssMap</code>.
            </p>
          </div>
        </Card>

        <Card>
          <div css={demoCard}>
            <div css={demoHeader}>
              <h3 css={demoTitle}>styled con prop dinámica</h3>
              <Badge tone="warning">Legacy</Badge>
            </div>
            <div css={stageStyles}>
              <div css={originalLayout}>
                <StyledButton color={secondary}>Styled button</StyledButton>
                <span css={noteStyles}>
                  El color viaja como CSS custom property generada en build time.
                </span>
              </div>
            </div>
            <p css={noteStyles}>
              <code css={apiName}>styled</code> también está deprecado. Prefiere{" "}
              <code css={apiName}>cssMap</code> para variantes o variables CSS con{" "}
              <code css={apiName}>style</code>.
            </p>
          </div>
        </Card>

        <Card>
          <div css={demoCard}>
            <div css={demoHeader}>
              <h3 css={demoTitle}>css prop</h3>
              <Badge tone="success">Moderno</Badge>
            </div>
            <div css={stageStyles}>
              <div css={originalLayout}>
                <div css={cssPropBox}>CSS prop</div>
              </div>
            </div>
            <p css={noteStyles}>
              Con <code css={apiName}>jsxImportSource</code> configurado,{" "}
              <code css={apiName}>css=&#123;css(&#123;...&#125;)&#125;</code> tipa los estilos y los
              convierte en clases atómicas en build time.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
