"use client";

import { motion } from "framer-motion";
import { UserPlus, Wallet, Send } from "lucide-react";
import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    icon: UserPlus,
    title: "Create your account",
    description: "Sign up in under a minute with just your phone number and email. No paperwork.",
  },
  {
    icon: Wallet,
    title: "Fund your wallet",
    description: "Add money instantly with your card or bank transfer. Your balance is ready to spend.",
  },
  {
    icon: Send,
    title: "Pay anything",
    description: "Buy airtime, data or settle bills in a couple of taps. Get instant receipts every time.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-border bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Get started in three simple steps"
        />

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md">
                <s.icon className="h-7 w-7" />
              </div>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-wide text-teal">
                Step {i + 1}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
