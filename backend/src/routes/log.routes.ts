import { Router } from "express";
import type { ErrorLogEntry } from "../types/api.js";
import type { ErrorSummary } from "../utils/error-log.js";

export type ErrorLogContract = {
  addError(message: string, code?: string): ErrorLogEntry;
  listErrors(): ErrorLogEntry[];
  getSummary(): ErrorSummary;
};

export function createLogRouter(errorLog: ErrorLogContract): Router {
  const router = Router();

  router.get("/errors", (_request, response) => {
    response.json(errorLog.listErrors());
  });

  return router;
}
