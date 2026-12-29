import type { ReactNode } from "react";
import { LabProvider } from "@/components/lab/lab-provider";

export function TestProviders({ children }: { children: ReactNode }) {
  return <LabProvider>{children}</LabProvider>;
}
