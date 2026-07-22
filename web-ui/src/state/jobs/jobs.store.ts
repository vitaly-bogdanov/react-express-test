import { create } from 'zustand'

import {
  createOneJobsAction,
  deleteOneJobsAction,
  getListJobsAction,
  getOneJobsAction,
  selectOneJobsAction,
  setActiveIdJobsAction,
} from './jobs.actions'
import type { JobsState } from './jobs.types'

export const useJobsStore = create<JobsState>((set, get) => ({
  jobs: [],
  activeJobId: null, // Id выбранного / открытого задания.
  activeJob: null, // Полный job с URL, статусами и HTTP-кодами (не сводка из списка).

  listLoading: false, // Загрузка списка заданий (GET /api/jobs).
  listError: null, // Ошибка загрузки списка.
  createLoading: false, // Создание задания (POST /api/jobs).
  createError: null, // Ошибка создания задания.
  detailLoading: false, // Загрузка полного job (GET /api/jobs/:id).
  detailError: null, // Ошибка загрузки полного job.
  cancelLoading: false, // Отмена активного задания (DELETE /api/jobs/:id).
  cancelError: null, // Ошибка отмены задания.

  fetchJobs: getListJobsAction(set, get),
  createJob: createOneJobsAction(set, get),
  selectJob: selectOneJobsAction(set, get),
  refreshActiveJob: getOneJobsAction(set, get),
  cancelActiveJob: deleteOneJobsAction(set, get),
  setActiveJobId: setActiveIdJobsAction(set, get),
}))
