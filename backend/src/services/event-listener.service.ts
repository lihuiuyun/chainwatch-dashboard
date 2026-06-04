import { ethers } from "ethers";
import type { Server } from "socket.io";
import { env } from "../config/env.js";
import type { TransferEvent } from "../types/api.js";
import { errorLog, type ErrorLog } from "../utils/error-log.js";
import {
  transferEventStore,
  type TransferEventStore
} from "./event-store.service.js";
import type { ErrorLogEntry } from "../types/api.js";

const ERC20_ABI = ["event Transfer(address indexed from, address indexed to, uint256 value)"];

export type TransferListenerController = {
  isRunning(): boolean;
  stop(): Promise<void>;
};

export type TransferListenerOptions = {
  io: Server;
  eventStore?: TransferEventStore;
  errors?: ErrorLog;
};

function emitTransfer(io: Server, eventStore: TransferEventStore, event: TransferEvent): void {
  if (eventStore.addTransferEvent(event)) {
    io.emit("transfer:new", event);
  }
}

export function emitListenerError(
  io: Server,
  errors: ErrorLog,
  error: unknown
): ErrorLogEntry {
  const entry = errors.addError(error instanceof Error ? error.message : String(error), "EVENT_ERROR");
  io.emit("error:new", entry);

  return entry;
}

function createMockTransferEvent(sequence: number): TransferEvent {
  const padded = sequence.toString(16).padStart(64, "0");

  return {
    from: "0x1111111111111111111111111111111111111111",
    to: "0x2222222222222222222222222222222222222222",
    amount: (10 + sequence).toFixed(2),
    transactionHash: `0x${padded}`,
    blockNumber: 100000 + sequence,
    logIndex: sequence,
    eventTime: new Date().toISOString()
  };
}

export function startTransferListener({
  io,
  eventStore = transferEventStore,
  errors = errorLog
}: TransferListenerOptions): TransferListenerController {
  let running = true;

  if (env.enableMockEvents) {
    let sequence = 1;
    const interval = setInterval(() => {
      emitTransfer(io, eventStore, createMockTransferEvent(sequence));
      sequence += 1;
    }, 5000);

    return {
      isRunning: () => running,
      async stop() {
        running = false;
        clearInterval(interval);
      }
    };
  }

  const wsProvider = new ethers.WebSocketProvider(env.rpcWsUrl);
  const contract = new ethers.Contract(env.watchErc20Address, ERC20_ABI, wsProvider);

  contract.on("Transfer", async (from, to, value, payload) => {
    try {
      const block = await payload.getBlock();
      const event: TransferEvent = {
        from,
        to,
        amount: ethers.formatUnits(value, env.watchErc20Decimals),
        transactionHash: payload.log.transactionHash,
        blockNumber: payload.log.blockNumber,
        logIndex: payload.log.index,
        eventTime: new Date(Number(block.timestamp) * 1000).toISOString()
      };

      emitTransfer(io, eventStore, event);
    } catch (error) {
      emitListenerError(io, errors, error);
    }
  });

  return {
    isRunning: () => running,
    async stop() {
      running = false;
      contract.removeAllListeners();
      await wsProvider.destroy();
    }
  };
}
