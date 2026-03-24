import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import type { TaskStatus } from '../../types'
import { useTasksStore } from '../../store/useTasksStore'

interface DragState {
  taskId: string
  x: number
  y: number
  offsetX: number
  offsetY: number
}

export function useKanbanDnD(onDrop: (taskId: string, status: TaskStatus) => void) {
  const [drag, setDrag] = useState<DragState | null>(null)
  const [hoverStatus, setHoverStatus] = useState<TaskStatus | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const rafRef = useRef<number | null>(null)
  const tasksById = useTasksStore((s) => s.tasksById)

  useEffect(
    () => () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    },
    [],
  )

  const onPointerDown = useCallback((e: PointerEvent<HTMLDivElement>, taskId: string) => {
    e.preventDefault()
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
    ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
    const nextDrag: DragState = {
      taskId,
      x: rect.left,
      y: rect.top,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    }
    dragRef.current = nextDrag
    setDrag(nextDrag)
  }, [])

  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    const x = e.clientX - dragRef.current.offsetX
    const y = e.clientY - dragRef.current.offsetY
    dragRef.current = { ...dragRef.current, x, y }

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    rafRef.current = window.requestAnimationFrame(() => {
      if (dragRef.current) setDrag(dragRef.current)
    })

    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null
    const dropZone = el?.closest('[data-drop-status]') as HTMLElement | null
    const status = dropZone?.dataset.dropStatus as TaskStatus | undefined
    setHoverStatus(status ?? null)
  }, [])

  const onPointerUp = useCallback(() => {
    const current = dragRef.current
    if (!current) return
    if (hoverStatus) {
      onDrop(current.taskId, hoverStatus)
      dragRef.current = null
      setDrag(null)
      setHoverStatus(null)
      return
    }
    setTimeout(() => {
      dragRef.current = null
      setDrag(null)
      setHoverStatus(null)
    }, 220)
  }, [hoverStatus, onDrop])

  const draggedTask = drag ? tasksById[drag.taskId] : undefined

  return { drag, hoverStatus, draggedTask, onPointerDown, onPointerMove, onPointerUp }
}
