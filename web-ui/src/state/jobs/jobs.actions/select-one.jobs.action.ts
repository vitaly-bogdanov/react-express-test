import type { JobsStoreGet, JobsStoreSet } from '../jobs.types'

/**
 * Выбирает активное задание и сразу подгружает полный job.
 */
export const selectOneJobsAction =
  (set: JobsStoreSet, get: JobsStoreGet) => async (id: string) => {
    set({
      activeJobId: id,
      activeJob: null,
      detailError: null,
      cancelError: null,
    })
    await get().refreshActiveJob(id)
  }
