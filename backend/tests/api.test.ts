import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import type { ErrorLogEntry, HealthStatus, TransferEvent, WalletOverview } from "../src/types/api.js";

const health: HealthStatus = {
  backend: "ok",
  rpc: {
    connected: true,
    network: "sepolia",
    chainId: 11155111,
    latestBlock: 10986488
  },
  websocket: {
    connected: true
  },
  listener: {
    mode: "mock",
    running: true
  },
  lastSyncAt: "2026-06-04T10:12:00.000Z",
  uptime: 42,
  errorSummary: {
    count: 0
  }
};

const wallet: WalletOverview = {
  address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
  isValid: true,
  balanceEth: "1.25",
  network: {
    name: "sepolia",
    chainId: 11155111
  },
  latestBlock: 10986488,
  queriedAt: "2026-06-04T10:12:00.000Z"
};

const transfer: TransferEvent = {
  from: "0x1111111111111111111111111111111111111111",
  to: "0x2222222222222222222222222222222222222222",
  amount: "10.0",
  transactionHash: `0x${"b".repeat(64)}`,
  blockNumber: 99,
  logIndex: 3,
  eventTime: "2026-06-04T10:12:00.000Z"
};

const error: ErrorLogEntry = {
  id: "err_1",
  code: "RPC_ERROR",
  message: "RPC request failed",
  createdAt: "2026-06-04T10:12:00.000Z"
};

describe("ChainWatch API", () => {
  it("returns health status", async () => {
    const app = createApp({
      healthService: { getHealthStatus: async () => health }
    });

    const response = await request(app).get("/api/health").expect(200);

    expect(response.body).toMatchObject({
      backend: "ok",
      rpc: {
        network: "sepolia",
        chainId: 11155111
      }
    });
  });

  it("returns wallet overview from the wallet service", async () => {
    const app = createApp({
      walletService: {
        getWalletOverview: async (address: string) => {
          expect(address).toBe(wallet.address);
          return wallet;
        }
      }
    });

    const response = await request(app).get(`/api/wallet/${wallet.address}`).expect(200);

    expect(response.body).toMatchObject({
      isValid: true,
      balanceEth: "1.25"
    });
  });

  it("returns 400 for malformed transaction hashes", async () => {
    const app = createApp();

    const response = await request(app).get("/api/transactions/0x1234").expect(400);

    expect(response.body).toMatchObject({
      error: {
        code: "BAD_REQUEST",
        message: "Invalid transaction hash"
      }
    });
  });

  it("returns recent transfer events", async () => {
    const app = createApp({
      eventStore: {
        addTransferEvent: () => true,
        listTransferEvents: () => [transfer],
        getLatestSyncAt: () => transfer.eventTime
      }
    });

    const response = await request(app).get("/api/events/transfers").expect(200);

    expect(response.body).toEqual([transfer]);
  });

  it("returns recent error entries", async () => {
    const app = createApp({
      errorLog: {
        addError: () => error,
        listErrors: () => [error],
        getSummary: () => ({ count: 1, latest: error.message })
      }
    });

    const response = await request(app).get("/api/logs/errors").expect(200);

    expect(response.body).toEqual([error]);
  });
});
