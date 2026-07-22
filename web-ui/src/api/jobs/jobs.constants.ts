/**
 * Статусы задания.
 */
export const JOB_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  FAILED: 'failed',
} as const

/**
 * Статусы отдельного URL внутри задания.
 */
export const URL_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  SUCCESS: 'success',
  ERROR: 'error',
  CANCELLED: 'cancelled',
} as const

const JOBS_API_ROOT = '/api/jobs'

/**
 * Пути REST API jobs.
 */
export const JOBS_API_PATHS = {
  ROOT: JOBS_API_ROOT,
  byId: (id: string) => `${JOBS_API_ROOT}/${id}`,
} as const
