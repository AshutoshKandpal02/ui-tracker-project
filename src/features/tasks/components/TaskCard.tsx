import { memo, useCallback, type PointerEvent } from 'react'
import type { PresenceUser, Task } from '../../../types'
import { ASSIGNEES, useTasksStore } from '../../../store/useTasksStore'
import { formatDueLabel } from '../../../utils/dateHelpers'
import { Avatar } from './Avatar'
import { PriorityBadge } from './PriorityBadge'
import { PresenceAvatar } from '../../presence/components/PresenceAvatar'

const EMPTY_PRESENCE: PresenceUser[] = []

interface TaskCardProps {
  taskId: string
  draggable?: boolean
  onPointerDown?: (e: PointerEvent<HTMLDivElement>, taskId: string) => void
  placeholder?: boolean
}

function TaskCardImpl({ taskId, draggable = false, onPointerDown, placeholder = false }: TaskCardProps) {
  const task = useTasksStore((s) => s.tasksById[taskId]) as Task | undefined
  const presence = useTasksStore((s) => s.presenceByTaskId[taskId] ?? EMPTY_PRESENCE)
  const onDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e, taskId)
    },
    [onPointerDown, taskId],
  )

  if (!task) return null

  const assignee = ASSIGNEES.find((u) => u.id === task.assigneeId) ?? ASSIGNEES[0]
  const due = formatDueLabel(task.dueAt)

  if (placeholder) {
    return <div className="h-[132px] rounded-lg border-2 border-dashed border-slate-300 bg-slate-50" />
  }

  return (
    <div
      data-task-id={task.id}
      className="rounded-lg border border-slate-200 bg-white p-3 transition hover:border-slate-300"
      onPointerDown={draggable ? onDown : undefined}
    >
      <p className="line-clamp-2 text-sm font-semibold text-slate-900">{task.title}</p>
      <div className="mt-3 flex items-center justify-between">
        <Avatar name={assignee.name} colorClass={assignee.color} />
        <PriorityBadge priority={task.priority} />
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span
          className={`text-xs font-medium ${
            due.tone === 'overdue' ? 'text-red-600' : due.tone === 'today' ? 'text-indigo-600' : 'text-slate-500'
          }`}
        >
          {due.text}
        </span>
        <div className="flex items-center">
          {presence.slice(0, 2).map((u, idx) => (
            <div key={u.id} className={idx ? '-ml-2' : ''}>
              <PresenceAvatar name={u.name} colorClass={u.color} />
            </div>
          ))}
          {presence.length > 2 && (
            <span className="-ml-2 rounded-full bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
              +{presence.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export const TaskCard = memo(TaskCardImpl)
