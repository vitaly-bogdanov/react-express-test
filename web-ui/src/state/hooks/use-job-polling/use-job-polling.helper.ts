import { JOB_STATUS } from '../../../api/jobs'
import { POLL_INTERVAL_MS } from './use-job-polling.constants'
import type { StartJobPollingParams } from './use-job-polling.types'

/**
 * Запускает опрос GET /api/jobs/:id до финального статуса.
 * Возвращает cleanup: abort fetch и сброс таймера.
 */
export function startJobPolling({
  jobId,
  refreshActiveJob,
  fetchJobs,
}: StartJobPollingParams): () => void {
  const controller = new AbortController()
  let timerId: number | undefined
  let stopped = false

  const tick = async () => {
    if (stopped) {
      return
    }

    const job = await refreshActiveJob(jobId, controller.signal)
    if (stopped) {
      return
    }

    // Нет job - ошибка загрузки / abort / stale; не долбим API бесконечно.
    if (!job) {
      return
    }

    const isFinal =
      job.status === JOB_STATUS.COMPLETED ||
      job.status === JOB_STATUS.CANCELLED ||
      job.status === JOB_STATUS.FAILED

    if (isFinal) {
      void fetchJobs()
      return
    }

    timerId = window.setTimeout(() => {
      void tick()
    }, POLL_INTERVAL_MS)
  }

  void tick()

  return () => {
    stopped = true
    controller.abort()
    if (timerId !== undefined) {
      window.clearTimeout(timerId)
    }
  }
}
