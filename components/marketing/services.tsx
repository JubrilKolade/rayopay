"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Smartphone, Wifi, Zap, Tv, Trophy, GraduationCap } from "lucide-react";
import { SectionHeading } from "./section-heading";

const SERVICES = [
  { icon: Smartphone, title: "Airtime", desc: "All networks, instant top-up", href: "/dashboard/airtime" },
  { icon: Wifi, title: "Data bundles", desc: "Cheap plans for every network", href: "/dashboard/data" },
  { icon: Zap, title: "Electricity", desc: "Prepaid & postpaid meters", href: "/dashboard/electricity" },
  { icon: Tv, title: "Cable TV", desc: "DStv, GOtv & StarTimes", href: "/dashboard/cable-tv" },
  { icon: Trophy, title: "Betting", desc: "Fund your betting wallet", href: "/dashboard/betting" },
  { icon: GraduationCap, title: "Education", desc: "WAEC, JAMB & more", href: "/dashboard/education" },
];

export function Services() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Pay for what matters, in one tap"
          description="From topping up your phone to settling utility bills, Rayopay covers the everyday payments you make most."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={s.href}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-teal/50 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-teal">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
