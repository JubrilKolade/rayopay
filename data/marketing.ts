import type { FaqItem, PricingTier, Testimonial } from "@/types";

export const FAQS: FaqItem[] = [
  {
    question: "Is Rayopay free to use?",
    answer:
      "Creating a Rayopay account and funding your wallet is completely free. We charge small, transparent fees only on certain bill payments, always shown before you confirm.",
  },
  {
    question: "How fast are transactions processed?",
    answer:
      "Most airtime, data and bill payments are delivered instantly. In rare cases where a provider is slow, we keep you updated and auto-refund failed transactions to your wallet.",
  },
  {
    question: "How secure is my money and data?",
    answer:
      "We use bank-grade encryption, a transaction PIN, and optional biometric login. Your wallet balance is held with licensed partners and every action is logged for your security.",
  },
  {
    question: "Which services can I pay for?",
    answer:
      "Airtime, data bundles, electricity, cable TV (DStv, GOtv, StarTimes), betting wallets, and education payments like WAEC and JAMB — all from one dashboard.",
  },
  {
    question: "Can I earn money by referring friends?",
    answer:
      "Yes. Share your referral code and earn a bonus each time a friend joins and completes their first transaction. Track your earnings in the Referrals section.",
  },
  {
    question: "What if a transaction fails?",
    answer:
      "Failed transactions are automatically reversed to your wallet, usually within minutes. You can always view the status and receipt of every transaction in your history.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Blessing A.",
    role: "Student, UNILAG",
    initials: "BA",
    quote:
      "I buy data for the whole semester on Rayopay. It's genuinely the fastest app I've used and the receipts make it easy to track my spending.",
  },
  {
    name: "Kunle O.",
    role: "Small business owner",
    initials: "KO",
    quote:
      "Paying my shop's electricity and my staff's airtime used to take forever. Now it's two taps and done. The wallet keeps everything in one place.",
  },
  {
    name: "Aisha M.",
    role: "Freelance designer",
    initials: "AM",
    quote:
      "The dashboard analytics actually help me budget. I can see exactly where my money goes each month, and dark mode is easy on the eyes at night.",
  },
  {
    name: "David E.",
    role: "Remote engineer",
    initials: "DE",
    quote:
      "Refunds on failed transactions are instant, which built my trust immediately. Rayopay feels premium without being complicated.",
  },
];

export const PRICING: PricingTier[] = [
  {
    name: "Starter",
    price: "₦0",
    period: "forever",
    description: "Everything you need to pay bills and manage a personal wallet.",
    features: [
      "Unlimited airtime & data",
      "Wallet funding & withdrawal",
      "Standard transaction fees",
      "Email support",
      "Transaction history & receipts",
    ],
    cta: "Get started free",
  },
  {
    name: "Plus",
    price: "₦1,500",
    period: "per month",
    description: "Lower fees and richer insights for frequent users.",
    highlighted: true,
    features: [
      "Everything in Starter",
      "30% lower transaction fees",
      "Advanced spending analytics",
      "Priority support",
      "Scheduled & recurring payments",
      "Higher wallet limits",
    ],
    cta: "Start 14-day trial",
  },
  {
    name: "Business",
    price: "₦6,000",
    period: "per month",
    description: "Built for small businesses managing bills at scale.",
    features: [
      "Everything in Plus",
      "Bulk airtime & data purchase",
      "Team members & roles",
      "Dedicated account manager",
      "API access (coming soon)",
      "Custom invoices & exports",
    ],
    cta: "Contact sales",
  },
];
