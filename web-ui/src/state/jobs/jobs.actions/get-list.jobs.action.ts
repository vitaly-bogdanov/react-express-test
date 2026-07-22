import { jobsApi } from '../../../api/jobs'
import { getErrorMessage } from '../../../utils/error'
import type {
  FetchJobsOptions,
  JobsStoreGet,
  JobsStoreSet,
} from '../jobs.types'

/**
 * Загружает список заданий с сервера.
 */
export const getListJobsAction =
  (set: JobsStoreSet, _get: JobsStoreGet) =>
  async (options: FetchJobsOptions = {}) => {
    if (!options.silent) {
      set({ listLoading: true, listError: null })
    }

    try {
      const jobs = await jobsApi.getJobs()
      set({ jobs, listLoading: false })
    } catch (error) {
      if (options.silent) {
        set({ listLoading: false })
        return
      }

      set({ listLoading: false, listError: getErrorMessage(error) })
    }
  }
