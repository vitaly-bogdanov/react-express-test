import { JOB_STATUS, URL_STATUS } from '../../../api/jobs'
import { useJobsStore } from '../../../state/jobs'
import { BUTTON_VARIANT } from '../ui'
import {
  Button,
  Card,
  ErrorText,
  Header,
  Id,
  MutedText,
  Progress,
  TitleBlock,
  UrlList,
  UrlRow,
} from './job-details.components'
import type { JobDetailsProps } from './job-details.types'

/**
 * Детали активного задания: прогресс, URL и кнопка отмены.
 */
export function JobDetails({ job, loading, error }: JobDetailsProps) {
  const cancelActiveJob = useJobsStore((state) => state.cancelActiveJob)
  const cancelLoading = useJobsStore((state) => state.cancelLoading)
  const cancelError = useJobsStore((state) => state.cancelError)

  if (loading && !job) {
    return (
      <Card>
        <MutedText>Загрузка деталей…</MutedText>
      </Card>
    )
  }

  if (error && !job) {
    return (
      <Card>
        <ErrorText>{error}</ErrorText>
      </Card>
    )
  }

  if (!job) {
    return (
      <Card>
        <MutedText>Выберите задание из списка.</MutedText>
      </Card>
    )
  }

  const processed = job.urls.filter(
    (url) =>
      url.status === URL_STATUS.SUCCESS ||
      url.status === URL_STATUS.ERROR ||
      url.status === URL_STATUS.CANCELLED,
  ).length
  const total = job.urls.length
  const canCancel =
    job.status !== JOB_STATUS.COMPLETED &&
    job.status !== JOB_STATUS.CANCELLED &&
    job.status !== JOB_STATUS.FAILED

  return (
    <Card>
      <Header>
        <TitleBlock>
          <Id>{job.id}</Id>
          <Progress>
            Статус: {job.status} · {processed} из {total} обработано
          </Progress>
        </TitleBlock>

        <Button
          type="button"
          $variant={BUTTON_VARIANT.DANGER}
          disabled={!canCancel || cancelLoading}
          onClick={() => void cancelActiveJob()}
        >
          {cancelLoading ? 'Отмена…' : 'Отменить задание'}
        </Button>
      </Header>

      {(error || cancelError) && <ErrorText>{error ?? cancelError}</ErrorText>}

      <UrlList>
        {job.urls.map((item, index) => (
          <UrlRow key={`${item.url}-${index}`} item={item} />
        ))}
      </UrlList>
    </Card>
  )
}
