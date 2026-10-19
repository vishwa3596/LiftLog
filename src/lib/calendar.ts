import { CalendarDayEntry, CompletedSession } from '../types'

export const localDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export const getCalendarMonth = (
  visibleMonth: Date,
  sessions: CompletedSession[],
): CalendarDayEntry[] => {
  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1)
  const monthEnd = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0)
  const startOffset = (monthStart.getDay() + 6) % 7
  const cellCount = Math.ceil((startOffset + monthEnd.getDate()) / 7) * 7

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(monthStart)
    date.setDate(index - startOffset + 1)
    const dateKey = localDateKey(date)
    const workouts = sessions.filter(
      (session) => localDateKey(new Date(session.finishedAt)) === dateKey,
    )

    return { dateKey, date, workouts, active: workouts.length > 0 }
  })
}
