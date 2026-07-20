"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { authApi, ApiError } from "@/lib/api";

const schema = z.object({
  new_password: z.string().min(6, "Password must be at least 6 characters"),
  confirm_password: z.string(),
}).refine((d) => d.new_password === d.confirm_password, {
  message: "Passwords don't match",
  path: ["confirm_password"],
});

type FormValues = z.infer<typeof schema>;

export default function ResetPasswordConfirmPage() {
  const searchParams = useSearchParams();
  const uid = searchParams.get("uid") ?? "";
  const token = searchParams.get("token") ?? "";
  const [done, setDone] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    if (!uid || !token) {
      setError("root", { message: "Invalid or expired reset link." });
      return;
    }
    try {
      await authApi.confirmPasswordReset({ uid, token, new_password: data.new_password });
      setDone(true);
      toast.success("Password reset successful");
    } catch (e) {
      if (e instanceof ApiError) {
        setError("root", { message: e.message });
      } else {
        setError("root", { message: "Network error. Please try again." });
      }
    }
  };

  if (!uid || !token) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
          <KeyRound className="h-7 w-7" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-foreground">Invalid link</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This password reset link is invalid or has expired. Please request a new one.
        </p>
        <Button variant="accent" size="lg" asChild className="mt-8 w-full">
          <Link href="/reset-password">Request new link</Link>
        </Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/12 text-success">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-foreground">Password updated</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your password has been reset successfully. You can now log in with your new password.
        </p>
        <Button variant="accent" size="lg" asChild className="mt-8 w-full">
          <Link href="/login">
            <ArrowLeft className="h-4 w-4" /> Log in
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Set new password</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your new password below.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {errors.root && (
          <div className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {errors.root.message}
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="new_password">New password</Label>
          <PasswordInput
            id="new_password"
            placeholder="••••••••"
            autoComplete="new-password"
            {...register("new_password")}
            aria-invalid={!!errors.new_password}
          />
          {errors.new_password && <p className="text-xs text-destructive">{errors.new_password.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm_password">Confirm password</Label>
          <PasswordInput
            id="confirm_password"
            placeholder="••••••••"
            autoComplete="new-password"
            {...register("confirm_password")}
            aria-invalid={!!errors.confirm_password}
          />
          {errors.confirm_password && <p className="text-xs text-destructive">{errors.confirm_password.message}</p>}
        </div>

        <Button type="submit" variant="accent" size="lg" loading={isSubmitting} className="w-full">
          Reset password
        </Button>
      </form>
    </div>
  );
}
