import type { ErrorLogEntry } from "../types/api.js";

export type ErrorSummary = {
  count: number;
  latest?: string;
};

export class ErrorLog {
  private readonly entries: ErrorLogEntry[] = [];

  constructor(private readonly limit = 25) {}

  addError(message: string, code = "INTERNAL_ERROR"): ErrorLogEntry {
    const entry = {
      id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      message,
      code,
      createdAt: new Date().toISOString()
    };

    this.entries.unshift(entry);
    this.entries.splice(this.limit);

    return entry;
  }

  listErrors(): ErrorLogEntry[] {
    return [...this.entries];
  }

  getSummary(): ErrorSummary {
    return {
      count: this.entries.length,
      latest: this.entries[0]?.message
    };
  }
}

export const errorLog = new ErrorLog();
