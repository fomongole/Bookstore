import type { NextFunction, Request, Response } from 'express';
import type { ApiError } from '@bookstore/shared';
import { env } from '../../config/env';

export const errorHandlerMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error('Unhandled error:', err);

  const message = err instanceof Error ? err.message : 'Something went wrong';

  const body: ApiError = {
    success: false,
    message: env.NODE_ENV === 'production' ? 'Internal server error' : message,
  };

  res.status(500).json(body);
};