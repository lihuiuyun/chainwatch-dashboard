import { ethers } from "ethers";
import { env } from "../config/env.js";
import type { NetworkInfo } from "../types/api.js";

export type WalletProvider = {
  getBalance(address: string): Promise<bigint>;
  getNetwork(): Promise<{ name: string; chainId: bigint | number }>;
  getBlockNumber(): Promise<number>;
};

export type TransactionProvider = {
  getTransaction(hash: string): Promise<{
    from: string;
    to?: string | null;
    value: bigint;
  } | null>;
  getTransactionReceipt(hash: string): Promise<{
    status?: number | null;
    blockNumber?: number;
    gasUsed?: bigint;
  } | null>;
};

export type ChainProvider = WalletProvider & TransactionProvider;

export function createHttpProvider(url = env.rpcHttpUrl): ethers.JsonRpcProvider {
  return new ethers.JsonRpcProvider(url);
}

export const httpProvider = createHttpProvider();

export async function getNetworkInfo(
  provider: WalletProvider = httpProvider
): Promise<NetworkInfo> {
  const [network, latestBlock] = await Promise.all([
    provider.getNetwork(),
    provider.getBlockNumber()
  ]);

  return {
    name: network.name,
    chainId: Number(network.chainId),
    latestBlock
  };
}
