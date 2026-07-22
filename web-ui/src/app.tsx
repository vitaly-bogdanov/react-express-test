import { RouterProvider } from 'react-router-dom'

import { router } from './view/routes'

/**
 * Корневой компонент: подключает роутер.
 */
export function App() {
  return <RouterProvider router={router} />
}
