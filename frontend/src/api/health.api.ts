import { requestJson } from "./client";
import type { ErrorLogEntry, HealthStatus, TransferEvent } from "./types";

export function fetchHealthStatus(): Promise<HealthStatus> {
  return requestJson<HealthStatus>("/health");
}

export function fetchTransferEvents(): Promise<TransferEvent[]> {
  return requestJson<TransferEvent[]>("/events/transfers");
}

export function fetchErrorLogs(): Promise<ErrorLogEntry[]> {
  return requestJson<ErrorLogEntry[]>("/logs/errors");
}
