import { create } from 'zustand'
import type { FilterState, PresenceUser, TaskStatus, TasksById, ViewMode } from '../types'
import { ASSIGNEES } from '../utils/taskGenerator'

interface TasksStore {
  view: ViewMode
  isDataReady: boolean
  taskIds: string[]
  tasksById: TasksById
  filters: FilterState
  presenceUsers: PresenceUser[]
  presenceByTaskId: Record<string, PresenceUser[]>
  setView: (view: ViewMode) => void
  setFilters: (updater: (prev: FilterState) => FilterState) => void
  clearFilters: () => void
  initializeTasks: (taskIds: string[], tasksById: TasksById) => void
  updateTaskStatus: (taskId: string, status: TaskStatus) => void
  setPresenceUsers: (updater: PresenceUser[] | ((prev: PresenceUser[]) => PresenceUser[])) => void
}

export const defaultFilters: FilterState = {
  statuses: [],
  priorities: [],
  assignees: [],
  dueFrom: undefined,
  dueTo: undefined,
}

const initialPresence: PresenceUser[] = [
  { id: 'p1', name: 'Mason', color: 'bg-blue-500', viewingTaskId: 'task-1' },
  { id: 'p2', name: 'Zoe', color: 'bg-violet-500', viewingTaskId: 'task-7' },
  { id: 'p3', name: 'Ethan', color: 'bg-emerald-500', viewingTaskId: 'task-13' },
]

function buildPresenceByTaskId(users: PresenceUser[]): Record<string, PresenceUser[]> {
  const byTask: Record<string, PresenceUser[]> = {}
  for (const user of users) {
    if (!byTask[user.viewingTaskId]) byTask[user.viewingTaskId] = []
    byTask[user.viewingTaskId].push(user)
  }
  return byTask
}

export const useTasksStore = create<TasksStore>((set) => ({
  view: 'list',
  isDataReady: false,
  taskIds: [],
  tasksById: {},
  filters: defaultFilters,
  presenceUsers: initialPresence,
  presenceByTaskId: buildPresenceByTaskId(initialPresence),
  setView: (view) => set({ view }),
  setFilters: (updater) =>
    set((state) => {
      const nextFilters = updater(state.filters)
      if (nextFilters === state.filters) return state
      return { filters: nextFilters }
    }),
  clearFilters: () => set({ filters: defaultFilters }),
  initializeTasks: (taskIds, tasksById) =>
    set((state) => {
      if (state.isDataReady) return state
      return {
        taskIds,
        tasksById,
        isDataReady: true,
      }
    }),
  updateTaskStatus: (taskId, status) =>
    set((state) => ({
      tasksById: {
        ...state.tasksById,
        [taskId]: {
          ...state.tasksById[taskId],
          status,
        },
      },
    })),
  setPresenceUsers: (updater) =>
    set((state) => {
      const nextUsers = typeof updater === 'function' ? updater(state.presenceUsers) : updater
      return {
        presenceUsers: nextUsers,
        presenceByTaskId: buildPresenceByTaskId(nextUsers),
      }
    }),
}))

export { ASSIGNEES }
