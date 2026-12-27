/**
 * Local settings, monthly free counter, and optional SnapApp Pro license check
 * for SnapApp Markup in VS Code.
 *
 * Privacy contract:
 * - Zero screenshots, filenames, workspace paths, or source code ever leave the machine.
 * - The only optional network request is POST https://snapapp.im/api/vscode/account with
 *   a randomly generated per-machine UUID and 256-bit secret to check optional SnapApp Pro
 *   status and fetch current pricing. If offline, the extension keeps working 100% locally.
 */
import crypto from "node:crypto";

export const ACCOUNT_URL = "https://snapapp.im/api/vscode/account";
export const DEFAULT_FREE_LIMIT = 10;

export interface StoredState {
  deviceId: string;
  deviceSecret: string;
  proCached: boolean;
  monthlyUsage: Record<string, string[]>;
}

export interface AccountState {
  pro: boolean;
  used: number;
  limit: number;
  prices: {
    currency: string;
    month: number;
    year: number;
    once: number;
    dealCode?: string | null;
    dealEnds?: string | null;
  };
  buy: string;
  code: string;
  offline: boolean;
}

export function monthKey(now = new Date()): string {
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function createDefaultState(): StoredState {
  return {
    deviceId: crypto.randomUUID(),
    deviceSecret: crypto.randomBytes(32).toString("hex"),
    proCached: false,
    monthlyUsage: {},
  };
}

export function normalizeState(raw: unknown): StoredState {
  const defaults = createDefaultState();
  if (!raw || typeof raw !== "object") return defaults;
  const data = raw as Partial<StoredState>;
  const deviceId =
    typeof data.deviceId === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(data.deviceId)
      ? data.deviceId
      : defaults.deviceId;
  const deviceSecret =
    typeof data.deviceSecret === "string" && /^[0-9a-f]{64,}$/i.test(data.deviceSecret)
      ? data.deviceSecret
      : defaults.deviceSecret;
  return {
    deviceId,
    deviceSecret,
    proCached: Boolean(data.proCached),
    monthlyUsage:
      data.monthlyUsage && typeof data.monthlyUsage === "object" ? data.monthlyUsage : {},
  };
}

export function getUsedCount(state: StoredState, now = new Date()): number {
  const list = state.monthlyUsage[monthKey(now)];
  return Array.isArray(list) ? list.length : 0;
}

export function canExportFree(state: StoredState, fingerprint: string, limit = DEFAULT_FREE_LIMIT, now = new Date()): boolean {
  if (state.proCached) return true;
  const list = state.monthlyUsage[monthKey(now)];
  if (!Array.isArray(list)) return true;
  if (list.includes(fingerprint)) return true;
  return list.length < limit;
}

export function recordMonthlyExport(state: StoredState, fingerprint: string, now = new Date()): number {
  const key = monthKey(now);
  const current = Array.isArray(state.monthlyUsage[key]) ? [...state.monthlyUsage[key]] : [];
  if (!current.includes(fingerprint)) {
    current.push(fingerprint);
  }
  state.monthlyUsage = { [key]: current.slice(-200) };
  return current.length;
}

export function fingerprintBytes(bytes: Uint8Array): string {
  return crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 16);
}

export function formatPricesLine(prices: AccountState["prices"]): string {
  const deal = prices.dealCode ? ` (${prices.dealCode})` : "";
  return `$${prices.month.toFixed(2)}/mo · $${prices.year.toFixed(2)}/yr · $${prices.once.toFixed(2)} once${deal}`;
}

export async function fetchAccountState(
  state: StoredState,
  saved = false,
): Promise<AccountState> {
  const used = getUsedCount(state);
  const fallback: AccountState = {
    pro: state.proCached,
    used,
    limit: DEFAULT_FREE_LIMIT,
    prices: { currency: "USD", month: 1.99, year: 9.99, once: 19.99 },
    buy: "https://snapapp.im/vscode#buy",
    code: "",
    offline: true,
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(ACCOUNT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        device: state.deviceId,
        secret: state.deviceSecret,
        saved,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    const data = (await res.json()) as {
      pro?: boolean;
      limit?: number;
      prices?: AccountState["prices"];
      buy?: string;
      code?: string;
    };
    const pro = Boolean(data.pro);
    state.proCached = pro;
    return {
      pro,
      used,
      limit: typeof data.limit === "number" ? data.limit : DEFAULT_FREE_LIMIT,
      prices: data.prices ?? fallback.prices,
      buy: typeof data.buy === "string" && data.buy ? data.buy : fallback.buy,
      code: typeof data.code === "string" ? data.code : "",
      offline: false,
    };
  } catch {
    return fallback;
  }
}
