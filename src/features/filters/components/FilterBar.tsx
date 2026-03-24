import { useCallback, useMemo, type ChangeEvent } from 'react'
import { ASSIGNEES } from '../../../store/useTasksStore'
import { useFilters } from '../hooks/useFilters'
import { MultiSelect } from './MultiSelect'

const statuses = [
  { label: 'To Do', value: 'todo' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'In Review', value: 'in_review' },
  { label: 'Done', value: 'done' },
]

const priorities = [
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
]

export function FilterBar() {
  const { filters, setFilters, clearFilters, hasActiveFilters } = useFilters()
  const assigneeOptions = useMemo(() => ASSIGNEES.map((a) => ({ label: a.name, value: a.id })), [])
  const onStatusesChange = useCallback(
    (next: string[]) => setFilters((prev) => ({ ...prev, statuses: next as typeof prev.statuses })),
    [setFilters],
  )
  const onPrioritiesChange = useCallback(
    (next: string[]) => setFilters((prev) => ({ ...prev, priorities: next as typeof prev.priorities })),
    [setFilters],
  )
  const onAssigneesChange = useCallback((next: string[]) => setFilters((prev) => ({ ...prev, assignees: next })), [setFilters])
  const onDueFromChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setFilters((prev) => ({ ...prev, dueFrom: e.target.value || undefined })),
    [setFilters],
  )
  const onDueToChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setFilters((prev) => ({ ...prev, dueTo: e.target.value || undefined })),
    [setFilters],
  )

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-3">
      <MultiSelect label="Status" options={statuses} value={filters.statuses} onChange={onStatusesChange} />
      <MultiSelect label="Priority" options={priorities} value={filters.priorities} onChange={onPrioritiesChange} />
      <MultiSelect label="Assignee" options={assigneeOptions} value={filters.assignees} onChange={onAssigneesChange} />
      <input
        type="date"
        className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
        value={filters.dueFrom ? filters.dueFrom.slice(0, 10) : ''}
        onChange={onDueFromChange}
      />
      <input
        type="date"
        className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
        value={filters.dueTo ? filters.dueTo.slice(0, 10) : ''}
        onChange={onDueToChange}
      />
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="ml-auto rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          Clear Filters
        </button>
      )}
    </div>
  )
}
