import { jobsApi } from '../../../api/jobs'
import { getErrorMessage } from '../../../utils/error'
import type { JobsStoreGet, JobsStoreSet } from '../jobs.types'

/**
 * Обновляет полный активный job; ответы по чужому id игнорирует.
 */
export const getOneJobsAction =
  (set: JobsStoreSet, get: JobsStoreGet) =>
  async (id: string, signal?: AbortSignal) => {
    const isInitial = get().activeJob?.id !== id
    if (isInitial) {
      set({ detailLoading: true, detailError: null })
    }

    try {
      const job = await jobsApi.getJob(id, signal)

      if (get().activeJobId !== id) {
        return null
      }

      set({
        activeJob: job,
        detailLoading: false,
        detailError: null,
      })
      return job
    } catch (error) {
      if (signal?.aborted) {
        return null
      }

      if (get().activeJobId !== id) {
        return null
      }

      set({
        detailLoading: false,
        detailError: getErrorMessage(error),
      })
      return null
    }
  }
