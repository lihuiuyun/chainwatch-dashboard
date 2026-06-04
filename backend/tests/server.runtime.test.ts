import { describe, expect, it, vi } from "vitest";
import { createServerRuntime } from "../src/server.js";

describe("server runtime wiring", () => {
  it("reports Socket.IO and listener state through the health API", async () => {
    const runtime = createServerRuntime({
      provider: {
        getBalance: async () => 0n,
        getNetwork: async () => ({ name: "sepolia", chainId: 11155111n }),
        getBlockNumber: async () => 10900000
      },
      startTransferListener: () => ({
        isRunning: () => true,
        stop: vi.fn(async () => undefined)
      })
    });

    const health = await runtime.healthService.getHealthStatus();

    expect(health.websocket.connected).toBe(false);
    expect(health.listener.running).toBe(true);

    runtime.io.engine.clientsCount = 2;

    const connectedHealth = await runtime.healthService.getHealthStatus();

    expect(connectedHealth.websocket.connected).toBe(true);
  });
});
