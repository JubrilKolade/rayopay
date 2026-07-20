import type {
  ProviderShare,
  RevenuePoint,
  ServiceUsage,
} from "@/types";

/** Platform revenue (fees earned) vs total volume processed, last 6 months. */
export const REVENUE_TREND: RevenuePoint[] = [
  { month: "Feb", revenue: 1_240_000, volume: 48_500_000 },
  { month: "Mar", revenue: 1_510_000, volume: 57_200_000 },
  { month: "Apr", revenue: 1_385_000, volume: 52_800_000 },
  { month: "May", revenue: 1_820_000, volume: 68_400_000 },
  { month: "Jun", revenue: 1_675_000, volume: 61_900_000 },
  { month: "Jul", revenue: 2_140_000, volume: 79_300_000 },
];

/** Transaction count and volume per service line. */
export const SERVICE_USAGE: ServiceUsage[] = [
  { name: "Data", transactions: 18420, volume: 24_800_000, color: "#2A9D8F" },
  { name: "Airtime", transactions: 15230, volume: 12_100_000, color: "#F4B400" },
  { name: "Electricity", transactions: 8910, volume: 21_500_000, color: "#0D1B2A" },
  { name: "Cable TV", transactions: 6340, volume: 14_200_000, color: "#E9D8B6" },
  { name: "Betting", transactions: 4120, volume: 5_600_000, color: "#6366F1" },
  { name: "Education", transactions: 1980, volume: 1_100_000, color: "#EC4899" },
];

/** Share of transactions by upstream provider. */
export const PROVIDER_SHARE: ProviderShare[] = [
  { name: "MTN", value: 38, color: "#F4B400" },
  { name: "Airtel", value: 24, color: "#E63946" },
  { name: "Glo", value: 19, color: "#2A9D8F" },
  { name: "9mobile", value: 12, color: "#0D1B2A" },
  { name: "Others", value: 7, color: "#94A3B8" },
];
