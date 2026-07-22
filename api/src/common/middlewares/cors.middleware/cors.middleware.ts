import cors from 'cors';
import type { RequestHandler } from 'express';

import { config } from '../../../config/index.js';

/**
 * CORS: разрешает cross-origin запросы к API.
 */
const corsMiddleware: RequestHandler = cors({
  origin: config.cors.origins,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

export { corsMiddleware };
