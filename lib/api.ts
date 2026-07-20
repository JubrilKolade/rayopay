const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from "@/lib/roles";

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function getClientToken(): string | null {
  return getCookie(ACCESS_TOKEN_COOKIE);
}

export function setClientTokens(access: string, refresh: string) {
  document.cookie = `${ACCESS_TOKEN_COOKIE}=${encodeURIComponent(access)}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
  document.cookie = `${REFRESH_TOKEN_COOKIE}=${encodeURIComponent(refresh)}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
}

export function clearClientTokens() {
  document.cookie = `${ACCESS_TOKEN_COOKIE}=; path=/; max-age=0`;
  document.cookie = `${REFRESH_TOKEN_COOKIE}=; path=/; max-age=0`;
}

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, message: string, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

interface RequestOptions extends Omit<RequestInit, "method" | "body" | "headers"> {
  method?: string;
  body?: unknown;
  token?: string;
}

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, token, ...rest } = opts;

  const h: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    h["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: h,
    body: body ? JSON.stringify(body) : undefined,
    ...rest,
  });

  if (!res.ok) {
    let data: unknown;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    const detail = data && typeof data === "object" && "detail" in data
      ? String((data as { detail: unknown }).detail)
      : null;
    const msg = detail || `API error ${res.status}`;
    throw new ApiError(res.status, msg, data);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function clientFetch<T>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<T> {
  const token = getClientToken();
  if (!token) throw new ApiError(401, "Not authenticated");
  return request<T>(path, { ...opts, token });
}

// ── Token types ──────────────────────────────────────────────

export interface TokenPair {
  access: string;
  refresh: string;
}

// ── Auth API ─────────────────────────────────────────────────

export interface ApiUser {
  id: number;
  username: string;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  name: string;
  role: "ADMIN" | "USER";
  status: string;
  balance: string;
  airtime_limit: string;
  payment_gateway_limit: string;
  has_atm_access: boolean;
  has_web_access: boolean;
  has_app_access: boolean;
  date_joined: string;
  last_login: string | null;
}

export const authApi = {
  login(username: string, password: string) {
    return request<TokenPair>("/api/v1/auth/login/", {
      method: "POST",
      body: { username, password },
    });
  },

  register(data: { username: string; phone: string; email?: string; password: string }) {
    return request<TokenPair>("/api/v1/auth/register/", {
      method: "POST",
      body: data,
    });
  },

  me(token: string) {
    return request<ApiUser>("/api/v1/auth/me/", { token });
  },

  logout(refresh: string) {
    return request<TokenPair>("/api/v1/auth/logout/", {
      method: "POST",
      body: { refresh },
    });
  },

  refresh(refresh: string) {
    return request<{ access: string }>("/api/v1/auth/refresh/", {
      method: "POST",
      body: { refresh },
    });
  },

  updateProfile(token: string, data: { first_name?: string; last_name?: string; email?: string; phone?: string }) {
    return request<ApiUser>("/api/v1/auth/profile/", { method: "PATCH", body: data, token });
  },

  changePassword(token: string, data: { old_password: string; new_password: string }) {
    return request<unknown>("/api/v1/auth/password/", { method: "POST", body: data, token });
  },

  requestPasswordReset(email: string) {
    return request<{ email: string; username: string }>("/api/v1/auth/password-reset/", {
      method: "POST",
      body: { email },
    });
  },

  confirmPasswordReset(data: { uid: string; token: string; new_password: string }) {
    return request<unknown>("/api/v1/auth/password-reset/confirm/", {
      method: "POST",
      body: data,
    });
  },
};

// ── Wallet API ───────────────────────────────────────────────

export interface WalletBalance {
  balance: string;
}

export interface LedgerEntry {
  reference: string;
  amount: string;
  balance_before: string;
  balance_after: string;
  description: string;
  entry_type: string;
  created_at: string;
}

export const walletApi = {
  balance(token: string) {
    return request<WalletBalance>("/api/v1/wallet/balance/", { token });
  },

  ledger(token: string) {
    return request<LedgerEntry[]>("/api/v1/wallet/ledger/", { token });
  },

  deposit(token: string, amount: string) {
    return request<{ reference: string }>("/api/v1/payments/deposit/", {
      method: "POST",
      body: { amount },
      token,
    });
  },

  verifyDeposit(token: string) {
    return request<ApiTransaction>("/api/v1/payments/deposit/verify/", { token });
  },
};

// ── Transactions API ─────────────────────────────────────────

export interface ApiTransaction {
  id: number;
  amount: string;
  transaction_type: string;
  status: string;
  target: string;
  product_name: string;
  provider_reference: string | null;
  is_refunded: boolean;
  refunded_at: string | null;
  refund_reference: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiTransactionDetail extends ApiTransaction {
  provider_request: unknown;
  provider_response: unknown;
}

export const transactionsApi = {
  list(token: string) {
    return request<ApiTransaction[]>("/api/v1/transactions/", { token });
  },

  detail(token: string, id: number) {
    return request<ApiTransactionDetail>(`/api/v1/transactions/${id}/`, { token });
  },
};

// ── Products API ─────────────────────────────────────────────

export type ProductCategory = "AIRTIME" | "DATA" | "ELECTRICITY" | "CABLE" | "BROADBAND" | "EDUCATION";

export interface ApiProduct {
  id: number;
  name: string;
  category: ProductCategory;
  network: string | null;
  provider: string;
  provider_product_code: string;
  cost_price: string;
  selling_price: string;
  commission: string;
  margin: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  cashback_enabled: boolean;
  cashback_rate_percent: string | null;
  data_size: string | null;
  data_validity: string | null;
  created_at: string;
  updated_at: string;
}

export const productsApi = {
  list(token: string) {
    return request<ApiProduct[]>("/api/v1/products/", { token });
  },

  sync(token: string, data?: { dry_run?: boolean; apply_images?: boolean; deactivate_missing?: boolean }) {
    return request<{ [key: string]: unknown }>("/api/v1/products/sync/", {
      method: "POST",
      body: data ?? {},
      token,
    });
  },
};

// ── Providers API ─────────────────────────────────────────────

export interface ApiProvider {
  id: number;
  name: string;
  slug: string;
  base_url: string;
  timeout_seconds: number;
  status: "ACTIVE" | "INACTIVE" | "MAINTENANCE";
  supported_services: unknown;
  metadata: unknown;
  created_at: string;
  updated_at: string;
}

export const providersApi = {
  list(token: string) {
    return request<ApiProvider[]>("/api/v1/providers/", { token });
  },

  health(token: string) {
    return request<ApiProvider[]>("/api/v1/providers/health/", { token });
  },
};

// ── Buy API ──────────────────────────────────────────────────

export interface BuyResponse {
  id: number;
  status: string;
  [key: string]: unknown;
}

export const buyApi = {
  airtime(data: { product_id: number; phone: string }) {
    return clientFetch<BuyResponse>("/api/v1/buy/airtime/", { method: "POST", body: data });
  },

  data(data: { product_id: number; phone: string }) {
    return clientFetch<BuyResponse>("/api/v1/buy/data/", { method: "POST", body: data });
  },

  electricity(data: { product_id: number; meter_number: string; amount: string; meter_type: "prepaid" | "postpaid" }) {
    return clientFetch<BuyResponse>("/api/v1/buy/electricity/", { method: "POST", body: data });
  },

  cable(data: { product_id: number; smartcard_number: string; amount: string }) {
    return clientFetch<BuyResponse>("/api/v1/buy/cable/", { method: "POST", body: data });
  },

  broadband(data: { product_id: number; account_number: string; amount: string }) {
    return clientFetch<BuyResponse>("/api/v1/buy/broadband/", { method: "POST", body: data });
  },

  education(data: { product_id: number; exam_type: string; quantity?: number }) {
    return clientFetch<BuyResponse>("/api/v1/buy/education/", { method: "POST", body: data });
  },
};

// ── Admin API ────────────────────────────────────────────────

export interface AdminStats {
  [key: string]: unknown;
}

export const adminApi = {
  stats(token: string) {
    return request<AdminStats>("/api/v1/admin/stats/", { token });
  },

  analytics(token: string) {
    return request<unknown>("/api/v1/admin/analytics/", { token });
  },

  users(token: string) {
    return request<ApiUser[]>("/api/v1/admin/users/", { token });
  },

  transactions(token: string) {
    return request<ApiTransaction[]>("/api/v1/admin/transactions/", { token });
  },

  topProducts(token: string) {
    return request<unknown>("/api/v1/admin/top-products/", { token });
  },

  userDetail(token: string, userId: number) {
    return request<ApiUser>(`/api/v1/admin/users/${userId}/`, { token });
  },

  createUser(token: string, data: { username: string; phone: string; email?: string; password: string; role?: string }) {
    return request<ApiUser>("/api/v1/admin/users/create/", { method: "POST", body: data, token });
  },

  updateUser(token: string, userId: number, data: { first_name?: string; last_name?: string; email?: string; phone?: string; role?: string; is_active?: boolean }) {
    return request<ApiUser>(`/api/v1/admin/users/${userId}/update/`, { method: "PATCH", body: data, token });
  },

  deleteUser(token: string, userId: number) {
    return request<void>(`/api/v1/admin/users/${userId}/`, { method: "DELETE", token });
  },

  suspendUser(token: string, userId: number) {
    return request<ApiUser>(`/api/v1/admin/users/${userId}/suspend/`, { method: "POST", body: {}, token });
  },

  clearLogins(token: string, userId: number) {
    return request<ApiUser>(`/api/v1/admin/users/${userId}/clear-logins/`, { method: "POST", body: {}, token });
  },

  resetUserPassword(token: string, userId: number, newPassword: string) {
    return request<{ new_password: string }>(`/api/v1/admin/users/${userId}/reset-password/`, {
      method: "POST",
      body: { new_password: newPassword },
      token,
    });
  },

  resetUserPin(token: string, userId: number, newPin: string) {
    return request<{ new_pin: string }>(`/api/v1/admin/users/${userId}/reset-pin/`, {
      method: "POST",
      body: { new_pin: newPin },
      token,
    });
  },

  updateUserLimits(token: string, userId: number, data: { has_atm_access?: boolean; has_web_access?: boolean; has_app_access?: boolean; airtime_limit?: string; payment_gateway_limit?: string }) {
    return request<ApiUser>(`/api/v1/admin/users/${userId}/limits/`, { method: "PATCH", body: data, token });
  },

  walletTransaction(token: string, userId: number, data: { amount: string; action: "credit" | "debit"; description?: string }) {
    return request<{ amount: string; action: string; description: string }>(`/api/v1/admin/users/${userId}/wallet-transaction/`, {
      method: "POST",
      body: data,
      token,
    });
  },

  exportData(token: string, dataset: string) {
    return request<unknown>(`/api/v1/admin/export/${dataset}/`, { token });
  },
};
