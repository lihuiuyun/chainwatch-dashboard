import { ethers } from "ethers";
import { httpProvider, type TransactionProvider } from "./chain.service.js";
import type { TransactionStatus } from "../types/api.js";
import { isTransactionHash } from "../utils/validation.js";

export async function getTransactionStatus(
  hash: string,
  provider: TransactionProvider = httpProvider
): Promise<TransactionStatus> {
  if (!isTransactionHash(hash)) {
    throw new Error("Invalid transaction hash");
  }

  const queriedAt = new Date().toISOString();
  const [transaction, receipt] = await Promise.all([
    provider.getTransaction(hash),
    provider.getTransactionReceipt(hash)
  ]);

  if (!transaction && !receipt) {
    return {
      hash,
      status: "not_found",
      queriedAt
    };
  }

  if (transaction && !receipt) {
    return {
      hash,
      status: "pending",
      from: transaction.from,
      to: transaction.to ?? null,
      valueEth: ethers.formatEther(transaction.value),
      queriedAt
    };
  }

  return {
    hash,
    status: receipt?.status === 1 ? "success" : "failed",
    blockNumber: receipt?.blockNumber,
    gasUsed: receipt?.gasUsed?.toString(),
    from: transaction?.from,
    to: transaction?.to ?? undefined,
    valueEth: transaction ? ethers.formatEther(transaction.value) : undefined,
    queriedAt
  };
}
