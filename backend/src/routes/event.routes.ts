import { Router } from "express";
import type { TransferEvent } from "../types/api.js";

export type EventStoreContract = {
  addTransferEvent(event: TransferEvent): boolean;
  listTransferEvents(): TransferEvent[];
  getLatestSyncAt(): string;
};

export function createEventRouter(eventStore: EventStoreContract): Router {
  const router = Router();

  router.get("/transfers", (_request, response) => {
    response.json(eventStore.listTransferEvents());
  });

  return router;
}
