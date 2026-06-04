import { describe, expect, it } from "vitest";
import { TransferEventStore } from "../src/services/event-store.service.js";
import type { TransferEvent } from "../src/types/api.js";

function transferEvent(overrides: Partial<TransferEvent> = {}): TransferEvent {
  return {
    from: "0x1111111111111111111111111111111111111111",
    to: "0x2222222222222222222222222222222222222222",
    amount: "10.0",
    transactionHash: `0x${"c".repeat(64)}`,
    blockNumber: 100,
    logIndex: 0,
    eventTime: "2026-06-04T10:12:00.000Z",
    ...overrides
  };
}

describe("TransferEventStore", () => {
  it("deduplicates transfer events by transaction hash and log index", () => {
    const store = new TransferEventStore();
    const event = transferEvent();

    expect(store.addTransferEvent(event)).toBe(true);
    expect(store.addTransferEvent(event)).toBe(false);
    expect(store.listTransferEvents()).toHaveLength(1);
  });

  it("keeps the newest events first and respects the cache limit", () => {
    const store = new TransferEventStore(2);

    store.addTransferEvent(transferEvent({ transactionHash: `0x${"a".repeat(64)}` }));
    store.addTransferEvent(transferEvent({ transactionHash: `0x${"b".repeat(64)}` }));
    store.addTransferEvent(transferEvent({ transactionHash: `0x${"d".repeat(64)}` }));

    const events = store.listTransferEvents();

    expect(events).toHaveLength(2);
    expect(events[0].transactionHash).toBe(`0x${"d".repeat(64)}`);
    expect(events[1].transactionHash).toBe(`0x${"b".repeat(64)}`);
  });
});
