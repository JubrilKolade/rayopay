"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value?: string;
  onChange?: (value: string) => void;
  dialCode?: string;
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ className, value, onChange, dialCode = "+234", ...props }, ref) => {
    return (
      <div
        className={cn(
          "flex h-11 w-full items-center rounded-xl border border-input bg-card shadow-sm transition-colors focus-within:ring-2 focus-within:ring-ring",
          className
        )}
      >
        <span className="flex h-full items-center gap-1 border-r border-border px-3 text-sm font-medium text-muted-foreground">
          🇳🇬 {dialCode}
        </span>
        <input
          ref={ref}
          type="tel"
          inputMode="tel"
          value={value}
          onChange={(e) => onChange?.(e.target.value.replace(/[^\d\s]/g, ""))}
          placeholder="803 123 4567"
          className="h-full flex-1 rounded-r-xl bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          {...props}
        />
      </div>
    );
  }
);
PhoneInput.displayName = "PhoneInput";
