import { describe, expect, it } from "vitest";
import { isTransactionHash, normalizeAddressInput } from "../src/utils/validation.js";

describe("validation utilities", () => {
  it("normalizes whitespace around wallet addresses", () => {
    const result = normalizeAddressInput("  0x742d35Cc6634C0532925a3b844Bc454e4438f44e  ");

    expect(result).toBe("0x742d35Cc6634C0532925a3b844Bc454e4438f44e");
  });

  it("accepts a 0x-prefixed 64 character transaction hash", () => {
    const validHash = `0x${"a".repeat(64)}`;

    expect(isTransactionHash(validHash)).toBe(true);
  });

  it("rejects short, malformed, or non-hex transaction hashes", () => {
    expect(isTransactionHash("0x1234")).toBe(false);
    expect(isTransactionHash(`0x${"g".repeat(64)}`)).toBe(false);
    expect(isTransactionHash("")).toBe(false);
  });
});
