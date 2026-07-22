import { config } from '../../config/index.js';

export const DEFAULT_BATCH_SIZE = config.queue.batchSize;

export const BACKGROUND_JOB_EVENT = 'background-job' as const;

export const BACKGROUND_JOB_NAMES = {
  URL_HEAD_CHECK: 'url-head-check',
} as const;
