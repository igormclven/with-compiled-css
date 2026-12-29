"use client";

import { css } from "@compiled/react";
import { ButtonShowcase } from "@/components/showcase/button-showcase";
import { DialogShowcase } from "@/components/showcase/dialog-showcase";
import { FeedbackShowcase } from "@/components/showcase/feedback-showcase";
import { FormShowcase } from "@/components/showcase/form-showcase";
import { LegacyCompare } from "@/components/showcase/legacy-compare";
import { TabsShowcase } from "@/components/showcase/tabs-showcase";

const showcaseStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "56px",
  "@media (min-width: 768px)": {
    gap: "72px",
  },
});

export function ComponentShowcase() {
  return (
    <div css={showcaseStack}>
      <ButtonShowcase />
      <FormShowcase />
      <TabsShowcase />
      <DialogShowcase />
      <FeedbackShowcase />
      <LegacyCompare />
    </div>
  );
}
