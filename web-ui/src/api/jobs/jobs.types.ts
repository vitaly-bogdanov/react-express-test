import { JOB_STATUS, URL_STATUS } from './jobs.constants'

export type JobStatus = (typeof JOB_STATUS)[keyof typeof JOB_STATUS]
export type UrlStatus = (typeof URL_STATUS)[keyof typeof URL_STATUS]

export type JobUrl = {
  url: string
  status: UrlStatus
  httpStatus?: number
  error?: string
  startedAt?: string
  finishedAt?: string
  durationMs?: number
}

export type Job = {
  id: string
  createdAt: string
  status: JobStatus
  urls: JobUrl[]
}

export type CreateJobBody = {
  urls: string[]
}

export type CreateJobResponse = {
  jobId: string
}

export type JobListItem = {
  id: string
  createdAt: string
  status: JobStatus
  urlsCount: number
  pendingCount: number
  inProgressCount: number
  successCount: number
  errorCount: number
  cancelledCount: number
}
