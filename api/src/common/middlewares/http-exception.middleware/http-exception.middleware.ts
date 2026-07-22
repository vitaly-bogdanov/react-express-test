import type { ErrorRequestHandler } from 'express';

import { HTTP_STATUS_CODES } from '../../constants/index.js';
import { HttpException } from '../../exceptions/index.js';
import { createLogger } from '../../logger/index.js';

const logger = createLogger(import.meta.url);

/**
 * Отдаёт JSON для HttpException или общий 500.
 */
export const httpExceptionMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  void _next;

  if (error instanceof HttpException) {
    logger.error(`${error.statusCode} ${error.name}: ${error.message}`);

    res.status(error.statusCode).json({
      statusCode: error.statusCode,
      error: error.name,
      message: error.message,
    });
    return;
  }

  const message = error instanceof Error ? error.message : String(error);

  logger.error(
    `${HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR} InternalServerErrorException: ${message}`,
  );

  res.status(HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR).json({
    statusCode: HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR,
    error: 'InternalServerErrorException',
    message: 'Internal unexpected server error',
  });
};
