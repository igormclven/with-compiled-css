"use client";

import { ClassNames } from "@compiled/react";
import type { ReactNode } from "react";
import { error } from "../../../lib/legacy-colors";

export function BoxStyles({ children }: { children: (props: { className: string }) => ReactNode }) {
  return (
    <ClassNames>
      {({ css }) =>
        children({
          className: css`
            display: flex;
            width: 120px;
            height: 120px;
            border: 1px solid ${error};
            padding: 8px;
            flex-direction: column;
            gap: 6px;
            border-radius: var(--radius-sm);
            background-color: var(--surface);
          `,
        })
      }
    </ClassNames>
  );
}
