import { Navigate, createBrowserRouter } from 'react-router-dom'

import { MainLayout } from '../layouts/main'
import { HomePage } from '../pages/home'
import { JobPage } from '../pages/job'
import { JobsPage } from '../pages/jobs'
import { ROUTES } from './routes.constants'

/**
 * Дерево маршрутов приложения.
 */
export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: ROUTES.JOBS, element: <JobsPage /> },
      { path: ROUTES.JOB, element: <JobPage /> },
      { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
    ],
  },
])
