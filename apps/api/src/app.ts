import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { healthRouter } from './presentation/routes/health.routes';
import { router } from './presentation/routes';
import { notFoundMiddleware } from './presentation/middlewares/not-found.middleware';
import { errorHandlerMiddleware } from './presentation/middlewares/error-handler.middleware';
import { env } from './config/env';

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors()); // TODO Phase 4: restrict to the Vite dev server's origin
  app.use(express.json());

  if (env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
  }

  app.use(healthRouter);     // GET /health — operational, not a business feature
  app.use('/api', router);   // feature routes mount here from Phase 3 onward

  app.use(notFoundMiddleware);
  app.use(errorHandlerMiddleware);

  return app;
};