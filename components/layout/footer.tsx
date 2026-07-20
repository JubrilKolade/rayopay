import Link from "next/link";
import { AtSign, Globe, MessageCircle, Rss } from "lucide-react";
import { SITE } from "@/constants";
import { Logo } from "./logo";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Airtime & Data", href: "/dashboard/airtime" },
      { label: "Bill Payments", href: "/dashboard/electricity" },
      { label: "Wallet", href: "/dashboard/wallet" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
      { label: "Careers", href: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/faqs" },
      { label: "Terms of Service", href: "/faqs" },
      { label: "Security", href: "/faqs" },
    ],
  },
];

const SOCIALS = [
  { icon: MessageCircle, href: "#", label: "X" },
  { icon: AtSign, href: "#", label: "Instagram" },
  { icon: Globe, href: "#", label: "Website" },
  { icon: Rss, href: "#", label: "Blog" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              Fast, secure payments for everyone. Buy airtime and data, pay bills, and manage your
              money in one place.
            </p>
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-teal hover:text-teal"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-teal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.email} · {SITE.phone}</p>
        </div>
      </div>
    </footer>
  );
}
