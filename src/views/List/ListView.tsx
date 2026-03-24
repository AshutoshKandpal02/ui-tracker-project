import { memo, useCallback, useMemo, useRef, useState, type ChangeEvent } from 'react'
import { ASSIGNEES } from '../../store/useTasksStore'
import type { Priority, TaskStatus } from '../../types'
import { useTaskActions } from '../../features/tasks/hooks/useTaskActions'
import { useFilteredTaskIds } from '../../features/tasks/hooks/useTasks'
import { PriorityBadge } from '../../features/tasks/components/PriorityBadge'
import { useVirtualScroll } from './useVirtualScroll'
import { useTasksStore } from '../../store/useTasksStore'

type SortKey = 'title' | 'priority' | 'dueDate'

const priorityOrder: Record<Priority, number> = { critical: 0, high: 1, medium: 2, low: 3 }
const rowHeight = 58
const viewportHeight = 520
const dateFormatter = new Intl.DateTimeFormat(undefined)

export function ListView() {
  const taskIds = useFilteredTaskIds()
  const tasksById = useTasksStore((s) => s.tasksById)
  const updateTaskStatus = useTaskActions()
  const [sortKey, setSortKey] = useState<SortKey>('dueDate')
  const [scrollTop, setScrollTop] = useState(0)
  const rafRef = useRef<number | null>(null)

  const sortedIds = useMemo(() => {
    const copy = [...taskIds]
    copy.sort((aId, bId) => {
      const a = tasksById[aId]
      const b = tasksById[bId]
      if (!a || !b) return 0
      if (sortKey === 'title') return a.titleLower.localeCompare(b.titleLower)
      if (sortKey === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority]
      return a.dueAt - b.dueAt
    })
    return copy
  }, [sortKey, taskIds, tasksById])

  const { startIndex, endIndex, topPadding, totalHeight } = useVirtualScroll(
    sortedIds.length,
    rowHeight,
    viewportHeight,
    scrollTop,
  )
  const visibleRowIds = useMemo(() => sortedIds.slice(startIndex, endIndex), [sortedIds, startIndex, endIndex])
  const onScroll = useCallback((nextScrollTop: number) => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    rafRef.current = window.requestAnimationFrame(() => setScrollTop(nextScrollTop))
  }, [])
  const onSetSortKey = useCallback((nextSort: SortKey) => setSortKey(nextSort), [])

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
        <Header label="Title" active={sortKey === 'title'} onClick={onSetSortKey} sortKey="title" />
        <div>Assignee</div>
        <Header label="Priority" active={sortKey === 'priority'} onClick={onSetSortKey} sortKey="priority" />
        <Header label="Due Date" active={sortKey === 'dueDate'} onClick={onSetSortKey} sortKey="dueDate" />
        <div>Status</div>
      </div>
      <div className="overflow-auto" style={{ height: viewportHeight }} onScroll={(e) => onScroll(e.currentTarget.scrollTop)}>
        <div style={{ height: totalHeight, position: 'relative' }}>
          <div style={{ transform: `translate3d(0, ${topPadding}px, 0)` }}>
            {visibleRowIds.map((taskId) => (
              <Row key={taskId} taskId={taskId} onStatusChange={updateTaskStatus} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const Header = memo(function Header({
  label,
  active,
  onClick,
  sortKey,
}: {
  label: string
  active: boolean
  onClick: (nextSort: SortKey) => void
  sortKey: SortKey
}) {
  return (
    <button onClick={() => onClick(sortKey)} className="inline-flex items-center gap-1 text-left">
      {label}
      <span className={`text-[10px] ${active ? 'text-indigo-600' : 'text-slate-400'}`}>{active ? '●' : '○'}</span>
    </button>
  )
})

const Row = memo(function Row({
  taskId,
  onStatusChange,
}: {
  taskId: string
  onStatusChange: (taskId: string, status: TaskStatus) => void
}) {
  const task = useTasksStore((s) => s.tasksById[taskId])
  const onChange = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => onStatusChange(taskId, e.target.value as TaskStatus),
    [onStatusChange, taskId],
  )
  if (!task) return null
  const assignee = ASSIGNEES.find((a) => a.id === task.assigneeId)
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] items-center border-b border-slate-100 px-4 text-sm" style={{ height: rowHeight }}>
      <p className="truncate pr-2 text-slate-800">{task.title}</p>
      <p className="text-slate-600">{assignee?.name ?? 'Unassigned'}</p>
      <PriorityBadge priority={task.priority} />
      <p className="text-slate-600">{dateFormatter.format(task.dueAt)}</p>
      <select
        className="rounded border border-slate-300 px-2 py-1 text-xs"
        value={task.status}
        onChange={onChange}
      >
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="in_review">In Review</option>
        <option value="done">Done</option>
      </select>
    </div>
  )
})
