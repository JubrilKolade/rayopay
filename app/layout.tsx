import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Rayopay — Fast, secure bill payments & wallet",
    template: "%s · Rayopay",
  },
  description:
    "Rayopay lets you buy airtime and data, pay utility bills, fund your wallet, and manage every transaction in one fast, secure place.",
  keywords: [
    "Rayopay",
    "airtime",
    "data bundles",
    "bill payments",
    "wallet",
    "fintech",
    "electricity",
    "cable tv",
  ],
  authors: [{ name: "Rayopay" }],
  openGraph: {
    title: "Rayopay — Fast, secure bill payments & wallet",
    description:
      "Buy airtime and data, pay bills, and manage your money in one premium fintech experience.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1420" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{ className: "rounded-xl" }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
