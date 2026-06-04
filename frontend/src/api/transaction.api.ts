import { requestJson } from "./client";
import type { TransactionStatus } from "./types";

export function fetchTransactionStatus(hash: string): Promise<TransactionStatus> {
  return requestJson<TransactionStatus>(`/transactions/${encodeURIComponent(hash)}`);
}
