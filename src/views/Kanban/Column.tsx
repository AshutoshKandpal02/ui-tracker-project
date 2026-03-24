import { memo, type PointerEvent } from 'react'
import type { TaskStatus } from '../../types'
import { TaskCard } from '../../features/tasks/components/TaskCard'

interface ColumnProps {
  title: string
  status: TaskStatus
  taskIds: string[]
  activeDrop: boolean
  draggingTaskId?: string
  onCardPointerDown: (e: PointerEvent<HTMLDivElement>, taskId: string) => void
}

function ColumnImpl({ title, status, taskIds, activeDrop, draggingTaskId, onCardPointerDown }: ColumnProps) {
  return (
    <section
      data-drop-status={status}
      className={`flex h-[calc(100vh-280px)] min-h-[450px] flex-col rounded-lg border ${
        activeDrop ? 'border-indigo-400 bg-indigo-50/30' : 'border-slate-200 bg-slate-50'
      }`}
    >
      <header className="flex items-center justify-between border-b border-slate-200 px-3 py-2">
        <h3 className="font-semibold text-slate-700">{title}</h3>
        <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-700">{taskIds.length}</span>
      </header>
      <div className="flex-1 space-y-2 overflow-y-auto p-2">
        {!taskIds.length ? (
          <div className="rounded-md border border-dashed border-slate-300 bg-white p-4 text-center text-sm text-slate-500">
            No tasks yet in this stage.
          </div>
        ) : (
          taskIds.map((taskId) =>
            taskId === draggingTaskId ? (
              <TaskCard key={taskId} taskId={taskId} placeholder />
            ) : (
              <TaskCard key={taskId} taskId={taskId} draggable onPointerDown={onCardPointerDown} />
            ),
          )
        )}
      </div>
    </section>
  )
}

export const Column = memo(ColumnImpl)
