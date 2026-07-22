import { randomUUID } from 'node:crypto';

import { delay } from '../../common/helpers/delay.helper.js';
import { createLogger } from '../../common/logger/index.js';
import { config } from '../../config/index.js';
import { createMemoryStore } from '../../services/memory-store/index.js';
import {
  BACKGROUND_JOB_NAMES,
  getBackgroundQueue,
} from '../../services/queue/index.js';
import { JOB_STATUS, URL_CHECK, URL_STATUS } from './jobs.constants.js';
import type {
  CreateJobResponse,
  Job,
  JobListItem,
  JobUrl,
  UrlCheckResult,
} from './jobs.types.js';

const logger = createLogger(import.meta.url);
const jobsStore = createMemoryStore<Job>();

/**
 * Случайная задержка перед сохранением результата URL (0…maxMs).
 * @private
 */
function randomDelayMs(): number {
  const maxMs = config.jobs.urlCheckDelayMaxMs;

  if (maxMs === 0) {
    return 0;
  }

  return Math.floor(Math.random() * (maxMs + 1));
}

/**
 * Ищет задание в store или возвращает undefined.
 */
async function findJob(jobId: string): Promise<Job | undefined> {
  return jobsStore.get(jobId);
}

/**
 * Сохраняет задание в memory-store.
 */
async function saveJob(job: Job): Promise<void> {
  await jobsStore.set(job.id, job);
}

/**
 * Частично обновляет один URL внутри задания.
 * @private
 */
async function updateJobUrl(
  jobId: string,
  urlIndex: number,
  patch: Partial<JobUrl>,
): Promise<void> {
  const job = await findJob(jobId);
  const current = job?.urls[urlIndex];

  if (!job || !current) {
    return;
  }

  job.urls[urlIndex] = { ...current, ...patch };
  await saveJob(job);
}

/**
 * Завершает обработку URL: пишет finishedAt и durationMs.
 * @private
 */
async function finishUrl(
  jobId: string,
  urlIndex: number,
  startedAt: Date,
  patch: Partial<JobUrl>,
): Promise<void> {
  await updateJobUrl(jobId, urlIndex, {
    ...patch,
    finishedAt: new Date().toISOString(),
    durationMs: Date.now() - startedAt.getTime(),
  });
}

/**
 * Проверяет, отменено ли задание.
 * @private
 */
async function isJobCancelled(jobId: string): Promise<boolean> {
  const job = await findJob(jobId);
  return job?.status === JOB_STATUS.CANCELLED;
}

/**
 * Ставит итоговый статус задания по результатам URL.
 * @private
 */
async function finalizeJobStatus(jobId: string): Promise<void> {
  const job = await findJob(jobId);

  if (!job || job.status === JOB_STATUS.CANCELLED) {
    return;
  }

  const hasError = job.urls.some((item) => item.status === URL_STATUS.ERROR);
  const allCancelled = job.urls.every(
    (item) => item.status === URL_STATUS.CANCELLED,
  );

  if (allCancelled) {
    job.status = JOB_STATUS.CANCELLED;
  } else if (hasError) {
    job.status = JOB_STATUS.FAILED;
  } else {
    job.status = JOB_STATUS.COMPLETED;
  }

  await saveJob(job);
}

/**
 * Делает HTTP HEAD и возвращает статус или ошибку сети.
 * @private
 */
async function checkUrl(
  url: string,
  signal: AbortSignal,
): Promise<UrlCheckResult> {
  try {
    const response = await fetch(url, {
      method: URL_CHECK.METHOD,
      redirect: URL_CHECK.REDIRECT,
      signal,
    });

    return { httpStatus: response.status };
  } catch (error) {
    if (signal.aborted) {
      throw error;
    }

    return {
      error: error instanceof Error ? error.message : URL_CHECK.DEFAULT_ERROR,
    };
  }
}

/**
 * Сохраняет результат HEAD как success или error.
 * @private
 */
async function applyUrlCheckResult(
  jobId: string,
  url: string,
  urlIndex: number,
  startedAt: Date,
  result: UrlCheckResult,
): Promise<void> {
  if (result.error) {
    logger.warn(`URL check error (${jobId}): ${url} - ${result.error}`);

    await finishUrl(jobId, urlIndex, startedAt, {
      status: URL_STATUS.ERROR,
      error: result.error,
      httpStatus: result.httpStatus,
    });
    return;
  }

  const httpStatus = result.httpStatus;
  const isSuccess =
    httpStatus !== undefined &&
    httpStatus >= URL_CHECK.SUCCESS_MIN &&
    httpStatus < URL_CHECK.SUCCESS_MAX_EXCLUSIVE;

  if (!isSuccess) {
    const error =
      httpStatus === undefined
        ? undefined
        : URL_CHECK.unexpectedStatus(httpStatus);

    logger.warn(
      `URL check error (${jobId}): ${url} - ${error ?? URL_CHECK.DEFAULT_ERROR}`,
    );

    await finishUrl(jobId, urlIndex, startedAt, {
      status: URL_STATUS.ERROR,
      httpStatus,
      error,
    });
    return;
  }

  await finishUrl(jobId, urlIndex, startedAt, {
    status: URL_STATUS.SUCCESS,
    httpStatus,
  });
}

/**
 * Обрабатывает один URL: HEAD → delay → сохранение результата.
 * @private
 */
