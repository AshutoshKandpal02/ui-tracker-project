import { useMemo } from 'react'
import { useTasksStore } from '../../../store/useTasksStore'
import { PresenceAvatar } from './PresenceAvatar'

export function PresenceBar() {
  const users = useTasksStore((s) => s.presenceUsers)
  const visibleUsers = users.slice(0, 4)
  const overflow = Math.max(0, users.length - visibleUsers.length)
  const countLabel = useMemo(() => `${users.length} people viewing this board`, [users.length])

  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
      <p className="text-sm font-medium text-slate-700">{countLabel}</p>
      <div className="flex items-center">
        {visibleUsers.map((u, idx) => (
          <div key={u.id} className={idx ? '-ml-2' : ''}>
            <PresenceAvatar name={u.name} colorClass={u.color} />
          </div>
        ))}
        {overflow > 0 && (
          <div className="-ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-[10px] font-semibold text-slate-700">
            +{overflow}
          </div>
        )}
      </div>
    </div>
  )
}
