import { Hero } from "@/components/marketing/hero";
import { StatsStrip } from "@/components/marketing/stats-strip";
import { Features } from "@/components/marketing/features";
import { Services } from "@/components/marketing/services";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Testimonials } from "@/components/marketing/testimonials";
import { CtaSection } from "@/components/marketing/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <Features />
      <Services />
      <HowItWorks />
      <Testimonials />
      <CtaSection />
    </>
  );
}
