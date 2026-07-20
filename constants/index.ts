import {
  LayoutDashboard,
  Wallet,
  Smartphone,
  Wifi,
  Zap,
  Tv,
  Trophy,
  GraduationCap,
  Globe,
  Receipt,
  Users,
  Bell,
  User,
  Settings,
  Send,
  BarChart3,
  Server,
  UserCog,
  Download,
} from "lucide-react";
import type { NavItem, QuickAction } from "@/types";

export const SITE = {
  name: "Rayopay",
  tagline: "Fast, secure payments for everyone",
  email: "hello@rayopay.com",
  phone: "+234 800 000 0000",
  address: "12 Marina Road, Lagos, Nigeria",
};

export const MARKETING_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const DASHBOARD_NAV: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Wallet", href: "/dashboard/wallet", icon: Wallet },
  { label: "Airtime", href: "/dashboard/airtime", icon: Smartphone },
  { label: "Data", href: "/dashboard/data", icon: Wifi },
  { label: "Electricity", href: "/dashboard/electricity", icon: Zap },
  { label: "Cable TV", href: "/dashboard/cable-tv", icon: Tv },
  { label: "Broadband", href: "/dashboard/broadband", icon: Globe },
  { label: "Betting", href: "/dashboard/betting", icon: Trophy },
  { label: "Education", href: "/dashboard/education", icon: GraduationCap },
  { label: "Transactions", href: "/dashboard/transactions", icon: Receipt },
  { label: "Analytics", href: "/dashboard/admin", icon: BarChart3, adminOnly: true },
  { label: "Users", href: "/dashboard/admin/users", icon: UserCog, adminOnly: true },
  { label: "Providers", href: "/dashboard/admin/providers", icon: Server, adminOnly: true },
  { label: "Export", href: "/dashboard/admin/export", icon: Download, adminOnly: true },
  { label: "Referrals", href: "/dashboard/referrals", icon: Users },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export const QUICK_ACTIONS: QuickAction[] = [
  { label: "Airtime", href: "/dashboard/airtime", icon: Smartphone, color: "text-teal" },
  { label: "Data", href: "/dashboard/data", icon: Wifi, color: "text-yellow" },
  { label: "Electricity", href: "/dashboard/electricity", icon: Zap, color: "text-teal" },
  { label: "Cable TV", href: "/dashboard/cable-tv", icon: Tv, color: "text-yellow" },
  { label: "Broadband", href: "/dashboard/broadband", icon: Globe, color: "text-teal" },
  { label: "Betting", href: "/dashboard/betting", icon: Trophy, color: "text-teal" },
  { label: "Send", href: "/dashboard/wallet", icon: Send, color: "text-yellow" },
];

export const AIRTIME_PRESETS = [100, 200, 500, 1000, 2000, 5000];
export const FUNDING_PRESETS = [1000, 2000, 5000, 10000, 20000, 50000];
