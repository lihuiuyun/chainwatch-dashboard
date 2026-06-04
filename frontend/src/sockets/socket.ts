import { io, type Socket } from "socket.io-client";
import { useEventStore } from "../stores/event.store";
import { useHealthStore } from "../stores/health.store";
import type { ErrorLogEntry, HealthStatus, TransferEvent } from "../api/types";

let socket: Socket | null = null;

export function connectDashboardSocket() {
  const eventStore = useEventStore();
  const healthStore = useHealthStore();
  const socketUrl = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:3000";

  if (socket) {
    return socket;
  }

  socket = io(socketUrl, {
    transports: ["websocket", "polling"]
  });

  socket.on("connect", () => {
    healthStore.socketConnected = true;
  });

  socket.on("disconnect", () => {
    healthStore.socketConnected = false;
  });

  socket.on("transfer:new", (event: TransferEvent) => {
    eventStore.addTransfer(event);
  });

  socket.on("health:updated", (status: HealthStatus) => {
    healthStore.setHealth(status);
  });

  socket.on("error:new", (entry: ErrorLogEntry) => {
    healthStore.addError(entry);
  });

  return socket;
}
