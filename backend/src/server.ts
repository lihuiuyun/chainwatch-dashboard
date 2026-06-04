import { createServer } from "node:http";
import { env } from "./config/env.js";
import { createApp } from "./app.js";
import { createSocketServer } from "./sockets/socket.server.js";
import { startTransferListener } from "./services/event-listener.service.js";
import { healthService } from "./services/health.service.js";

const app = createApp();
const httpServer = createServer(app);
const io = createSocketServer(httpServer);
const listener = startTransferListener({ io });

setInterval(async () => {
  io.emit("health:updated", await healthService.getHealthStatus());
}, 10000);

httpServer.listen(env.port, () => {
  console.log(`ChainWatch backend listening on http://localhost:${env.port}`);
});

process.on("SIGINT", async () => {
  await listener.stop();
  httpServer.close(() => process.exit(0));
});
