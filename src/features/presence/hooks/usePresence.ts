import { useEffect } from 'react'
import { useTasksStore } from '../../../store/useTasksStore'

export function usePresence() {
  const taskIds = useTasksStore((s) => s.taskIds)
  const isDataReady = useTasksStore((s) => s.isDataReady)
  const setPresenceUsers = useTasksStore((s) => s.setPresenceUsers)

  useEffect(() => {
    if (!isDataReady || !taskIds.length) return
    if (document.visibilityState !== 'visible') return
    let intervalId: number | undefined
    const startupDelay = import.meta.env.PROD ? 7000 : 3000
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setPresenceUsers((prev) =>
          prev.map((u) => ({
            ...u,
            viewingTaskId: taskIds[Math.floor(Math.random() * taskIds.length)],
          })),
        )
      }, 3500)
    }, startupDelay)

    return () => {
      window.clearTimeout(startTimer)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [isDataReady, setPresenceUsers, taskIds])
}
