import { usePresence } from '../features/presence/hooks/usePresence'
import { useBootstrapTasks } from '../features/tasks/hooks/useBootstrapTasks'
import { AppProviders } from './providers'
import { AppRoutes } from './routes'

export default function App() {
  useBootstrapTasks()
  usePresence()

  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  )
}
