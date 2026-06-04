import { Router } from "express";
import { asyncHandler } from "../middlewares/error.middleware.js";
import type { HealthStatus } from "../types/api.js";

export type HealthServiceContract = {
  getHealthStatus(): Promise<HealthStatus>;
};

export function createHealthRouter(healthService: HealthServiceContract): Router {
  const router = Router();

  router.get(
    "/",
    asyncHandler(async (_request, response) => {
      response.json(await healthService.getHealthStatus());
    })
  );

  return router;
}
