import type { NotificationItem } from "@/types";

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "Transaction successful",
    message: "Your MTN airtime purchase of ₦2,000 was successful.",
    date: "2026-07-19T09:12:00Z",
    read: false,
    category: "transaction",
  },
  {
    id: "n2",
    title: "Weekend cashback is here 🎉",
    message: "Get 3% cashback on all data purchases this weekend.",
    date: "2026-07-19T07:00:00Z",
    read: false,
    category: "promo",
  },
  {
    id: "n3",
    title: "New login detected",
    message: "A new sign-in from Lagos, NG on Chrome. Was this you?",
    date: "2026-07-18T22:31:00Z",
    read: false,
    category: "security",
  },
  {
    id: "n4",
    title: "Wallet funded",
    message: "₦50,000 has been added to your wallet via Paystack.",
    date: "2026-07-18T16:45:00Z",
    read: true,
    category: "transaction",
  },
  {
    id: "n5",
    title: "Scheduled maintenance",
    message: "Rayopay will undergo brief maintenance on Sunday, 2:00–3:00 AM.",
    date: "2026-07-17T10:00:00Z",
    read: true,
    category: "system",
  },
  {
    id: "n6",
    title: "You earned a referral bonus",
    message: "Chidi J. joined with your code. ₦500 added to your wallet.",
    date: "2026-07-15T13:05:00Z",
    read: true,
    category: "transaction",
  },
];
