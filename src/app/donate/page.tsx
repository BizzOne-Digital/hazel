import type { Metadata } from "next";
import {
  DonateGiving,
  DonateHero,
  DonateImpact,
  DonateOtherWays,
} from "@/components/donate/DonateSections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Donate",
  description:
    "Support Operation Air Ministry with a PayPal donation. Your gift helps qualifying seniors in Liberty County receive a working air-conditioning unit at no cost to them.",
  path: "/donate",
});

export default function DonatePage() {
  return (
    <main id="main-content">
      <DonateHero />
      <DonateGiving />
      <DonateImpact />
      <DonateOtherWays />
    </main>
  );
}
