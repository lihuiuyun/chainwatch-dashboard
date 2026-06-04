import { describe, expect, it } from "vitest";
import type { Server } from "socket.io";
import { emitListenerError } from "../src/services/event-listener.service.js";
import { ErrorLog } from "../src/utils/error-log.js";

describe("event listener errors", () => {
  it("emits a full error log entry to Socket.IO clients", () => {
    const emitted: Array<{ eventName: string; payload: unknown }> = [];
    const io = {
      emit(eventName: string, payload: unknown) {
        emitted.push({ eventName, payload });
      }
    } as Server;
    const errors = new ErrorLog();

    const entry = emitListenerError(io, errors, new Error("listener failed"));

    expect(entry).toMatchObject({
      code: "EVENT_ERROR",
      message: "listener failed"
    });
    expect(entry.id).toMatch(/^err_/);
    expect(entry.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(emitted).toEqual([{ eventName: "error:new", payload: entry }]);
  });
});
