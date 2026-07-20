"use client";

import type { Provider } from "@/types";
import { cn } from "@/lib/utils";

export function ProviderPicker({
  providers,
  value,
  onChange,
  columns = 4,
}: {
  providers: Provider[];
  value: string;
  onChange: (id: string) => void;
  columns?: 3 | 4 | 5;
}) {
  return (
    <div
      className={cn(
        "grid gap-3",
        columns === 3 && "grid-cols-3",
        columns === 4 && "grid-cols-2 sm:grid-cols-4",
        columns === 5 && "grid-cols-3 sm:grid-cols-5"
      )}
    >
      {providers.map((p) => {
        const active = value === p.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all",
              active
                ? "border-teal ring-2 ring-teal/30"
                : "border-border hover:border-teal/40"
            )}
          >
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold",
                p.color
              )}
            >
              {p.short}
            </span>
            <span className="line-clamp-1 text-xs font-medium text-foreground">{p.name}</span>
          </button>
        );
      })}
    </div>
  );
}
