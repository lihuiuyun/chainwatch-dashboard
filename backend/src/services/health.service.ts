import { env } from "../config/env.js";
import { httpProvider, type WalletProvider } from "./chain.service.js";
import { errorLog, type ErrorLog } from "../utils/error-log.js";
import { transferEventStore, type TransferEventStore } from "./event-store.service.js";
import type { HealthStatus } from "../types/api.js";

export type HealthServiceOptions = {
  provider?: WalletProvider;
  errors?: ErrorLog;
  events?: TransferEventStore;
  websocketConnected?: () => boolean;
  listenerRunning?: () => boolean;
};

export class HealthService {
  constructor(private readonly options: HealthServiceOptions = {}) {}

  async getHealthStatus(): Promise<HealthStatus> {
    const provider = this.options.provider ?? httpProvider;
    const errors = this.options.errors ?? errorLog;
    const events = this.options.events ?? transferEventStore;

    try {
      const [network, latestBlock] = await Promise.all([
        provider.getNetwork(),
        provider.getBlockNumber()
      ]);

      return {
        backend: "ok",
        rpc: {
          connected: true,
          network: network.name,
          chainId: Number(network.chainId),
          latestBlock
        },
        websocket: {
          connected: this.options.websocketConnected?.() ?? false
        },
        listener: {
          mode: env.enableMockEvents ? "mock" : "rpc",
          running: this.options.listenerRunning?.() ?? env.enableMockEvents
        },
        lastSyncAt: events.getLatestSyncAt(),
        uptime: Math.round(process.uptime()),
        errorSummary: errors.getSummary()
      };
    } catch (error) {
      errors.addError(error instanceof Error ? error.message : String(error), "RPC_ERROR");

      return {
        backend: "ok",
        rpc: {
          connected: false,
          network: "unknown",
          chainId: 0,
          latestBlock: 0
        },
        websocket: {
          connected: this.options.websocketConnected?.() ?? false
        },
        listener: {
          mode: env.enableMockEvents ? "mock" : "rpc",
          running: false
        },
        lastSyncAt: events.getLatestSyncAt(),
        uptime: Math.round(process.uptime()),
        errorSummary: errors.getSummary()
      };
    }
  }
}

export const healthService = new HealthService();
