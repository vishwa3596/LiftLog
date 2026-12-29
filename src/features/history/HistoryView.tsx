import { useMemo, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { computeSessionPrMap } from '../../domain/analytics'
import { resolveExercise } from '../../domain/catalog'
import { CompletedSession, ExerciseItem } from '../../domain/types'
import { formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ConfirmModal } from '../../components/shared/ConfirmModal'
import { HistoryCalendarStrip, toDateKey } from './HistoryCalendarStrip'
import { ImportCsvModal } from './ImportCsvModal'
import { SessionEditorModal } from './SessionEditorModal'

type HistoryViewProps = {
  sessions: CompletedSession[]
  onUpdateSession: (updated: CompletedSession) => void
  onDeleteSession: (sessionId: string) => void
  onImportSessions: (imported: CompletedSession[]) => void
  onPreviewExercise: (exercise: ExerciseItem) => void
}

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate()

const getHeaderDateLabel = (iso: string): { text: string; isRecent: boolean } => {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return { text: iso, isRecent: false }
  const now = new Date()
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)

  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' })
  const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

  if (isSameDay(date, now)) {
    return { text: `Today · ${weekday} · ${timeStr}`, isRecent: true }
  }
  if (isSameDay(date, yesterday)) {
    return { text: `Yesterday · ${weekday} · ${timeStr}`, isRecent: true }
  }
  const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return { text: `${weekday}, ${monthDay} · ${timeStr}`, isRecent: false }
}

