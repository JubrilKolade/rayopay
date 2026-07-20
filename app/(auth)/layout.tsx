import Link from "next/link";
import { ShieldCheck, Zap, Wallet } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-brand-gradient p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 right-0 h-72 w-72 rounded-full bg-yellow/20 blur-3xl" />

        <Logo href="/" className="relative [&_span:last-child]:text-white" />

        <div className="relative max-w-md">
          <h2 className="text-3xl font-bold leading-tight">
            Payments made fast, secure and simple.
          </h2>
          <p className="mt-4 text-white/80">
            Join over 250,000 Nigerians who pay bills, buy airtime and manage their money with
            Rayopay.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              { icon: Zap, text: "Instant airtime, data and bill payments" },
              { icon: ShieldCheck, text: "Bank-grade security and transaction PINs" },
              { icon: Wallet, text: "One wallet for everything, with auto refunds" },
            ].map((f) => (
              <li key={f.text} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <f.icon className="h-5 w-5" />
                </span>
                <span className="text-sm text-white/90">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/60">© {new Date().getFullYear()} Rayopay</p>
      </div>

      {/* Form panel */}
      <div className="relative flex flex-col">
        <div className="flex items-center justify-between p-6">
          <Logo href="/" className="lg:hidden" />
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center px-4 pb-12 sm:px-6">
          <div className="w-full max-w-md">{children}</div>
        </div>
        <p className="p-6 text-center text-xs text-muted-foreground">
          By continuing you agree to our{" "}
          <Link href="/faqs" className="text-teal hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/faqs" className="text-teal hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
