import { JobsList } from '../../components/jobs-list'
import { Page, PageLead, PageTitle } from '../../components/ui'
import { useJobsListPolling } from '../../../state/hooks/use-jobs-list-polling'
import { useJobsStore } from '../../../state/jobs'

/**
 * Страница списка заданий с периодическим обновлением статусов.
 */
export function JobsPage() {
  const jobs = useJobsStore((state) => state.jobs)
  const listLoading = useJobsStore((state) => state.listLoading)
  const listError = useJobsStore((state) => state.listError)

  useJobsListPolling()

  return (
    <Page>
      <div>
        <PageTitle>Список заданий</PageTitle>
        <PageLead>
          Выберите задание, чтобы сделать его активным и открыть детали.
        </PageLead>
      </div>
      <JobsList jobs={jobs} loading={listLoading} error={listError} />
    </Page>
  )
}
