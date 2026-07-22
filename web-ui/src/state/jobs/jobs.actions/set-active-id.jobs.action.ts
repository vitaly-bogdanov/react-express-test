import type { JobsStoreGet, JobsStoreSet } from '../jobs.types'

/**
 * Меняет activeJobId; при null сбрасывает полный job и ошибки.
 */
export const setActiveIdJobsAction =
  (set: JobsStoreSet, _get: JobsStoreGet) => (id: string | null) => {
    set({
      activeJobId: id,
      ...(id === null
        ? { activeJob: null, detailError: null, cancelError: null }
        : {}),
    })
  }
