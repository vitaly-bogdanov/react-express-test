import { jobsApi } from '../../../api/jobs'
import { getErrorMessage } from '../../../utils/error'
import type { JobsStoreGet, JobsStoreSet } from '../jobs.types'

/**
 * Загружает список заданий с сервера.
 */
export const getListJobsAction =
  (set: JobsStoreSet, _get: JobsStoreGet) => async () => {
    set({ listLoading: true, listError: null })

    try {
      const jobs = await jobsApi.getJobs()
      set({ jobs, listLoading: false })
    } catch (error) {
      set({ listLoading: false, listError: getErrorMessage(error) })
    }
  }
