import type { Job } from '../../../api/jobs'

export type StartJobPollingParams = {
  jobId: string
  refreshActiveJob: (id: string, signal?: AbortSignal) => Promise<Job | null>
  fetchJobs: () => Promise<void>
}
