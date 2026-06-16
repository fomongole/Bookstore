import { env } from './config/env';
import { createApp } from './app';
import { prisma } from './infrastructure/database/prisma.client';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`🚀 API listening on http://localhost:${env.PORT}`);
  console.log(`🩺 Health check: http://localhost:${env.PORT}/health`);
});

const shutdown = (signal: string) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);

  server.close(async () => {
    await prisma.$disconnect();
    console.log('Server closed and database disconnected.');
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));