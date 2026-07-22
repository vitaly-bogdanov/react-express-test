import type { RequestHandler } from 'express';

import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';
import { createLogger } from '../../../common/logger/index.js';
import { createJob } from '../jobs.service.js';
import type {
  CreateJobBody,
  CreateJobResponse,
  EmptyParams,
} from '../jobs.types.js';

const logger = createLogger(import.meta.url);

/**
 * POST /api/jobs
 * Создать задание на проверку URL.
 */
const createOneHandler: RequestHandler<
  EmptyParams,
  CreateJobResponse,
  CreateJobBody
> = async (req, res) => {
  logger.init('create one job');

  const { urls } = req.body;
  const response = await createJob(urls);

  res.status(HTTP_STATUS_CODES.CREATED).json(response);
  logger.success();
};

export { createOneHandler };
