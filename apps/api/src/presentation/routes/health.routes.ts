import { Router } from 'express';
import type { ApiResponse } from '@bookstore/shared';
import { prisma } from '../../infrastructure/database/prisma.client';

export const healthRouter = Router();

healthRouter.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    const body: ApiResponse<{ database: 'connected' }> = {
      success: true,
      message: 'API is healthy',
      data: { database: 'connected' },
    };

    res.status(200).json(body);
  } catch {
    const body: ApiResponse = {
      success: false,
      message: 'API is up, but the database is unreachable',
    };

    res.status(503).json(body);
  }
});