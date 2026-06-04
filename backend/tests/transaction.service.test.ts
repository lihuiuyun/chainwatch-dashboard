import { describe, expect, it } from "vitest";
import { parseEther } from "ethers";
import { getTransactionStatus } from "../src/services/transaction.service.js";

const hash = `0x${"a".repeat(64)}`;

describe("getTransactionStatus", () => {
  it("throws for malformed transaction hashes", async () => {
    await expect(
      getTransactionStatus("0x1234", {
        getTransaction: async () => null,
        getTransactionReceipt: async () => null
      })
    ).rejects.toThrow("Invalid transaction hash");
  });

  it("returns not_found when neither transaction nor receipt exists", async () => {
    const result = await getTransactionStatus(hash, {
      getTransaction: async () => null,
      getTransactionReceipt: async () => null
    });

    expect(result).toMatchObject({
      hash,
      status: "not_found"
    });
  });

  it("returns pending when transaction exists without a receipt", async () => {
    const result = await getTransactionStatus(hash, {
      getTransaction: async () => ({
        from: "0x1111111111111111111111111111111111111111",
        to: "0x2222222222222222222222222222222222222222",
        value: parseEther("0.5")
      }),
      getTransactionReceipt: async () => null
    });

    expect(result).toMatchObject({
      hash,
      status: "pending",
      from: "0x1111111111111111111111111111111111111111",
      to: "0x2222222222222222222222222222222222222222",
      valueEth: "0.5"
    });
  });

  it("returns success when receipt status is 1", async () => {
    const result = await getTransactionStatus(hash, {
      getTransaction: async () => ({
        from: "0x1111111111111111111111111111111111111111",
        to: "0x2222222222222222222222222222222222222222",
        value: parseEther("2")
      }),
      getTransactionReceipt: async () => ({
        status: 1,
        blockNumber: 123,
        gasUsed: 21000n
      })
    });

    expect(result).toMatchObject({
      hash,
      status: "success",
      blockNumber: 123,
      gasUsed: "21000",
      valueEth: "2.0"
    });
  });

  it("returns failed when receipt status is 0", async () => {
    const result = await getTransactionStatus(hash, {
      getTransaction: async () => null,
      getTransactionReceipt: async () => ({
        status: 0,
        blockNumber: 124,
        gasUsed: 30000n
      })
    });

    expect(result).toMatchObject({
      hash,
      status: "failed",
      blockNumber: 124,
      gasUsed: "30000"
    });
  });
});
