import { useNavigate } from 'react-router-dom'

import { URL_STATUS } from '../../../api/jobs'
import { formatDate } from '../../../utils/date'
import { useJobsStore } from '../../../state/jobs'
import { ROUTES } from '../../routes'
import {
  Card,
  ErrorText,
  Id,
  ItemButton,
  List,
  Meta,
  MutedText,
  Row,
  Status,
} from './jobs-list.components'
import type { JobsListProps } from './jobs-list.types'

/**
 * Список заданий: краткая статистика и выбор активного.
 */
export function JobsList({ jobs, loading, error }: JobsListProps) {
  const navigate = useNavigate()
  const activeJobId = useJobsStore((state) => state.activeJobId)
  const selectJob = useJobsStore((state) => state.selectJob)

  /**
   * Делает задание активным и открывает страницу деталей.
   * @private
   */
  const onSelect = async (id: string) => {
    await selectJob(id)
    navigate(ROUTES.job(id))
  }

  return (
    <Card>
      {loading && <MutedText>Загрузка списка…</MutedText>}
      {error && <ErrorText>{error}</ErrorText>}
      {!loading && !error && jobs.length === 0 && (
        <MutedText>Пока нет заданий. Создайте первое на главной.</MutedText>
      )}

      {jobs.length > 0 && (
        <List>
          {jobs.map((job) => (
            <li key={job.id}>
              <ItemButton
                type="button"
                $active={job.id === activeJobId}
                onClick={() => void onSelect(job.id)}
              >
                <Row>
                  <Id>{job.id}</Id>
                  <Status>{job.status}</Status>
                </Row>
                <Row>
                  <Meta>{formatDate(job.createdAt)}</Meta>
                  <Meta>
                    {[
                      `urls: ${job.urlsCount}`,
                      `${URL_STATUS.PENDING}: ${job.pendingCount}`,
                      `${URL_STATUS.IN_PROGRESS}: ${job.inProgressCount}`,
                      `${URL_STATUS.SUCCESS}: ${job.successCount}`,
                      `${URL_STATUS.ERROR}: ${job.errorCount}`,
                      `${URL_STATUS.CANCELLED}: ${job.cancelledCount}`,
                    ].join(' · ')}
                  </Meta>
                </Row>
              </ItemButton>
            </li>
          ))}
        </List>
      )}
    </Card>
  )
}
