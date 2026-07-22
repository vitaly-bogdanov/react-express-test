import type { RequestHandler } from 'express';

import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';
import { NotFoundException } from '../../../common/exceptions/index.js';
import { createLogger } from '../../../common/logger/index.js';
import { findJob } from '../jobs.service.js';
import type { Job, JobParams } from '../jobs.types.js';

const logger = createLogger(import.meta.url);

/**
 * GET /api/jobs/:id
 * Детали задания по каждому URL.
 */
const getOneHandler: RequestHandler<JobParams, Job> = async (req, res) => {
  logger.init('get one job');

  const { id } = req.params;
  const job = await findJob(id);

  if (!job) {
    throw new NotFoundException();
  }

  res.status(HTTP_STATUS_CODES.OK).json(job);
  logger.success();
};

export { getOneHandler };
