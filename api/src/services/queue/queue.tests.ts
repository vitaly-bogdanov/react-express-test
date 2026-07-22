import { beforeEach, describe, expect, test } from '@jest/globals';

import {
  BACKGROUND_JOB_NAMES,
  chunkArray,
  createBackgroundQueue,
  getBackgroundQueue,
  resetBackgroundQueue,
} from './index.js';

/**
 * Ждёт, пока predicate станет true, или падает по таймауту.
 * @private
 */
function waitFor(predicate: () => boolean, timeoutMs = 1000): Promise<void> {
  return new Promise((resolve, reject) => {
    const startedAt = Date.now();

    const tick = () => {
      if (predicate()) {
        resolve();
        return;
      }

      if (Date.now() - startedAt > timeoutMs) {
        reject(new Error('Timed out waiting for condition'));
        return;
      }

      setTimeout(tick, 10);
    };

    tick();
  });
}

describe('chunkArray', () => {
  test('splits items into chunks of given size', () => {
    expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('returns empty array for empty input', () => {
    expect(chunkArray([], 3)).toEqual([]);
  });
});

describe('background queue', () => {
  beforeEach(() => {
    resetBackgroundQueue();
    createBackgroundQueue();
  });

  test('getBackgroundQueue throws when queue is not initialized', () => {
    resetBackgroundQueue();

    expect(() => getBackgroundQueue()).toThrow(
      'Background queue is not initialized. Call createBackgroundQueue() at startup.',
    );
  });

  test('getBackgroundQueue returns created queue', () => {
    const queue = getBackgroundQueue();

    expect(queue).toEqual({
      enqueue: expect.any(Function),
      cancel: expect.any(Function),
    });
  });

  test('enqueue runs tasks and calls onComplete', async () => {
    const queue = getBackgroundQueue();
    const executed: string[] = [];
    let completed = false;

    queue.enqueue({
      jobId: 'job-1',
      name: BACKGROUND_JOB_NAMES.URL_HEAD_CHECK,
      batchSize: 2,
      tasks: [
        {
          id: 't1',
          execute: async () => {
            executed.push('t1');
          },
        },
        {
          id: 't2',
          execute: async () => {
            executed.push('t2');
          },
        },
      ],
      onComplete: () => {
        completed = true;
      },
    });

    await waitFor(() => completed);

    expect(executed.sort()).toEqual(['t1', 't2']);
    expect(completed).toBe(true);
  });

  test('keeps processing when one task throws', async () => {
    const queue = getBackgroundQueue();
    const executed: string[] = [];
    let completed = false;

    queue.enqueue({
      jobId: 'job-2',
      name: BACKGROUND_JOB_NAMES.URL_HEAD_CHECK,
      batchSize: 2,
      tasks: [
        {
          id: 'fail',
          execute: async () => {
            throw new Error('task failed');
          },
        },
        {
          id: 'ok',
          execute: async () => {
            executed.push('ok');
          },
        },
      ],
      onComplete: () => {
        completed = true;
      },
    });

    await waitFor(() => completed);

    expect(executed).toEqual(['ok']);
  });

  test('cancel aborts running job and skips remaining batches', async () => {
    const queue = getBackgroundQueue();
    const executed: string[] = [];
    let completed = false;
    let releaseFirstBatch: (() => void) | undefined;

    const firstBatchGate = new Promise<void>((resolve) => {
      releaseFirstBatch = resolve;
    });

    queue.enqueue({
      jobId: 'job-3',
      name: BACKGROUND_JOB_NAMES.URL_HEAD_CHECK,
      batchSize: 1,
      tasks: [
        {
          id: 'first',
          execute: async (signal) => {
            executed.push('first-start');
            await firstBatchGate;
            if (signal.aborted) {
              executed.push('first-aborted');
              return;
            }
            executed.push('first-done');
          },
        },
        {
          id: 'second',
          execute: async () => {
            executed.push('second');
          },
        },
      ],
      onComplete: () => {
        completed = true;
      },
    });

    await waitFor(() => executed.includes('first-start'));

    expect(queue.cancel('job-3')).toBe(true);
    releaseFirstBatch?.();

    await waitFor(() => completed);

    expect(executed).toContain('first-start');
    expect(executed).not.toContain('second');
  });

  test('cancel returns false for unknown job', () => {
    const queue = getBackgroundQueue();

    expect(queue.cancel('missing-job')).toBe(false);
  });

  test('processes tasks with limited batch concurrency', async () => {
    const queue = getBackgroundQueue();
    let active = 0;
    let maxActive = 0;
    let completed = false;

    const tasks = Array.from({ length: 4 }, (_, index) => ({
      id: `t${index}`,
      execute: async () => {
        active += 1;
        maxActive = Math.max(maxActive, active);
        await new Promise((resolve) => setTimeout(resolve, 30));
        active -= 1;
      },
    }));

    queue.enqueue({
      jobId: 'job-4',
      name: BACKGROUND_JOB_NAMES.URL_HEAD_CHECK,
      batchSize: 2,
      tasks,
      onComplete: () => {
        completed = true;
      },
    });

    await waitFor(() => completed);

    expect(maxActive).toBeLessThanOrEqual(2);
  });
});
