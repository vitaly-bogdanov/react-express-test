import type { RequestHandler } from 'express';

import { createLogger } from '../../logger/index.js';

const logger = createLogger(import.meta.url);

/**
 * Логирует длительность запроса после finish/close.
 */
const trackRequestDuration: RequestHandler = (_req, res, next) => {
  const startedAt = process.hrtime.bigint();
  let isLogged = false;

  const logDuration = () => {
    if (isLogged) {
      return;
    }

    isLogged = true;
    const elapsedMs = Number(
      (process.hrtime.bigint() - startedAt) / BigInt(1e6),
    );
    logger.info(`Request duration: ${elapsedMs} ms, status: ${res.statusCode}`);
  };

  res.once('finish', logDuration);
  res.once('close', logDuration);

  next();
};

export { trackRequestDuration };
