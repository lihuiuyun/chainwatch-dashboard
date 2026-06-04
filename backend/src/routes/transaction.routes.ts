import { Router } from "express";
import { badRequest, asyncHandler } from "../middlewares/error.middleware.js";
import type { TransactionStatus } from "../types/api.js";

export type TransactionServiceContract = {
  getTransactionStatus(hash: string): Promise<TransactionStatus>;
};

export function createTransactionRouter(transactionService: TransactionServiceContract): Router {
  const router = Router();

  router.get(
    "/:hash",
    asyncHandler(async (request, response) => {
      const hash = Array.isArray(request.params.hash)
        ? request.params.hash[0]
        : request.params.hash;

      try {
        response.json(await transactionService.getTransactionStatus(hash));
      } catch (error) {
        if (error instanceof Error && error.message === "Invalid transaction hash") {
          throw badRequest(error.message);
        }

        throw error;
      }
    })
  );

  return router;
}
