import type { Job, JobListItem } from '../../api/jobs'
import type { StoreApi } from 'zustand'

export type FetchJobsOptions = {
  /** Не показывать listLoading (для фонового polling). */
  silent?: boolean
}

export type JobsState = {
  jobs: JobListItem[]
  activeJobId: string | null // Id выбранного / открытого задания.
  activeJob: Job | null // Полный job с URL, статусами и HTTP-кодами (не сводка из списка).

  listLoading: boolean // Загрузка списка заданий (GET /api/jobs).
  listError: string | null // Ошибка загрузки списка.
  createLoading: boolean // Создание задания (POST /api/jobs).
  createError: string | null // Ошибка создания задания.
  detailLoading: boolean // Загрузка полного job (GET /api/jobs/:id).
  detailError: string | null // Ошибка загрузки полного job.
  cancelLoading: boolean // Отмена активного задания (DELETE /api/jobs/:id).
  cancelError: string | null // Ошибка отмены задания.

  fetchJobs: (options?: FetchJobsOptions) => Promise<void>
  createJob: (urls: string[]) => Promise<string>
  selectJob: (id: string) => Promise<void>
  refreshActiveJob: (id: string, signal?: AbortSignal) => Promise<Job | null>
  cancelActiveJob: () => Promise<void>
  setActiveJobId: (id: string | null) => void
}

export type JobsStoreSet = StoreApi<JobsState>['setState']
export type JobsStoreGet = StoreApi<JobsState>['getState']
