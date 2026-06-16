import { PrismaClient } from '@prisma/client';
import { env } from '../../config/env';

declare global {
  // TypeScript's global augmentation only allows `var`, not `let`/`const`.
  var __prisma: PrismaClient | undefined;
}

export const prisma =
  global.__prisma ??
  new PrismaClient({
    log: env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (env.NODE_ENV !== 'production') {
  global.__prisma = prisma;
}