import type { RequestHandler } from 'express';

import { NotFoundException } from '../../exceptions/index.js';

/**
 * Пробрасывает 404 для неизвестных маршрутов.
 */
export const notFoundMiddleware: RequestHandler = (_req, _res, next) => {
  next(new NotFoundException('Not Found'));
};
