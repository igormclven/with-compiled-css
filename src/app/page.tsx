import type { Metadata } from "next";
import { ExploreCards } from "@/components/home/explore-cards";
import { HomeHero } from "@/components/home/home-hero";
import { OriginalDemos } from "@/components/home/original-demos";
import { SsrProof } from "@/components/home/ssr-proof";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "Inicio",
};

export default function HomePage() {
  return (
    <PageContainer>
      <HomeHero />
      <OriginalDemos />
      <ExploreCards />
      <SsrProof />
    </PageContainer>
  );
}
