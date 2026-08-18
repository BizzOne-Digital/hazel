import type { Metadata } from "next";
import {
  TestimonialsHero,
  TestimonialsList,
  AbstractReliefSequence,
} from "@/components/testimonials/TestimonialsSections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Stories of Relief",
  description:
    "Community stories from Operation Air Ministry will be shared here with permission. Contact us to share your experience.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <main id="main-content">
      <TestimonialsHero />
      <TestimonialsList />
      <AbstractReliefSequence />
    </main>
  );
}
