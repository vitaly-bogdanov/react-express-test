import type { RequestHandler } from 'express';

import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';
import { createLogger } from '../../../common/logger/index.js';
import { getJobsList } from '../jobs.service.js';
import type { EmptyParams, JobListItem } from '../jobs.types.js';

const logger = createLogger(import.meta.url);

/**
 * GET /api/jobs
 * Список заданий со статистикой URL.
 */
const getListHandler: RequestHandler<EmptyParams, JobListItem[]> = async (
  _req,
  res,
) => {
  logger.init('get jobs list');

  const response = await getJobsList();

  res.status(HTTP_STATUS_CODES.OK).json(response);
  logger.success();
};

export { getListHandler };
