import { JOB_STATUS } from '../../../api/jobs'
import type { JobListItem } from '../../../api/jobs'
import { POLL_INTERVAL_MS } from '../use-job-polling/use-job-polling.constants'

/**
 * Есть ли в списке задания, которые ещё обрабатываются.
 */
export function hasNonFinalJobs(jobs: JobListItem[]): boolean {
  return jobs.some(
    (job) =>
      job.status === JOB_STATUS.PENDING ||
      job.status === JOB_STATUS.IN_PROGRESS,
  )
}

type StartJobsListPollingParams = {
  fetchJobs: (options?: { silent?: boolean }) => Promise<void>
  getJobs: () => JobListItem[]
}

/**
 * Периодически опрашивает GET /api/jobs, пока есть незавершённые задания.
 * Возвращает cleanup: остановка таймера.
 */
export function startJobsListPolling({
  fetchJobs,
  getJobs,
}: StartJobsListPollingParams): () => void {
  let timerId: number | undefined
  let stopped = false

  const tick = async () => {
    if (stopped) {
      return
    }

    await fetchJobs({ silent: true })
    if (stopped) {
      return
    }

    if (!hasNonFinalJobs(getJobs())) {
      return
    }

    timerId = window.setTimeout(() => {
      void tick()
    }, POLL_INTERVAL_MS)
  }

  timerId = window.setTimeout(() => {
    void tick()
  }, POLL_INTERVAL_MS)

  return () => {
    stopped = true
    if (timerId !== undefined) {
      window.clearTimeout(timerId)
    }
  }
}
