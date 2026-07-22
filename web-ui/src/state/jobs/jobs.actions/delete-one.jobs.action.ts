import { jobsApi } from '../../../api/jobs'
import { getErrorMessage } from '../../../utils/error'
import type { JobsStoreGet, JobsStoreSet } from '../jobs.types'

/**
 * Отменяет активное задание и обновляет полный job со списком.
 */
export const deleteOneJobsAction =
  (set: JobsStoreSet, get: JobsStoreGet) => async () => {
    const { activeJobId } = get()
    if (!activeJobId) {
      return
    }

    set({ cancelLoading: true, cancelError: null })

    try {
      await jobsApi.cancelJob(activeJobId)

      if (get().activeJobId !== activeJobId) {
        set({ cancelLoading: false })
        return
      }

      await Promise.all([
        get().refreshActiveJob(activeJobId),
        get().fetchJobs(),
      ])
      set({ cancelLoading: false })
    } catch (error) {
      if (get().activeJobId !== activeJobId) {
        set({ cancelLoading: false })
        return
      }

      set({
        cancelLoading: false,
        cancelError: getErrorMessage(error),
      })
    }
  }
