/**
 * Маршруты приложения.
 */
export const ROUTES = {
  HOME: '/',
  JOBS: '/jobs',
  JOB: '/jobs/:id',
  job: (id: string) => `/jobs/${id}`,
} as const
