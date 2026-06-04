import type { ErrorRequestHandler, RequestHandler } from "express";
import type { ErrorLogContract } from "../routes/log.routes.js";

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
  }
}

export function badRequest(message: string): HttpError {
  return new HttpError(400, "BAD_REQUEST", message);
}

export function asyncHandler(handler: RequestHandler): RequestHandler {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

export function createErrorMiddleware(errorLog: ErrorLogContract): ErrorRequestHandler {
  return (error, _request, response, _next) => {
    const httpError =
      error instanceof HttpError
        ? error
        : new HttpError(500, "INTERNAL_ERROR", "Internal server error");

    if (httpError.statusCode >= 500) {
      errorLog.addError(error instanceof Error ? error.message : String(error), httpError.code);
    }

    response.status(httpError.statusCode).json({
      error: {
        code: httpError.code,
        message: httpError.message
      }
    });
  };
}
