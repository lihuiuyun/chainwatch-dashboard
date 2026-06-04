import type { TransferEvent } from "../types/api.js";

export class TransferEventStore {
  private readonly events: TransferEvent[] = [];
  private latestSyncAt = new Date(0).toISOString();

  constructor(private readonly limit = 50) {}

  addTransferEvent(event: TransferEvent): boolean {
    const key = `${event.transactionHash}:${event.logIndex}`;
    const exists = this.events.some(
      (existingEvent) => `${existingEvent.transactionHash}:${existingEvent.logIndex}` === key
    );

    if (exists) {
      return false;
    }

    this.events.unshift(event);
    this.events.splice(this.limit);
    this.latestSyncAt = event.eventTime;

    return true;
  }

  listTransferEvents(): TransferEvent[] {
    return [...this.events];
  }

  getLatestSyncAt(): string {
    return this.latestSyncAt;
  }
}

export const transferEventStore = new TransferEventStore();
