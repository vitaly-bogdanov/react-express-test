import { useEffect } from 'react'

import { JobsList } from '../../components/jobs-list'
import { Page, PageLead, PageTitle } from '../../components/ui'
import { useJobsStore } from '../../../state/jobs'

/**
 * Страница списка заданий; при монтировании загружает список.
 */
export function JobsPage() {
  const jobs = useJobsStore((state) => state.jobs)
  const listLoading = useJobsStore((state) => state.listLoading)
  const listError = useJobsStore((state) => state.listError)
  const fetchJobs = useJobsStore((state) => state.fetchJobs)

  useEffect(() => {
    void fetchJobs()
  }, [fetchJobs])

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
