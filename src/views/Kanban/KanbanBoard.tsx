import { useMemo } from 'react'
import { createPortal } from 'react-dom'
import type { TaskStatus } from '../../types'
import { useFilteredTaskIds } from '../../features/tasks/hooks/useTasks'
import { useTaskActions } from '../../features/tasks/hooks/useTaskActions'
import { TaskCard } from '../../features/tasks/components/TaskCard'
import { Column } from './Column'
import { useKanbanDnD } from './useKanbanDnD'
import { useTasksStore } from '../../store/useTasksStore'

const columns: { title: string; status: TaskStatus }[] = [
  { title: 'To Do', status: 'todo' },
  { title: 'In Progress', status: 'in_progress' },
  { title: 'In Review', status: 'in_review' },
  { title: 'Done', status: 'done' },
]

export function KanbanBoard() {
  const filteredTaskIds = useFilteredTaskIds()
  const tasksById = useTasksStore((s) => s.tasksById)
  const updateTaskStatus = useTaskActions()
  const { drag, draggedTask, hoverStatus, onPointerDown, onPointerMove, onPointerUp } = useKanbanDnD(updateTaskStatus)

  const grouped = useMemo(
    () => {
      const groups: Record<TaskStatus, string[]> = { todo: [], in_progress: [], in_review: [], done: [] }
      for (const taskId of filteredTaskIds) {
        const task = tasksById[taskId]
        if (!task) continue
        groups[task.status].push(taskId)
      }
      return groups
    },
    [filteredTaskIds, tasksById],
  )

  return (
    <div className="relative" onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => (
          <Column
            key={col.status}
            title={col.title}
            status={col.status}
            taskIds={grouped[col.status]}
            activeDrop={hoverStatus === col.status}
            draggingTaskId={drag?.taskId}
            onCardPointerDown={onPointerDown}
          />
        ))}
      </div>
      {draggedTask &&
        drag &&
        createPortal(
          <div
            className="pointer-events-none fixed z-[70] w-[280px] opacity-90 shadow-2xl transition-transform duration-75 will-change-transform"
            style={{ transform: `translate3d(${drag.x}px, ${drag.y}px, 0)` }}
          >
            <TaskCard taskId={draggedTask.id} />
          </div>,
          document.body,
        )}
    </div>
  )
}
