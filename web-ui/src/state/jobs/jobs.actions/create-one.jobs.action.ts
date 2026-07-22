import { jobsApi } from '../../../api/jobs'
import { getErrorMessage } from '../../../utils/error'
import type { JobsStoreGet, JobsStoreSet } from '../jobs.types'

/**
 * Создаёт задание, делает его активным и обновляет список.
 */
export const createOneJobsAction =
  (set: JobsStoreSet, get: JobsStoreGet) => async (urls: string[]) => {
    set({ createLoading: true, createError: null })

    try {
      const { jobId } = await jobsApi.createJob(urls)
      set({
        createLoading: false,
        activeJobId: jobId,
        activeJob: null,
      })
      await get().fetchJobs()
      return jobId
    } catch (error) {
      set({ createLoading: false, createError: getErrorMessage(error) })
      throw error
    }
  }
