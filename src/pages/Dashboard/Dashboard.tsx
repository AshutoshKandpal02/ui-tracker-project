import { Suspense, lazy, useEffect, useMemo, useState, type ComponentType } from 'react'
import { useTasksStore } from '../../store/useTasksStore'
import { FilterBar } from '../../features/filters/components/FilterBar'
import { PresenceBar } from '../../features/presence/components/PresenceBar'
import { ViewSwitcher } from '../../app/ViewSwitcher'
import type { ViewMode } from '../../types'

const KanbanBoard = lazy(async () => {
  const mod = await import('../../views/Kanban/KanbanBoard')
  return { default: mod.KanbanBoard }
})
const ListView = lazy(async () => {
  const mod = await import('../../views/List/ListView')
  return { default: mod.ListView }
})
const TimelineView = lazy(async () => {
  const mod = await import('../../views/Timeline/TimelineView')
  return { default: mod.TimelineView }
})

export function Dashboard() {
  const view = useTasksStore((s) => s.view)
  const isDataReady = useTasksStore((s) => s.isDataReady)
  const setView = useTasksStore((s) => s.setView)
  const [showSecondaryUI, setShowSecondaryUI] = useState(false)
  const ActiveView = useMemo(() => {
    const map: Record<ViewMode, ComponentType> = {
      kanban: KanbanBoard,
      list: ListView,
      timeline: TimelineView,
    }
    return map[view]
  }, [view])

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    const idle = win.requestIdleCallback
    if (idle) {
      const id = idle(() => setShowSecondaryUI(true), { timeout: 1200 })
      return () => {
        win.cancelIdleCallback?.(id)
      }
    }

    const timer = window.setTimeout(() => setShowSecondaryUI(true), 600)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="mx-auto max-w-[1500px] space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Project Management Workspace</h1>
            <p className="text-sm text-slate-600">Shared in-memory state across Kanban, List, and Timeline views</p>
          </div>
          <ViewSwitcher value={view} onChange={setView} />
        </header>
        {showSecondaryUI ? (
          <>
            <PresenceBar />
            <FilterBar />
          </>
        ) : (
          <div className="h-12 rounded-lg border border-slate-200 bg-white" />
        )}
        {!isDataReady ? (
          <ViewLoadingSkeleton />
        ) : (
          <Suspense fallback={<ViewLoadingSkeleton />}>
            <ActiveView />
          </Suspense>
        )}
      </div>
    </main>
  )
}

function ViewLoadingSkeleton() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="h-6 w-52 animate-pulse rounded bg-slate-200" />
      <div className="mt-4 h-64 animate-pulse rounded bg-slate-100" />
    </div>
  )
}
