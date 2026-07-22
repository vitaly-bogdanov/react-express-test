import { envConfig } from './env.js';
import { logConfig } from './log.js';
import { queueConfig } from './queue.js';

const config = {
  ...envConfig,
  ...logConfig,
  ...queueConfig,
} as const;

export { config };
