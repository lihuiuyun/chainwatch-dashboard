import cors from "cors";
import express, { type Express } from "express";
import { env } from "./config/env.js";
import { createErrorMiddleware } from "./middlewares/error.middleware.js";
import { createEventRouter, type EventStoreContract } from "./routes/event.routes.js";
import { createHealthRouter, type HealthServiceContract } from "./routes/health.routes.js";
import { createLogRouter, type ErrorLogContract } from "./routes/log.routes.js";
import {
  createTransactionRouter,
  type TransactionServiceContract
} from "./routes/transaction.routes.js";
import { createWalletRouter, type WalletServiceContract } from "./routes/wallet.routes.js";
import { errorLog } from "./utils/error-log.js";
import { healthService } from "./services/health.service.js";
import { transferEventStore } from "./services/event-store.service.js";
import { getTransactionStatus } from "./services/transaction.service.js";
import { getWalletOverview } from "./services/wallet.service.js";

export type AppDependencies = {
  walletService?: WalletServiceContract;
  transactionService?: TransactionServiceContract;
  healthService?: HealthServiceContract;
  eventStore?: EventStoreContract;
  errorLog?: ErrorLogContract;
};

export function createApp(dependencies: AppDependencies = {}): Express {
  const app = express();
  const appErrorLog = dependencies.errorLog ?? errorLog;

  app.use(
    cors({
      origin: env.corsOrigin,
      credentials: true
    })
  );
  app.use(express.json());

  app.use(
    "/api/health",
    createHealthRouter(dependencies.healthService ?? healthService)
  );
  app.use(
    "/api/wallet",
    createWalletRouter(
      dependencies.walletService ?? {
        getWalletOverview
      }
    )
  );
  app.use(
    "/api/transactions",
    createTransactionRouter(
      dependencies.transactionService ?? {
        getTransactionStatus
      }
    )
  );
  app.use("/api/events", createEventRouter(dependencies.eventStore ?? transferEventStore));
  app.use("/api/logs", createLogRouter(appErrorLog));

  app.use(createErrorMiddleware(appErrorLog));

  return app;
}
