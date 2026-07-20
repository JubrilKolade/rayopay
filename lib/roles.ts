import type { UserRole } from "@/types";

export const ACCESS_TOKEN_COOKIE = "rayopay_access";
export const REFRESH_TOKEN_COOKIE = "rayopay_refresh";

export const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function parseRole(value: string | null | undefined): UserRole {
  return value === "ADMIN" ? "admin" : "user";
}

export function isAdminRole(role: string | null | undefined): boolean {
  return role === "ADMIN";
}
