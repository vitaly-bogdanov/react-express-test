import { EventEmitter } from 'node:events';

import { createLogger } from '../../common/logger/index.js';
import { BACKGROUND_JOB_EVENT, DEFAULT_BATCH_SIZE } from './queue.constants.js';
import { chunkArray } from './queue.helper.js';
import type { BackgroundJobPayload, BackgroundQueue } from './queue.types.js';

const logger = createLogger(import.meta.url);

let backgroundQueue: BackgroundQueue | undefined;

/**
 * Создаёт фоновую очередь (один раз при старте приложения).
 */
function createBackgroundQueue(): BackgroundQueue {
  const emitter = new EventEmitter();
  const jobAbortControllers = new Map<string, AbortController>();

  emitter.on(
    BACKGROUND_JOB_EVENT,
    async ({
      jobId,
      name,
      tasks,
      batchSize = DEFAULT_BATCH_SIZE,
      onComplete,
    }: BackgroundJobPayload) => {
      const abortController = new AbortController();
      jobAbortControllers.set(jobId, abortController);

      logger.info(
        `Background job started: ${name} (${jobId}), tasks=${tasks.length}`,
      );

      try {
        for (const batch of chunkArray(tasks, batchSize)) {
          if (abortController.signal.aborted) {
            break;
          }

          // Ошибка одной задачи не должна ронять весь батч.
          await Promise.all(
            batch.map((task) =>
              task.execute(abortController.signal).catch(() => undefined),
            ),
          );
        }
      } finally {
        jobAbortControllers.delete(jobId);
        if (onComplete) {
          await onComplete();
        }
        logger.info(`Background job finished: ${name} (${jobId})`);
      }
    },
  );

  backgroundQueue = {
    /**
     * Ставит фоновую работу в очередь.
     */
    enqueue(payload) {
      emitter.emit(BACKGROUND_JOB_EVENT, payload);
    },
    /**
     * Отменяет выполнение задания через AbortSignal.
     */
    cancel(jobId) {
      const abortController = jobAbortControllers.get(jobId);

      if (!abortController) {
        return false;
      }

      abortController.abort();
      jobAbortControllers.delete(jobId);
      return true;
    },
  };

  return backgroundQueue;
}

/**
 * Возвращает уже созданную очередь или бросает ошибку.
 */
function getBackgroundQueue(): BackgroundQueue {
  if (!backgroundQueue) {
    throw new Error(
      'Background queue is not initialized. Call createBackgroundQueue() at startup.',
    );
  }

  return backgroundQueue;
}

/**
 * Сбрасывает singleton очереди (для тестов).
 */
function resetBackgroundQueue(): void {
  backgroundQueue = undefined;
}

export { createBackgroundQueue, getBackgroundQueue, resetBackgroundQueue };
