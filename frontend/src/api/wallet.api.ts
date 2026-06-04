import { requestJson } from "./client";
import type { WalletOverview } from "./types";

export function fetchWalletOverview(address: string): Promise<WalletOverview> {
  return requestJson<WalletOverview>(`/wallet/${encodeURIComponent(address)}`);
}
