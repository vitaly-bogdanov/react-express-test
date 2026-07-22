import { BACKGROUND_JOB_NAMES } from './queue.constants.js';

export type BackgroundJobName =
  (typeof BACKGROUND_JOB_NAMES)[keyof typeof BACKGROUND_JOB_NAMES];

export type BackgroundTask = {
  id: string;
  execute: (signal: AbortSignal) => Promise<void>;
};

export type BackgroundJobPayload = {
  jobId: string;
  name: BackgroundJobName;
  tasks: BackgroundTask[];
  batchSize?: number;
  onComplete?: () => void | Promise<void>;
};

export type BackgroundQueue = {
  enqueue: (payload: BackgroundJobPayload) => void;
  cancel: (jobId: string) => boolean;
};
