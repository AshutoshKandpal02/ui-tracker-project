export const DAY_MS = 24 * 60 * 60 * 1000

export function isSameDay(dateA: Date, dateB: Date): boolean {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  )
}

export function diffInDays(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate())
  return Math.floor((b.getTime() - a.getTime()) / DAY_MS)
}

export function formatDueLabel(dueAt: number): { text: string; tone: 'normal' | 'today' | 'overdue' } {
  const now = new Date()
  const due = new Date(dueAt)
  const daysUntil = diffInDays(now, due)

  if (daysUntil === 0) {
    return { text: 'Due Today', tone: 'today' }
  }

  if (daysUntil < 0) {
    const overdueDays = Math.abs(daysUntil)
    if (overdueDays > 7) {
      return { text: `${overdueDays} days overdue`, tone: 'overdue' }
    }
    return { text: 'Overdue', tone: 'overdue' }
  }

  return { text: due.toLocaleDateString(), tone: 'normal' }
}
