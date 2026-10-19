import { StyleSheet, Text, View } from 'react-native'
import { getCalendarMonth, localDateKey } from '../lib/calendar'
import { CompletedSession } from '../types'

type CalendarMonthProps = {
  sessions: CompletedSession[]
}

const getInitials = (routineName: string) =>
  routineName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
})

export function CalendarMonth({ sessions }: CalendarMonthProps) {
  const today = new Date()
  const days = getCalendarMonth(today, sessions)
  const activeDays = days.filter((day) => day.date.getMonth() === today.getMonth() && day.active).length

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{monthFormatter.format(today)}</Text>
      <Text style={styles.subtitle}>
        {activeDays} active {activeDays === 1 ? 'day' : 'days'} this month. Completed workouts are marked in red.
      </Text>

      <View style={styles.weekHeader}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label) => (
          <Text key={label} style={styles.weekHeaderText}>
            {label}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {days.map((day) => {
          const { date, dateKey, workouts } = day
          const inCurrentMonth = date.getMonth() === today.getMonth()
          const isToday = dateKey === localDateKey(today)

          return (
            <View
              key={dateKey}
              style={[
                styles.cell,
                !inCurrentMonth && styles.cellMuted,
                day.active && styles.cellActive,
                isToday && styles.cellToday,
              ]}
            >
              <Text style={[styles.dayNumber, !inCurrentMonth && styles.dayNumberMuted]}>
                {date.getDate()}
              </Text>
              <View style={styles.badgeColumn}>
                {workouts.slice(0, 2).map((session) => (
                  <View
                    key={session.id}
                    style={styles.badge}
                  >
                    <Text style={styles.badgeText}>{getInitials(session.routineName)}</Text>
                  </View>
                ))}
                {workouts.length > 2 ? (
                  <Text style={styles.moreText}>{`+${workouts.length - 2}`}</Text>
                ) : null}
              </View>
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5EAE6',
    padding: 16,
    gap: 12,
  },
  title: {
    color: '#3B4E44',
    fontSize: 15,
    fontWeight: '600',
  },
  subtitle: {
    color: '#7F8D85',
    fontSize: 11,
    lineHeight: 18,
  },
  weekHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weekHeaderText: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    color: '#89958E',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    minHeight: 72,
    padding: 6,
    borderWidth: 0.5,
    borderColor: '#EEF1EE',
    backgroundColor: '#FBFCFA',
  },
  cellMuted: {
    opacity: 0.35,
  },
  cellActive: {
    backgroundColor: '#FAE9E6',
    borderColor: '#E5A59E',
  },
  cellToday: {
    borderColor: '#78A8B9',
    borderWidth: 1.5,
  },
  dayNumber: {
    color: '#4A5B52',
    fontWeight: '600',
    fontSize: 12,
  },
  dayNumberMuted: {
    color: '#A5AEA8',
  },
  badgeColumn: {
    marginTop: 4,
    gap: 4,
  },
  badge: {
    borderRadius: 999,
    backgroundColor: '#E67F73',
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  moreText: {
    color: '#89958E',
    fontSize: 9,
    fontWeight: '700',
  },
})