export function HistoryView({
  sessions,
  onUpdateSession,
  onDeleteSession,
  onImportSessions,
  onPreviewExercise,
}: HistoryViewProps) {
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})
  const [editingSession, setEditingSession] = useState<CompletedSession | null>(null)
  const [deletingSession, setDeletingSession] = useState<CompletedSession | null>(null)
  const [importVisible, setImportVisible] = useState(false)

  const toggleExpand = (sessionId: string) => {
    setExpandedIds((prev) => ({ ...prev, [sessionId]: !prev[sessionId] }))
  }

  const prMap = useMemo(() => computeSessionPrMap(sessions), [sessions])

  const filteredSessions = useMemo(() => {
    const sorted = [...sessions].sort(
      (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
    )
    if (!selectedDateKey) return sorted
    return sorted.filter((s) => {
      const d = new Date(s.startedAt)
      return !Number.isNaN(d.getTime()) && toDateKey(d) === selectedDateKey
    })
  }, [sessions, selectedDateKey])

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>TRAINING LOG</Text>
          <Text style={styles.heading}>History</Text>
        </View>
        <Pressable
          onPress={() => setImportVisible(true)}
          style={styles.importPill}
          accessibilityRole="button"
        >
          <Text style={styles.importPillText}>+ Import CSV</Text>
        </Pressable>
      </View>

      {/* Horizontally Scrollable Monthly Calendar */}
      <HistoryCalendarStrip
        sessions={sessions}
        selectedDateKey={selectedDateKey}
        onSelectDateKey={setSelectedDateKey}
      />

      {selectedDateKey ? (
        <View style={styles.filterBanner}>
          <Text style={styles.filterBannerText}>Showing workouts on {selectedDateKey}</Text>
          <Pressable onPress={() => setSelectedDateKey(null)} accessibilityRole="button">
            <Text style={styles.clearLink}>Show all</Text>
          </Pressable>
        </View>
      ) : null}

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {filteredSessions.map((session) => {
          const isExpanded = Boolean(expandedIds[session.id])
          const dateInfo = getHeaderDateLabel(session.startedAt)
          const totalSets = session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)
          const prs = prMap.get(session.id) ?? []
          const topPr = prs[0] ?? null

          return (
            <View key={session.id} style={styles.card}>
              <Pressable
                onPress={() => toggleExpand(session.id)}
                style={styles.cardSummary}
                accessibilityRole="button"
                accessibilityState={{ expanded: isExpanded }}
              >
                <View style={styles.cardTopRow}>
                  <View style={styles.cardTopLeft}>
                    <Text style={styles.dateHeading}>{dateInfo.text}</Text>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {session.routineName}
                    </Text>
                  </View>
                  <Text style={styles.chevron}>{isExpanded ? '⌄' : '›'}</Text>
                </View>

                <View style={styles.cardBottomRow}>
                  <Text style={styles.metaText}>
                    {session.durationMinutes} min · {totalSets} sets
                  </Text>
                  {topPr ? (
                    <View style={styles.prPill}>
                      <Text style={styles.prPillText} numberOfLines={1}>
                        🏆 {topPr.label}
                        {prs.length > 1 ? ` +${prs.length - 1}` : ''}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </Pressable>

              {isExpanded ? (
                <View style={styles.expandedBody}>
                  {prs.length > 1 ? (
                    <View style={styles.allPrsRow}>
                      {prs.map((badge, idx) => (
                        <View key={`${badge.exerciseId}-${idx}`} style={styles.prPill}>
                          <Text style={styles.prPillText}>🏆 {badge.label}</Text>
                        </View>
                      ))}
                    </View>
                  ) : null}

                  {session.notes ? <Text style={styles.notes}>{session.notes}</Text> : null}

                  <View style={styles.exList}>
                    {session.exercises.map((ex) => (
                      <View key={ex.id} style={styles.exBlock}>
                        <Pressable
                          onPress={() =>
                            onPreviewExercise(
                              resolveExercise({
                                id: ex.exerciseId,
                                name: ex.name,
                                primaryMuscle: ex.primaryMuscle,
                                category: ex.category,
                                equipmentType: ex.equipmentType,
                              }),
                            )
                          }
                        >
                          <Text style={styles.exName}>{ex.name} ⓘ</Text>
                        </Pressable>
                        <View style={styles.setChips}>
                          {ex.sets.map((s, idx) => (
                            <View key={s.id} style={styles.setChip}>
                              <Text style={styles.setChipText}>
                                #{idx + 1} · {formatWeight(s.weight)} kg × {s.reps}
                              </Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    ))}
                  </View>

                  <View style={styles.actionsRow}>
                    <Pressable
                      onPress={() => setEditingSession(session)}
                      style={styles.editBtn}
                      accessibilityRole="button"
                    >
                      <Text style={styles.editBtnText}>Edit</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => setDeletingSession(session)}
                      style={styles.deleteBtn}
                      accessibilityRole="button"
                    >
                      <Text style={styles.deleteBtnText}>Delete</Text>
                    </Pressable>
                  </View>
                </View>
              ) : null}
            </View>
          )
        })}

        {filteredSessions.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              {selectedDateKey ? `No workouts on ${selectedDateKey}` : 'No workouts logged yet'}
            </Text>
            <Text style={styles.emptyCopy}>
              {selectedDateKey
                ? 'Tap a highlighted flame date on the calendar or tap Show all.'
                : 'Finish a workout or import your Hevy CSV to populate the calendar and history.'}
            </Text>
            {!selectedDateKey ? (
              <Pressable
                onPress={() => setImportVisible(true)}
                style={styles.emptyImportBtn}
                accessibilityRole="button"
              >
                <Text style={styles.emptyImportText}>+ Import Hevy CSV</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </ScrollView>

      <SessionEditorModal
        session={editingSession}
        onClose={() => setEditingSession(null)}
        onSave={onUpdateSession}
      />

      <ImportCsvModal
        visible={importVisible}
        onClose={() => setImportVisible(false)}
        onImportSessions={onImportSessions}
      />

      <ConfirmModal
        visible={deletingSession !== null}
        title="Delete workout?"
        message={`Remove "${deletingSession?.routineName ?? ''}" from history? Goal trends will recalculate automatically.`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeletingSession(null)}
        onConfirm={() => {
          if (deletingSession) onDeleteSession(deletingSession.id)
          setDeletingSession(null)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 16, gap: 12 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  header: { gap: 2 },
  importPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  importPillText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  eyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  heading: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  filterBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  filterBannerText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  clearLink: { color: colors.primary, fontSize: 12, fontWeight: '800' },
  scroll: { flex: 1 },
  scrollContent: { gap: 12, paddingBottom: 20 },
  card: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardSummary: {
    gap: 10,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTopLeft: { flex: 1, gap: 3 },
  dateHeading: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '800',
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  chevron: { color: colors.textSecondary, fontSize: 20, fontWeight: '700', lineHeight: 22 },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  metaText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  prPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.successBorder,
    maxWidth: '62%',
  },
  prPillText: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '800',
  },
  allPrsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  expandedBody: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 12,
  },
  notes: { color: colors.textSecondary, fontSize: 12, fontStyle: 'italic' },
  exList: { gap: 10 },
  exBlock: { gap: 6 },
  exName: { color: colors.text, fontSize: 13, fontWeight: '700' },
  setChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  setChip: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radii.sm,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  setChipText: { color: colors.textSecondary, fontSize: 11, fontWeight: '600' },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 4,
  },
  editBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  editBtnText: { color: colors.text, fontSize: 13, fontWeight: '700' },
  deleteBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    alignItems: 'center',
  },
  deleteBtnText: { color: colors.danger, fontSize: 13, fontWeight: '700' },
  emptyCard: {
    padding: 24,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  emptyCopy: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
  emptyImportBtn: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  emptyImportText: {
    color: colors.primaryText,
    fontSize: 12,
    fontWeight: '900',
  },
})
