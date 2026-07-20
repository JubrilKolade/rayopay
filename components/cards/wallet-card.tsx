"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, EyeOff, Plus, Send, ArrowDownToLine } from "lucide-react";
import { formatNaira } from "@/lib/utils";

interface WalletCardProps {
  balance?: number;
}

export function WalletCard({ balance = 0 }: WalletCardProps) {
  const [hidden, setHidden] = React.useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-brand-gradient p-6 text-white shadow-lg">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-teal/30 blur-2xl" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/70">Wallet balance</p>
            <div className="mt-1 flex items-center gap-3">
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                {hidden ? "₦ • • • • • •" : formatNaira(balance)}
              </p>
              <button
                onClick={() => setHidden((v) => !v)}
                aria-label={hidden ? "Show balance" : "Hide balance"}
                className="text-white/70 transition-colors hover:text-white"
              >
                {hidden ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          <Link
            href="/dashboard/wallet?action=fund"
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white/10 py-3 text-xs font-medium backdrop-blur transition-colors hover:bg-white/20"
          >
            <Plus className="h-5 w-5" />
            Fund
          </Link>
          <Link
            href="/dashboard/wallet?action=send"
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white/10 py-3 text-xs font-medium backdrop-blur transition-colors hover:bg-white/20"
          >
            <Send className="h-5 w-5" />
            Send
          </Link>
          <Link
            href="/dashboard/wallet?action=withdraw"
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white/10 py-3 text-xs font-medium backdrop-blur transition-colors hover:bg-white/20"
          >
            <ArrowDownToLine className="h-5 w-5" />
            Withdraw
          </Link>
        </div>
      </div>
    </div>
  );
}
