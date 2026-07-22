export const JOB_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  FAILED: 'failed',
} as const;

export const URL_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  SUCCESS: 'success',
  ERROR: 'error',
  CANCELLED: 'cancelled',
} as const;

/**
 * HTTP HEAD-проверка URL внутри jobs.service.
 */
export const URL_CHECK = {
  METHOD: 'HEAD',
  REDIRECT: 'follow',
  SUCCESS_MIN: 200,
  SUCCESS_MAX_EXCLUSIVE: 400,
  DEFAULT_ERROR: 'Failed to check URL',
  unexpectedStatus: (httpStatus: number) =>
    `Unexpected HTTP status: ${httpStatus}`,
} as const;
