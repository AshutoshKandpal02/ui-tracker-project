import { memo } from 'react'
import type { Priority } from '../../types'
import { useFilteredTaskIds } from '../../features/tasks/hooks/useTasks'
import { useTasksStore } from '../../store/useTasksStore'

const colorMap: Record<Priority, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-yellow-500',
  low: 'bg-green-500',
}

const DAY_WIDTH = 38

export function TimelineView() {
  const taskIds = useFilteredTaskIds()
  const tasksById = useTasksStore((s) => s.tasksById)
  const now = new Date()
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  const daysInMonth = monthEnd.getDate()
  const days = Array.from({ length: daysInMonth }, (_, idx) => idx + 1)
  const timelineWidth = daysInMonth * DAY_WIDTH

  const bars = taskIds.slice(0, 180).flatMap((taskId) => {
    const task = tasksById[taskId]
    if (!task) return []
    const due = new Date(task.dueAt)
    const start = new Date(task.startAt ?? task.dueAt)
    const startDay = Math.max(1, start.getDate())
    const endDay = Math.min(daysInMonth, due.getDate())
    const width = Math.max(1, endDay - startDay + 1)
    return [{ taskId, title: task.title, priority: task.priority, hasStartDate: Boolean(task.startDate), startDay, width }]
  })

  const todayOffset = (now.getDate() - 1) * DAY_WIDTH

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <div className="min-w-[1200px] p-4">
        <div className="relative mb-2 ml-56 flex">
          {days.map((day) => (
            <div key={day} style={{ width: DAY_WIDTH }} className="text-center text-xs text-slate-500">
              {day}
            </div>
          ))}
          <div className="absolute bottom-0 top-0 w-0.5 bg-indigo-500" style={{ left: todayOffset }} />
        </div>
        <div className="relative space-y-2">
          <div className="pointer-events-none absolute bottom-0 top-0 ml-56 w-0.5 bg-indigo-500" style={{ left: todayOffset }} />
          {bars.map(({ taskId, title, priority, hasStartDate, startDay, width }) => (
            <TimelineRow
              key={taskId}
              title={title}
              priority={priority}
              hasStartDate={hasStartDate}
              startDay={startDay}
              width={width}
              timelineWidth={timelineWidth}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const TimelineRow = memo(function TimelineRow({
  title,
  priority,
  hasStartDate,
  startDay,
  width,
  timelineWidth,
}: {
  title: string
  priority: Priority
  hasStartDate: boolean
  startDay: number
  width: number
  timelineWidth: number
}) {
  return (
    <div className="flex items-center">
      <div className="w-56 truncate pr-3 text-sm text-slate-700">{title}</div>
      <div className="relative h-8" style={{ width: timelineWidth }}>
        <div
          className={`absolute top-1 h-6 rounded ${colorMap[priority]} px-2 text-xs leading-6 text-white transition-opacity`}
          style={{ left: (startDay - 1) * DAY_WIDTH, width: width * DAY_WIDTH - 4 }}
        >
          {hasStartDate ? '' : '• '}
        </div>
      </div>
    </div>
  )
})
