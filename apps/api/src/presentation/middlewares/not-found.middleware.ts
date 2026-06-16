import type { Request, Response } from 'express';
import type { ApiError } from '@bookstore/shared';

export const notFoundMiddleware = (req: Request, res: Response) => {
  const body: ApiError = {
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  };

  res.status(404).json(body);
};