import { useEffect } from 'react'
import type { TasksById } from '../../../types'
import { useTasksStore } from '../../../store/useTasksStore'
import { generateTasksInChunks } from '../../../utils/taskGenerator'

export function useBootstrapTasks() {
  const isDataReady = useTasksStore((s) => s.isDataReady)
  const initializeTasks = useTasksStore((s) => s.initializeTasks)

  useEffect(() => {
    if (isDataReady) return
    let cancelled = false

    const boot = async () => {
      const tasks = await generateTasksInChunks(520, 80)
      if (cancelled) return
      const taskIds = tasks.map((task) => task.id)
      const tasksById = tasks.reduce<TasksById>((acc, task) => {
        acc[task.id] = task
        return acc
      }, {})
      initializeTasks(taskIds, tasksById)
    }

    const timer = window.setTimeout(boot, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [initializeTasks, isDataReady])
}
