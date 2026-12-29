import { useEffect, useMemo, useRef } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { CompletedSession } from '../../domain/types'
import { colors, radii } from '../../theme/tokens'

function VoltFlameBackdrop({ selected }: { selected: boolean }) {
  return (
    <Svg width={28} height={30} viewBox="0 0 28 30" style={styles.flameSvg}>
      <Path
        d="M14 1.5C14 1.5 19.6 6.2 21.8 11.4C22.4 12.8 23.8 11.6 24.1 10.4C25.5 13.2 26 16.2 25.3 19.3C24.2 24.6 19.6 28.5 14 28.5C8.4 28.5 3.8 24.6 2.7 19.3C1.8 15 3.6 10.4 6.8 7.4C7.1 9.1 8.2 10.1 9.1 10.3C8.5 6.4 11.4 3.2 14 1.5Z"
        fill={colors.primary}
        fillOpacity={selected ? 1 : 0.2}
        stroke={colors.primary}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Path
        d="M14 9.5C14 9.5 17.4 13 18.2 16.4C18.9 19.6 16.8 22.8 14 22.8C11.2 22.8 9.1 19.6 9.8 16.4C10.4 13.6 12.4 11.2 14 9.5Z"
        fill={selected ? colors.primaryText : colors.primary}
        fillOpacity={selected ? 0.16 : 0.22}
      />
    </Svg>
  )
}

type HistoryCalendarStripProps = {
  sessions: CompletedSession[]
  selectedDateKey: string | null
  onSelectDateKey: (dateKey: string | null) => void
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export const toDateKey = (date: Date) => {
  const y = date.getFullYear()
  const m = `${date.getMonth() + 1}`.padStart(2, '0')
  const d = `${date.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${d}`
}

type MonthDescriptor = {
  key: string
  year: number
  month: number
  label: string
  cells: Array<{ day: number | null; dateKey: string | null }>
}

const buildMonthDescriptor = (year: number, month: number): MonthDescriptor => {
  const firstOfMonth = new Date(year, month, 1)
  const startWeekday = firstOfMonth.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const label = firstOfMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const cells: Array<{ day: number | null; dateKey: string | null }> = []
  for (let i = 0; i < startWeekday; i += 1) {
    cells.push({ day: null, dateKey: null })
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const d = new Date(year, month, day)
    cells.push({ day, dateKey: toDateKey(d) })
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, dateKey: null })
  }

  return {
    key: `${year}-${month}`,
    year,
    month,
    label,
    cells,
  }
}

