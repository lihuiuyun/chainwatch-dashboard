import { ethers } from "ethers";
import { getNetworkInfo, httpProvider, type WalletProvider } from "./chain.service.js";
import type { WalletOverview } from "../types/api.js";
import { normalizeAddressInput } from "../utils/validation.js";

export async function getWalletOverview(
  address: string,
  provider: WalletProvider = httpProvider
): Promise<WalletOverview> {
  const normalizedAddress = normalizeAddressInput(address);
  const isValid = ethers.isAddress(normalizedAddress);
  const queriedAt = new Date().toISOString();

  if (!isValid) {
    return {
      address: normalizedAddress,
      isValid: false,
      balanceEth: null,
      network: null,
      latestBlock: null,
      queriedAt
    };
  }

  const [balance, network] = await Promise.all([
    provider.getBalance(normalizedAddress),
    getNetworkInfo(provider)
  ]);

  return {
    address: normalizedAddress,
    isValid: true,
    balanceEth: ethers.formatEther(balance),
    network: {
      name: network.name,
      chainId: network.chainId
    },
    latestBlock: network.latestBlock,
    queriedAt
  };
}
