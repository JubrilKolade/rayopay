"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatNaira } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
        <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-yellow/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="flex h-2 w-2 rounded-full bg-teal" />
            Trusted by 250,000+ Nigerians
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Pay bills and manage money,{" "}
            <span className="text-brand-gradient">all in one place</span>
          </h1>

          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Buy airtime and data, pay for electricity, cable TV and more. Fund your wallet and track
            every transaction with a fast, secure experience built for Nigeria.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="accent" size="lg" asChild>
              <Link href="/register">
                Get started free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/dashboard">View live demo</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-teal" /> Bank-grade security
            </span>
            <span className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-teal" /> Instant delivery
            </span>
            <span className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-teal" /> Auto refunds
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="rounded-3xl border border-border bg-card p-5 shadow-xl">
            <div className="relative overflow-hidden rounded-2xl bg-brand-gradient p-5 text-white">
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
              <p className="text-xs text-white/70">Wallet balance</p>
              <p className="mt-1 text-3xl font-bold">{formatNaira(184250.75)}</p>
              <div className="mt-4 flex gap-2">
                <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium">Fund</span>
                <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium">Send</span>
                <span className="rounded-lg bg-yellow px-3 py-1.5 text-xs font-bold text-navy">
                  Pay bill
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {[
                { label: "MTN Airtime", sub: "0803 ••• 4567", amt: "-₦1,000", tone: "text-foreground" },
                { label: "Wallet funding", sub: "Card •• 4821", amt: "+₦50,000", tone: "text-success" },
                { label: "IKEDC Electricity", sub: "Prepaid meter", amt: "-₦8,500", tone: "text-foreground" },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-full bg-muted" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{r.label}</p>
                      <p className="text-xs text-muted-foreground">{r.sub}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-semibold ${r.tone}`}>{r.amt}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border bg-card p-3 shadow-lg sm:block"
          >
            <p className="text-xs text-muted-foreground">This month</p>
            <p className="text-sm font-bold text-foreground">142 payments</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
