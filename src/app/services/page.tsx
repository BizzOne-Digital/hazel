import type { Metadata } from "next";
import {
  ServicesHero,
  AssistanceProvided,
  EligibilityBlock,
  RequestTimeline,
  NonprofitNote,
} from "@/components/services/ServicesSections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How We Help",
  description:
    "See how Operation Air Ministry assists qualifying seniors — from eligibility review to delivery and installation of an air-conditioning unit.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main-content">
      <ServicesHero />
      <AssistanceProvided />
      <EligibilityBlock />
      <RequestTimeline />
      <NonprofitNote />
    </main>
  );
}
