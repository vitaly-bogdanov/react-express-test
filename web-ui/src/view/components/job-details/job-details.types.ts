import type { Job, JobUrl } from '../../../api/jobs'

export type JobDetailsProps = {
  job: Job | null
  loading: boolean
  error: string | null
}

export type UrlRowProps = {
  item: JobUrl
}
