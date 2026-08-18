import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { MissionStatement } from "@/components/home/MissionStatement";
import { HowItWorks } from "@/components/home/HowItWorks";
import { EligibilitySnapshot } from "@/components/home/EligibilitySnapshot";
import { SplitCTA } from "@/components/home/SplitCTA";
import { buildMetadata } from "@/lib/seo";
import { seoDefaults } from "@/data/config";

export const metadata: Metadata = buildMetadata({
  title: seoDefaults.defaultTitle,
  description: seoDefaults.defaultDescription,
  path: "/home",
});

export default function HomePage() {
  return (
    <main id="main-content">
      <HomeHero />
      <MissionStatement />
      <HowItWorks />
      <EligibilitySnapshot />
      <SplitCTA />
    </main>
  );
}
