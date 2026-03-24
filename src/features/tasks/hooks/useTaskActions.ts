import { useTasksStore } from '../../../store/useTasksStore'

export function useTaskActions() {
  return useTasksStore((s) => s.updateTaskStatus)
}
