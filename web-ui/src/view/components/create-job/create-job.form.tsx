import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { parseUrls } from '../../../utils/url'
import { useJobsStore } from '../../../state/jobs'
import { ROUTES } from '../../routes'
import { BUTTON_VARIANT } from '../ui'
import {
  Button,
  Card,
  ErrorText,
  Form,
  Hint,
  Label,
  TextArea,
} from './create-job.components'

/**
 * Форма создания задания: URL по строкам → POST → переход к деталям.
 */
export function CreateJobForm() {
  const navigate = useNavigate()
  const createJob = useJobsStore((state) => state.createJob)
  const createLoading = useJobsStore((state) => state.createLoading)
  const createError = useJobsStore((state) => state.createError)
  const [text, setText] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  /**
   * Отправляет форму и открывает страницу нового задания.
   * @private
   */
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const urls = parseUrls(text)

    if (urls.length === 0) {
      setLocalError('Добавьте хотя бы один URL')
      return
    }

    setLocalError(null)

    try {
      const jobId = await createJob(urls)
      navigate(ROUTES.job(jobId))
    } catch {
      // ошибка уже в store
    }
  }

  return (
    <Card>
      <Form onSubmit={(event) => void onSubmit(event)}>
        <Label htmlFor="urls">
          URL для проверки
          <Hint>Каждый URL с новой строки</Hint>
          <TextArea
            id="urls"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={'https://example.com\nhttps://httpbin.org/status/200'}
            disabled={createLoading}
          />
        </Label>

        {(localError || createError) && (
          <ErrorText>{localError ?? createError}</ErrorText>
        )}

        <Button
          type="submit"
          $variant={BUTTON_VARIANT.PRIMARY}
          disabled={createLoading}
        >
          {createLoading ? 'Создание…' : 'Запустить проверку'}
        </Button>
      </Form>
    </Card>
  )
}
