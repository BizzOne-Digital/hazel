import type { Metadata } from "next";
import { organization } from "@/data/config";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Welcome",
  description: `A cinematic introduction to Operation Air Ministry — bringing cooling relief to qualifying seniors in ${organization.location}.`,
  path: "/",
});

export default function IntroPage() {
  return <CinematicIntro />;
}
