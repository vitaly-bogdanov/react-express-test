import { useEffect } from 'react'

import { useJobsStore } from '../../jobs'
import {
  hasNonFinalJobs,
  startJobsListPolling,
} from './use-jobs-list-polling.helper'

/**
 * Загружает список заданий и опрашивает его, пока есть незавершённые jobs.
 */
export function useJobsListPolling() {
  const jobs = useJobsStore((state) => state.jobs)
  const fetchJobs = useJobsStore((state) => state.fetchJobs)
  const hasActiveJobs = hasNonFinalJobs(jobs)

  useEffect(() => {
    void fetchJobs()
  }, [fetchJobs])

  useEffect(() => {
    if (!hasActiveJobs) {
      return
    }

    return startJobsListPolling({
      fetchJobs,
      getJobs: () => useJobsStore.getState().jobs,
    })
  }, [hasActiveJobs, fetchJobs])
}
