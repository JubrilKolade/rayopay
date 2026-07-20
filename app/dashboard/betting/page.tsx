import type { Metadata } from "next";
import { BettingForm } from "@/components/dashboard/services/betting-form";

export const metadata: Metadata = { title: "Fund Betting" };

export default function BettingPage() {
  return <BettingForm />;
}
