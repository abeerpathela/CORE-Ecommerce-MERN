import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { errorHandler, notFound } from './middleware/error.js';
import { rateLimit, securityHeaders } from './middleware/security.js';

export function createApp({ database = { connected: false } } = {}) {
  const app = express();
  const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim());

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.locals.database = database;
  app.use(securityHeaders);
  app.use(cors({
    origin(origin, callback) {
      if (!origin || origins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin is not allowed by CORS'));
    },
    credentials: true,
  }));
  app.use(express.json({ limit: '20kb' }));
  app.use(express.urlencoded({ extended: false, limit: '20kb' }));
  app.use('/api', rateLimit({ windowMs: 60_000, max: 120 }), routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
