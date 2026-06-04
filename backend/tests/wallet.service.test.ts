import { describe, expect, it } from "vitest";
import { parseEther } from "ethers";
import { getWalletOverview } from "../src/services/wallet.service.js";

describe("getWalletOverview", () => {
  it("returns an invalid response without calling the provider for malformed addresses", async () => {
    let providerCalled = false;
    const provider = {
      async getBalance() {
        providerCalled = true;
        return 0n;
      },
      async getNetwork() {
        providerCalled = true;
        return { name: "sepolia", chainId: 11155111n };
      },
      async getBlockNumber() {
        providerCalled = true;
        return 1;
      }
    };

    const result = await getWalletOverview("not-an-address", provider);

    expect(providerCalled).toBe(false);
    expect(result).toMatchObject({
      address: "not-an-address",
      isValid: false,
      balanceEth: null,
      network: null,
      latestBlock: null
    });
    expect(result.queriedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it("returns balance and network details for valid addresses", async () => {
    const provider = {
      async getBalance(address: string) {
        expect(address).toBe("0x742d35Cc6634C0532925a3b844Bc454e4438f44e");
        return parseEther("1.25");
      },
      async getNetwork() {
        return { name: "sepolia", chainId: 11155111n };
      },
      async getBlockNumber() {
        return 10986488;
      }
    };

    const result = await getWalletOverview(
      "  0x742d35Cc6634C0532925a3b844Bc454e4438f44e  ",
      provider
    );

    expect(result).toMatchObject({
      address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
      isValid: true,
      balanceEth: "1.25",
      network: {
        name: "sepolia",
        chainId: 11155111
      },
      latestBlock: 10986488
    });
  });
});
