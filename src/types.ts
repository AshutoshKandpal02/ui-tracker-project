export type TaskStatus = 'todo' | 'in_progress' | 'in_review' | 'done'
export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type ViewMode = 'kanban' | 'list' | 'timeline'

export interface Assignee {
  id: string
  name: string
  color: string
}

export interface Task {
  id: string
  title: string
  titleLower: string
  description: string
  assigneeId: string
  priority: Priority
  status: TaskStatus
  startDate?: string
  startAt?: number
  dueDate: string
  dueAt: number
}

export type TasksById = Record<string, Task>

export interface FilterState {
  statuses: TaskStatus[]
  priorities: Priority[]
  assignees: string[]
  dueFrom?: string
  dueTo?: string
}

export interface PresenceUser {
  id: string
  name: string
  color: string
  viewingTaskId: string
}
