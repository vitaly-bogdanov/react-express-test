import { request, HTTP_METHOD } from '../../utils/http'
import { JOBS_API_PATHS } from './jobs.constants'
import type {
  CreateJobBody,
  CreateJobResponse,
  Job,
  JobListItem,
} from './jobs.types'

export const jobsApi = {
  /**
   * POST /api/jobs
   * Создаёт задание на проверку URL.
   */
  createJob(urls: CreateJobBody['urls']): Promise<CreateJobResponse> {
    const body: CreateJobBody = { urls }

    return request<CreateJobResponse>(JOBS_API_PATHS.ROOT, {
      method: HTTP_METHOD.POST,
      body,
    })
  },

  /**
   * GET /api/jobs
   * Список заданий со статистикой.
   */
  getJobs(): Promise<JobListItem[]> {
    return request<JobListItem[]>(JOBS_API_PATHS.ROOT)
  },

  /**
   * GET /api/jobs/:id
   * Детали задания по каждому URL.
   * signal - для отмены при остановке polling.
   */
  getJob(id: string, signal?: AbortSignal): Promise<Job> {
    return request<Job>(JOBS_API_PATHS.byId(id), { signal })
  },

  /**
   * DELETE /api/jobs/:id
   * Отменяет задание (запись на сервере остаётся).
   */
  cancelJob(id: string): Promise<void> {
    return request<void>(JOBS_API_PATHS.byId(id), {
      method: HTTP_METHOD.DELETE,
    })
  },
}
