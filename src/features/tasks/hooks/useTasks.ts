import { useMemo } from 'react'
import type { Task } from '../../../types'
import { useTasksStore } from '../../../store/useTasksStore'

export function useFilteredTaskIds(): string[] {
  const taskIds = useTasksStore((s) => s.taskIds)
  const tasksById = useTasksStore((s) => s.tasksById)
  const filters = useTasksStore((s) => s.filters)

  return useMemo(() => {
    const hasStatusFilter = filters.statuses.length > 0
    const hasPriorityFilter = filters.priorities.length > 0
    const hasAssigneeFilter = filters.assignees.length > 0
    const hasDueFromFilter = Boolean(filters.dueFrom)
    const hasDueToFilter = Boolean(filters.dueTo)
    const hasAnyFilter =
      hasStatusFilter || hasPriorityFilter || hasAssigneeFilter || hasDueFromFilter || hasDueToFilter
    if (!hasAnyFilter) return taskIds

    const statusSet = hasStatusFilter ? new Set(filters.statuses) : undefined
    const prioritySet = hasPriorityFilter ? new Set(filters.priorities) : undefined
    const assigneeSet = hasAssigneeFilter ? new Set(filters.assignees) : undefined
    const dueFrom = filters.dueFrom ? new Date(filters.dueFrom).getTime() : undefined
    const dueTo = filters.dueTo ? new Date(filters.dueTo).getTime() : undefined

    return taskIds.filter((taskId) => {
      const task = tasksById[taskId]
      if (!task) return false
      if (statusSet && !statusSet.has(task.status)) return false
      if (prioritySet && !prioritySet.has(task.priority)) return false
      if (assigneeSet && !assigneeSet.has(task.assigneeId)) return false
      if (dueFrom && task.dueAt < dueFrom) return false
      if (dueTo && task.dueAt > dueTo) return false
      return true
    })
  }, [taskIds, tasksById, filters])
}

export function useTasks(): Task[] {
  const ids = useFilteredTaskIds()
  const tasksById = useTasksStore((s) => s.tasksById)

  return useMemo(() => ids.map((id) => tasksById[id]).filter(Boolean), [ids, tasksById])
}
