import { useEffect, useMemo, useRef } from 'react'
import type { FilterState, Priority, TaskStatus } from '../../../types'
import { useTasksStore } from '../../../store/useTasksStore'

function parseCsv<T extends string>(v: string | null): T[] {
  return v ? (v.split(',').filter(Boolean) as T[]) : []
}

function encodeFilters(filters: FilterState): string {
  const params = new URLSearchParams()
  if (filters.statuses.length) params.set('status', filters.statuses.join(','))
  if (filters.priorities.length) params.set('priority', filters.priorities.join(','))
  if (filters.assignees.length) params.set('assignee', filters.assignees.join(','))
  if (filters.dueFrom) params.set('dueFrom', filters.dueFrom)
  if (filters.dueTo) params.set('dueTo', filters.dueTo)
  return params.toString()
}

function decodeFilters(search: string): FilterState {
  const params = new URLSearchParams(search)
  return {
    statuses: parseCsv<TaskStatus>(params.get('status')),
    priorities: parseCsv<Priority>(params.get('priority')),
    assignees: parseCsv<string>(params.get('assignee')),
    dueFrom: params.get('dueFrom') ?? undefined,
    dueTo: params.get('dueTo') ?? undefined,
  }
}

export function useFilters() {
  const filters = useTasksStore((s) => s.filters)
  const setFilters = useTasksStore((s) => s.setFilters)
  const clearFilters = useTasksStore((s) => s.clearFilters)
  const lastQueryRef = useRef<string>('')

  useEffect(() => {
    setFilters(() => decodeFilters(window.location.search))
  }, [setFilters])

  useEffect(() => {
    const qs = encodeFilters(filters)
    if (lastQueryRef.current === qs) return
    lastQueryRef.current = qs
    const next = `${window.location.pathname}${qs ? `?${qs}` : ''}`
    window.history.replaceState(null, '', next)
  }, [filters])

  useEffect(() => {
    const onPopState = () => setFilters(() => decodeFilters(window.location.search))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [setFilters])

  const hasActiveFilters = useMemo(() => {
    return (
      filters.statuses.length > 0 ||
      filters.priorities.length > 0 ||
      filters.assignees.length > 0 ||
      Boolean(filters.dueFrom) ||
      Boolean(filters.dueTo)
    )
  }, [filters])

  return { filters, setFilters, clearFilters, hasActiveFilters }
}
