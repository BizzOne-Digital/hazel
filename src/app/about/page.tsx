import type { Metadata } from "next";
import { organization } from "@/data/config";
import {
  AboutHero,
  AboutMission,
  WhyItMatters,
  ValuesSection,
  VolunteerStory,
} from "@/components/about/AboutSections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: `Learn how Operation Air Ministry volunteers source, provide, deliver and install air-conditioning units free of charge for qualifying seniors in ${organization.location}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content">
      <AboutHero />
      <AboutMission />
      <WhyItMatters />
      <ValuesSection />
      <VolunteerStory />
    </main>
  );
}
