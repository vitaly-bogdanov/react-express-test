import { CreateJobForm } from '../../components/create-job'
import { Page, PageLead, PageTitle } from '../../components/ui'

/**
 * Страница создания задания.
 */
export function HomePage() {
  return (
    <Page>
      <div>
        <PageTitle>Создать задание</PageTitle>
        <PageLead>
          Укажите URL — по одному на строку — и запустите проверку.
        </PageLead>
      </div>
      <CreateJobForm />
    </Page>
  )
}
