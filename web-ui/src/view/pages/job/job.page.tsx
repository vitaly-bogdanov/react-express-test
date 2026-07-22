import { useParams } from 'react-router-dom'

import { JobDetails } from '../../components/job-details'
import { Page, PageLead, PageTitle } from '../../components/ui'
import { useJobPolling } from '../../../state/hooks/use-job-polling'
import { ROUTES, type JobRouteParams } from '../../routes'
import { useJobsStore } from '../../../state/jobs'
import { BackLink } from './job.components'

/**
 * Страница деталей задания с периодическим опросом статуса.
 */
export function JobPage() {
  const { id } = useParams<JobRouteParams>()
  const jobId = id ?? null
  const job = useJobPolling(jobId)
  const detailLoading = useJobsStore((state) => state.detailLoading)
  const detailError = useJobsStore((state) => state.detailError)

  return (
    <Page>
      <BackLink to={ROUTES.JOBS}>← К списку заданий</BackLink>
      <div>
        <PageTitle>Детали задания</PageTitle>
        <PageLead>
          Статус обновляется автоматически, пока задание не завершено.
        </PageLead>
      </div>
      <JobDetails job={job} loading={detailLoading} error={detailError} />
    </Page>
  )
}