export function HistoryCalendarStrip({
  sessions,
  selectedDateKey,
  onSelectDateKey,
}: HistoryCalendarStripProps) {
  const { width: windowWidth } = useWindowDimensions()
  const scrollRef = useRef<ScrollView>(null)
  const cardWidth = Math.max(280, Math.min(528, windowWidth - 32))
  const todayKey = toDateKey(new Date())

  const activeDateCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const s of sessions) {
      const d = new Date(s.startedAt)
      if (Number.isNaN(d.getTime())) continue
      const key = toDateKey(d)
      map.set(key, (map.get(key) ?? 0) + 1)
    }
    return map
  }, [sessions])

  // Build horizontally scrollable months from earliest logged/imported workout (or 11 months ago) up to current month
  const months = useMemo(() => {
    const now = new Date()
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    let earliest = new Date(now.getFullYear(), now.getMonth() - 11, 1)

    for (const s of sessions) {
      const d = new Date(s.startedAt)
      if (!Number.isNaN(d.getTime())) {
        const mStart = new Date(d.getFullYear(), d.getMonth(), 1)
        if (mStart.getTime() < earliest.getTime()) {
          earliest = mStart
        }
      }
    }

    const list: MonthDescriptor[] = []
    const cursor = new Date(earliest.getFullYear(), earliest.getMonth(), 1)
    while (cursor.getTime() <= currentMonthStart.getTime()) {
      list.push(buildMonthDescriptor(cursor.getFullYear(), cursor.getMonth()))
      cursor.setMonth(cursor.getMonth() + 1)
    }
    return list
  }, [sessions])

  // Auto-scroll to current month (rightmost card) on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollTo({
        x: (months.length - 1) * (cardWidth + 12),
        animated: false,
      })
    }, 30)
    return () => clearTimeout(timer)
  }, [months.length, cardWidth])

  const scrollToMonthIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(months.length - 1, index))
    scrollRef.current?.scrollTo({
      x: clamped * (cardWidth + 12),
      animated: true,
    })
  }

  return (
    <View style={styles.wrap}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={cardWidth + 12}
        snapToAlignment="start"
        contentContainerStyle={styles.scrollContent}
      >
        {months.map((month, monthIdx) => {
          const monthWorkouts = month.cells.reduce(
            (sum, c) => sum + (c.dateKey ? activeDateCounts.get(c.dateKey) ?? 0 : 0),
            0,
          )

          return (
            <View key={month.key} style={[styles.monthCard, { width: cardWidth }]}>
              <View style={styles.monthHeader}>
                <Pressable
                  onPress={() => scrollToMonthIndex(monthIdx - 1)}
                  disabled={monthIdx === 0}
                  style={[styles.navArrow, monthIdx === 0 && styles.navArrowDisabled]}
                  accessibilityRole="button"
                  accessibilityLabel="Previous month"
                >
                  <Text style={styles.navArrowText}>‹</Text>
                </Pressable>

                <View style={styles.monthTitleGroup}>
                  <Text style={styles.monthTitle}>{month.label}</Text>
                  <View style={styles.monthCountPill}>
                    <Text style={styles.monthCountText}>
                      {monthWorkouts} {monthWorkouts === 1 ? 'workout' : 'workouts'}
                    </Text>
                  </View>
                </View>

                <Pressable
                  onPress={() => scrollToMonthIndex(monthIdx + 1)}
                  disabled={monthIdx === months.length - 1}
                  style={[
                    styles.navArrow,
                    monthIdx === months.length - 1 && styles.navArrowDisabled,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Next month"
                >
                  <Text style={styles.navArrowText}>›</Text>
                </Pressable>
              </View>

              <View style={styles.weekdayRow}>
                {WEEKDAYS.map((day, i) => (
                  <Text key={`${month.key}-wd-${i}`} style={styles.weekdayLabel}>
                    {day}
                  </Text>
                ))}
              </View>

              <View style={styles.daysGrid}>
                {month.cells.map((cell, cellIdx) => {
                  if (!cell.day || !cell.dateKey) {
                    return <View key={`${month.key}-empty-${cellIdx}`} style={styles.dayCell} />
                  }
                  const hasWorkout = (activeDateCounts.get(cell.dateKey) ?? 0) > 0
                  const isToday = cell.dateKey === todayKey
                  const isSelected = cell.dateKey === selectedDateKey

                  return (
                    <Pressable
                      key={cell.dateKey}
                      onPress={() =>
                        onSelectDateKey(isSelected ? null : cell.dateKey)
                      }
                      style={styles.dayCell}
                      accessibilityRole="button"
                      accessibilityLabel={`${month.label} ${cell.day}${hasWorkout ? ', active workout day' : ''}`}
                    >
                      {hasWorkout ? (
                        <View style={styles.flameCellWrap}>
                          <VoltFlameBackdrop selected={isSelected} />
                          <Text
                            style={[
                              styles.flameDayText,
                              isSelected && styles.flameDayTextSelected,
                            ]}
                          >
                            {cell.day}
                          </Text>
                        </View>
                      ) : (
                        <View
                          style={[
                            styles.dayBubble,
                            isToday && !isSelected && styles.dayBubbleToday,
                            isSelected && styles.dayBubbleSelected,
                          ]}
                        >
                          <Text
                            style={[
                              styles.dayText,
                              isSelected && styles.dayTextSelected,
                            ]}
                          >
                            {cell.day}
                          </Text>
                        </View>
                      )}
                    </Pressable>
                  )
                })}
              </View>
            </View>
          )
        })}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    flexGrow: 0,
  },
  scrollContent: {
    gap: 12,
  },
  monthCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 4,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  navArrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navArrowDisabled: {
    opacity: 0.3,
  },
  navArrowText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 17,
  },
  monthTitleGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  monthTitle: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
  },
  monthCountPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
  },
  monthCountText: {
    color: colors.primary,
    fontSize: 9,
    fontWeight: '800',
  },
  weekdayRow: {
    flexDirection: 'row',
  },
  weekdayLabel: {
    width: '14.285%',
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: '700',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.285%',
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flameCellWrap: {
    width: 28,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  flameSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  flameDayText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '900',
    marginTop: 5,
  },
  flameDayTextSelected: {
    color: colors.primaryText,
  },
  dayBubble: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayBubbleToday: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  dayBubbleSelected: {
    backgroundColor: colors.primary,
    borderWidth: 0,
  },
  dayText: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  dayTextSelected: {
    color: colors.primaryText,
    fontWeight: '900',
  },
})
