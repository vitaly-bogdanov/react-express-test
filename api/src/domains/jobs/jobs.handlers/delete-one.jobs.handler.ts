import type { RequestHandler } from 'express';

import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';
import { NotFoundException } from '../../../common/exceptions/index.js';
import { createLogger } from '../../../common/logger/index.js';
import { cancelJob, findJob } from '../jobs.service.js';
import type { JobParams } from '../jobs.types.js';

const logger = createLogger(import.meta.url);

/**
 * DELETE /api/jobs/:id
 * Отменить задание (запись остаётся в памяти).
 */
const deleteOneHandler: RequestHandler<JobParams> = async (req, res) => {
  logger.init('cancel one job');

  const { id } = req.params;
  const job = await findJob(id);

  if (!job) {
    throw new NotFoundException();
  }

  await cancelJob(job);

  res.status(HTTP_STATUS_CODES.OK).send();
  logger.success();
};

export { deleteOneHandler };
