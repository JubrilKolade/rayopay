import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING } from "@/data/marketing";
import { SectionHeading } from "@/components/marketing/section-heading";
import { CtaSection } from "@/components/marketing/cta";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing. Start free and upgrade for lower fees and richer insights.",
};

export default function PricingPage() {
  return (
    <>
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple pricing that scales with you"
            description="Start free, forever. Upgrade any time for lower fees, deeper insights and higher limits."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRICING.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "relative flex flex-col rounded-3xl border p-8",
                  tier.highlighted
                    ? "border-teal bg-card shadow-lg ring-1 ring-teal/30"
                    : "border-border bg-card"
                )}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-bold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-foreground">{tier.price}</span>
                  <span className="text-sm text-muted-foreground">/ {tier.period}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                        <Check className="h-3 w-3" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.highlighted ? "accent" : "outline"}
                  size="lg"
                  asChild
                  className="mt-8 w-full"
                >
                  <Link href="/register">{tier.cta}</Link>
                </Button>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            All plans include instant delivery, automatic refunds and bank-grade security.
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
