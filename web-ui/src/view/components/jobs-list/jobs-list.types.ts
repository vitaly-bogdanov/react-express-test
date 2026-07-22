import type { JobListItem } from '../../../api/jobs'

export type JobsListProps = {
  jobs: JobListItem[]
  loading: boolean
  error: string | null
}

export type ItemButtonProps = {
  $active: boolean
}
