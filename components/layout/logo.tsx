import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  showText = true,
}: {
  className?: string;
  href?: string;
  showText?: boolean;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2", className)} aria-label="Rayopay home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-base font-black text-white shadow-sm">
        R
      </span>
      {showText && (
        <span className="text-lg font-bold tracking-tight text-foreground">
          Rayo<span className="text-teal">pay</span>
        </span>
      )}
    </Link>
  );
}
