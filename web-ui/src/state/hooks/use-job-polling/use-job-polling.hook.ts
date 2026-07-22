import { useEffect } from 'react'

import { useJobsStore } from '../../jobs'
import { startJobPolling } from './use-job-polling.helper'

/**
 * Периодически опрашивает GET /api/jobs/:id, пока статус не финальный.
 * При смене jobId останавливает предыдущий опрос; stale-ответы игнорируются в store.
 */
export function useJobPolling(jobId: string | null) {
  const refreshActiveJob = useJobsStore((state) => state.refreshActiveJob)
  const fetchJobs = useJobsStore((state) => state.fetchJobs)
  const setActiveJobId = useJobsStore((state) => state.setActiveJobId)
  const activeJob = useJobsStore((state) => state.activeJob)

  useEffect(() => {
    if (!jobId) {
      return
    }

    setActiveJobId(jobId)

    return startJobPolling({
      jobId,
      refreshActiveJob,
      fetchJobs,
    })
  }, [jobId, refreshActiveJob, fetchJobs, setActiveJobId])

  return activeJob?.id === jobId ? activeJob : null
}