async function processJobUrl(
  jobId: string,
  urlIndex: number,
  signal: AbortSignal,
): Promise<void> {
  const job = await findJob(jobId);
  const urlItem = job?.urls[urlIndex];

  if (!job || !urlItem) {
    return;
  }

  if (
    job.status === JOB_STATUS.CANCELLED ||
    urlItem.status === URL_STATUS.CANCELLED
  ) {
    await updateJobUrl(jobId, urlIndex, { status: URL_STATUS.CANCELLED });
    return;
  }

  const startedAt = new Date();
  await updateJobUrl(jobId, urlIndex, {
    status: URL_STATUS.IN_PROGRESS,
    startedAt: startedAt.toISOString(),
  });

  try {
    const result = await checkUrl(urlItem.url, signal);
    await delay(randomDelayMs(), signal);

    if (await isJobCancelled(jobId)) {
      logger.info(`URL check cancelled (${jobId}): ${urlItem.url}`);
      await finishUrl(jobId, urlIndex, startedAt, {
        status: URL_STATUS.CANCELLED,
      });
      return;
    }

    await applyUrlCheckResult(jobId, urlItem.url, urlIndex, startedAt, result);
  } catch (error) {
    if (signal.aborted || (await isJobCancelled(jobId))) {
      logger.info(`URL check cancelled (${jobId}): ${urlItem.url}`);
      await finishUrl(jobId, urlIndex, startedAt, {
        status: URL_STATUS.CANCELLED,
      });
      return;
    }

    const message =
      error instanceof Error ? error.message : URL_CHECK.DEFAULT_ERROR;

    logger.warn(`URL check error (${jobId}): ${urlItem.url} - ${message}`);

    await finishUrl(jobId, urlIndex, startedAt, {
      status: URL_STATUS.ERROR,
      error: message,
    });
  }
}

/**
 * Ставит задание в очередь фоновой проверки URL.
 * @private
 */
async function startJobProcessing(jobId: string): Promise<void> {
  const job = await findJob(jobId);

  if (!job) {
    return;
  }

  job.status = JOB_STATUS.IN_PROGRESS;
  await saveJob(job);

  getBackgroundQueue().enqueue({
    jobId,
    name: BACKGROUND_JOB_NAMES.URL_HEAD_CHECK,
    tasks: job.urls.map((_, urlIndex) => ({
      id: `${jobId}:${urlIndex}`,
      execute: (signal) => processJobUrl(jobId, urlIndex, signal),
    })),
    onComplete: async () => {
      await finalizeJobStatus(jobId);
      logger.info(`Job ${jobId} processing finished`);
    },
  });
}

/**
 * Помечает незавершённые URL как cancelled.
 * @private
 */
function cancelUnfinishedUrls(job: Job): JobUrl[] {
  const finishedAt = new Date().toISOString();

  return job.urls.map((item) => {
    const canCancel =
      item.status === URL_STATUS.PENDING ||
      item.status === URL_STATUS.IN_PROGRESS;

    if (!canCancel) {
      return item;
    }

    return {
      ...item,
      status: URL_STATUS.CANCELLED,
      finishedAt,
      durationMs:
        item.startedAt !== undefined
          ? Date.now() - new Date(item.startedAt).getTime()
          : undefined,
    };
  });
}

/**
 * Создаёт задание и запускает фоновую проверку URL.
 */
async function createJob(urls: string[]): Promise<CreateJobResponse> {
  const jobId = randomUUID();
  const job: Job = {
    id: jobId,
    createdAt: new Date().toISOString(),
    status: JOB_STATUS.PENDING,
    urls: urls.map((url) => ({
      url,
      status: URL_STATUS.PENDING,
    })),
  };

  await saveJob(job);
  await startJobProcessing(jobId);

  return { jobId };
}

/**
 * Собирает краткую карточку задания для списка.
 * @private
 */
function toJobListItem(job: Job): JobListItem {
  return {
    id: job.id,
    createdAt: job.createdAt,
    status: job.status,
    urlsCount: job.urls.length,
    pendingCount: job.urls.filter((item) => item.status === URL_STATUS.PENDING)
      .length,
    inProgressCount: job.urls.filter(
      (item) => item.status === URL_STATUS.IN_PROGRESS,
    ).length,
    successCount: job.urls.filter((item) => item.status === URL_STATUS.SUCCESS)
      .length,
    errorCount: job.urls.filter((item) => item.status === URL_STATUS.ERROR)
      .length,
    cancelledCount: job.urls.filter(
      (item) => item.status === URL_STATUS.CANCELLED,
    ).length,
  };
}

/**
 * Возвращает список заданий (новые сверху).
 */
async function getJobsList(): Promise<JobListItem[]> {
  const jobs = await jobsStore.values();

  return jobs
    .map(toJobListItem)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

/**
 * Отменяет задание и останавливает незавершённые URL (запись не удаляет).
 */
async function cancelJob(job: Job): Promise<void> {
  if (job.status === JOB_STATUS.CANCELLED) {
    return;
  }

  job.status = JOB_STATUS.CANCELLED;
  job.urls = cancelUnfinishedUrls(job);
  await saveJob(job);
  getBackgroundQueue().cancel(job.id);

  logger.info(`Job cancelled (${job.id})`);
}

/**
 * Очищает store (для тестов).
 */
async function clear(): Promise<void> {
  await jobsStore.clear();
}

export { cancelJob, clear, createJob, findJob, getJobsList, saveJob };
