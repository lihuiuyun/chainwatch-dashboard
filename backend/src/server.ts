import { createServer } from "node:http";
import type { Server as HttpServer } from "node:http";
import { pathToFileURL } from "node:url";
import type { Express } from "express";
import type { Server as SocketServer } from "socket.io";
import { env } from "./config/env.js";
import { createApp } from "./app.js";
import { createSocketServer } from "./sockets/socket.server.js";
import {
  startTransferListener,
  type TransferListenerController,
  type TransferListenerOptions
} from "./services/event-listener.service.js";
import { HealthService } from "./services/health.service.js";
import type { WalletProvider } from "./services/chain.service.js";

export type ServerRuntime = {
  app: Express;
  httpServer: HttpServer;
  io: SocketServer;
  listener: TransferListenerController;
  healthService: HealthService;
};

export type ServerRuntimeOptions = {
  startTransferListener?: (options: TransferListenerOptions) => TransferListenerController;
  provider?: WalletProvider;
};

export function createServerRuntime(options: ServerRuntimeOptions = {}): ServerRuntime {
  let io: SocketServer | undefined;
  let listener: TransferListenerController | undefined;
  const healthService = new HealthService({
    provider: options.provider,
    websocketConnected: () => (io?.engine.clientsCount ?? 0) > 0,
    listenerRunning: () => listener?.isRunning() ?? false
  });
  const app = createApp({ healthService });
  const httpServer = createServer(app);

  io = createSocketServer(httpServer);
  listener = (options.startTransferListener ?? startTransferListener)({ io });

  return {
    app,
    httpServer,
    io,
    listener,
    healthService
  };
}

export function startServer(runtime = createServerRuntime()): void {
  setInterval(async () => {
    runtime.io.emit("health:updated", await runtime.healthService.getHealthStatus());
  }, 10000);

  runtime.httpServer.listen(env.port, () => {
    console.log(`ChainWatch backend listening on http://localhost:${env.port}`);
  });

  process.on("SIGINT", async () => {
    await runtime.listener.stop();
    runtime.httpServer.close(() => process.exit(0));
  });
}

function isDirectRun(): boolean {
  return Boolean(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href);
}

if (isDirectRun()) {
  startServer();
}
