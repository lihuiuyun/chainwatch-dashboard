import { Router } from "express";
import { asyncHandler } from "../middlewares/error.middleware.js";
import type { WalletOverview } from "../types/api.js";

export type WalletServiceContract = {
  getWalletOverview(address: string): Promise<WalletOverview>;
};

export function createWalletRouter(walletService: WalletServiceContract): Router {
  const router = Router();

  router.get(
    "/:address",
    asyncHandler(async (request, response) => {
      const address = Array.isArray(request.params.address)
        ? request.params.address[0]
        : request.params.address;

      response.json(await walletService.getWalletOverview(address));
    })
  );

  return router;
}
