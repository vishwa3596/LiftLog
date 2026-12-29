import { useEffect, useMemo, useState } from 'react'
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import {
  BARBELL_EXERCISES,
  calculatePlatesForWeight,
  ExerciseAnimation,
} from '@liftlog/exercise-animations'
import { getExerciseHistorySummary } from '../../domain/analytics'
import { CompletedSession, ExerciseItem } from '../../domain/types'
import { formatDateTimeLabel, formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'

type ExerciseDetailContentProps = {
  exercise: ExerciseItem
  sessions: CompletedSession[]
}

type DetailTab = 'how_to' | 'progress'

type SelectedMoment = {
  sessionId: string
  setId?: string
  weight: number
  label: string
}

export function ExerciseDetailContent({ exercise, sessions }: ExerciseDetailContentProps) {
  const [tab, setTab] = useState<DetailTab>('how_to')
  const [isPlaying, setIsPlaying] = useState(true)
  const [selectedMoment, setSelectedMoment] = useState<SelectedMoment | null>(null)

  useEffect(() => {
    setTab('how_to')
    setIsPlaying(true)
    setSelectedMoment(null)
  }, [exercise.id])

  const history = useMemo(
    () => getExerciseHistorySummary(sessions, exercise.id),
    [sessions, exercise.id],
  )

  // 1) Clicked past moment -> that weight
  // 2) Else if performed before -> PR weight
  // 3) Else -> undefined (LiftLog Animator default)
  const activeWeightKg = selectedMoment?.weight ?? history.prWeight ?? undefined

  const weightBadgeLabel = selectedMoment
    ? `${selectedMoment.label} · ${formatWeight(selectedMoment.weight)} kg`
    : history.prWeight !== null
      ? `PR · ${formatWeight(history.prWeight)} kg`
      : 'Default load'

  const plateSummary = useMemo(() => {
    if (!exercise.animationId || activeWeightKg === undefined) return null
    if (!(exercise.animationId in BARBELL_EXERCISES)) return null
    const calc = calculatePlatesForWeight(activeWeightKg, 20)
    if (calc.plates.length === 0) return '20 kg bar only'
    return `${calc.plates.map((p) => `${p.kg}`).join(' + ')} kg / side`
  }, [exercise.animationId, activeWeightKg])

  const showWebAnimation = Platform.OS === 'web' && Boolean(exercise.animationId)

  return (
    <View style={styles.root}>
      {/* Pinned / Static Top Animation Stage */}
      <View style={styles.pinnedStageWrap}>
        <View style={styles.stageHeaderRow}>
          <View
            style={[
              styles.weightBadge,
              selectedMoment
                ? styles.weightBadgeSelected
                : history.prWeight !== null
                  ? styles.weightBadgePr
                  : styles.weightBadgeDefault,
            ]}
          >
            <Text
              style={[
                styles.weightBadgeText,
                selectedMoment
                  ? styles.weightBadgeTextSelected
                  : history.prWeight !== null
                    ? styles.weightBadgeTextPr
                    : styles.weightBadgeTextDefault,
              ]}
            >
              {weightBadgeLabel}
            </Text>
          </View>

          <View style={styles.stageHeaderRight}>
            {selectedMoment && history.prWeight !== null ? (
              <Pressable
                onPress={() => setSelectedMoment(null)}
                style={styles.pillBtn}
                accessibilityRole="button"
              >
                <Text style={styles.pillBtnText}>Reset PR</Text>
              </Pressable>
            ) : null}
            {showWebAnimation && exercise.animationId ? (
              <Pressable
                onPress={() => setIsPlaying((playing) => !playing)}
                style={styles.pillBtn}
                accessibilityRole="button"
              >
                <Text style={styles.pillBtnText}>{isPlaying ? 'Pause' : 'Play'}</Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        {showWebAnimation && exercise.animationId ? (
          <View style={styles.stage}>
            <ExerciseAnimation
              exerciseId={exercise.animationId}
              weightKg={activeWeightKg}
              isPlaying={isPlaying}
              className="liftlog-anim-stage"
            />
            {plateSummary ? (
              <View style={styles.plateFooter}>
                <Text style={styles.plateFooterText}>IPF PLATES · {plateSummary}</Text>
              </View>
            ) : null}
          </View>
        ) : (
          <View style={styles.dumbbellStage}>
            <Text style={styles.dumbbellEyebrow}>{exercise.equipment.toUpperCase()}</Text>
            <Text style={styles.dumbbellWeightValue}>
              {activeWeightKg !== undefined ? `${formatWeight(activeWeightKg)} kg` : 'Default'}
            </Text>
            <Text style={styles.dumbbellSub}>
              {selectedMoment
                ? `Loaded from ${selectedMoment.label}`
                : history.prWeight !== null
                  ? `Personal Record (${history.prReps} reps)`
                  : 'Log a workout to reflect your PR here'}
            </Text>
          </View>
        )}
      </View>

      {/* Pill Tabs: How to | Progress */}
      <View style={styles.tabsRow}>
        <Pressable
          onPress={() => setTab('how_to')}
          style={[styles.tabBtn, tab === 'how_to' && styles.tabBtnActive]}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === 'how_to' }}
        >
          <Text style={[styles.tabText, tab === 'how_to' && styles.tabTextActive]}>How to</Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('progress')}
          style={[styles.tabBtn, tab === 'progress' && styles.tabBtnActive]}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === 'progress' }}
        >
          <Text style={[styles.tabText, tab === 'progress' && styles.tabTextActive]}>
            Progress {history.entries.length > 0 ? `(${history.entries.length})` : ''}
          </Text>
        </Pressable>
      </View>

      {/* Scrollable Lower Panel */}
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {tab === 'how_to' ? (
          <>
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Target Muscles</Text>
              <Text style={styles.cardValue}>{exercise.primaryMuscle}</Text>
              {exercise.secondaryMuscles.length > 0 ? (
                <>
                  <Text style={[styles.cardLabel, { marginTop: 10 }]}>Secondary Muscles</Text>
                  <Text style={styles.cardValue}>{exercise.secondaryMuscles.join(', ')}</Text>
                </>
              ) : null}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardLabel}>Form Cues & Execution</Text>
              {exercise.instructions.length > 0 ? (
                <View style={styles.cueList}>
                  {exercise.instructions.map((cue, index) => (
                    <View key={`${exercise.id}-cue-${index}`} style={styles.cueRow}>
                      <View style={styles.cueNum}>
                        <Text style={styles.cueNumText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.cueText}>{cue}</Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={styles.emptyCopy}>No form cues available for this exercise.</Text>
              )}
            </View>
          </>
        ) : history.entries.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No history yet</Text>
            <Text style={styles.emptyCopy}>
              You haven&apos;t logged {exercise.name} yet. Showing the default animation above until your first session is recorded.
            </Text>
          </View>
        ) : (
          <>
            <Text style={styles.progressHint}>
              Tap any past session or set below to update the plates / load on the animation above.
            </Text>
            {history.entries.map((entry) => {
              const isSessionSelected =
                selectedMoment?.sessionId === entry.sessionId && !selectedMoment.setId
              return (
                <Pressable
                  key={entry.sessionId}
                  onPress={() =>
                    setSelectedMoment({
                      sessionId: entry.sessionId,
                      weight: entry.topWeight,
                      label: entry.dateLabel,
                    })
                  }
                  style={[styles.entryCard, isSessionSelected && styles.entryCardSelected]}
                  accessibilityRole="button"
                >
                  <View style={styles.entryHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.entryDate}>{formatDateTimeLabel(entry.dateIso)}</Text>
                      <Text style={styles.entryRoutine}>{entry.routineName}</Text>
                    </View>
                    <View style={styles.entryTopBadge}>
                      {entry.isPrSession ? <Text style={styles.prTag}>PR</Text> : null}
                      <Text style={styles.entryTopWeight}>{formatWeight(entry.topWeight)} kg</Text>
                    </View>
                  </View>

                  <View style={styles.setRowWrap}>
                    {entry.sets.map((s, idx) => {
                      const isSetSelected =
                        selectedMoment?.sessionId === entry.sessionId &&
                        selectedMoment?.setId === s.id
                      return (
                        <Pressable
                          key={s.id}
                          onPress={() =>
                            setSelectedMoment({
                              sessionId: entry.sessionId,
                              setId: s.id,
                              weight: s.weight,
                              label: `${entry.dateLabel} · Set ${idx + 1}`,
                            })
                          }
                          style={[styles.setChip, isSetSelected && styles.setChipSelected]}
                          accessibilityRole="button"
                        >
                          <Text
                            style={[styles.setChipText, isSetSelected && styles.setChipTextSelected]}
                          >
                            #{idx + 1} · {formatWeight(s.weight)} kg × {s.reps}
                          </Text>
                        </Pressable>
                      )
                    })}
                  </View>
                </Pressable>
              )
            })}
          </>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: 10 },
  pinnedStageWrap: { gap: 8 },
  stageHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stageHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  weightBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  weightBadgePr: {
    backgroundColor: colors.successSoft,
    borderColor: colors.successBorder,
  },
  weightBadgeSelected: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primaryBorder,
  },
  weightBadgeDefault: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  weightBadgeText: { fontSize: 11, fontWeight: '700' },
  weightBadgeTextPr: { color: colors.success },
  weightBadgeTextSelected: { color: colors.primary },
  weightBadgeTextDefault: { color: colors.textSecondary },
  pillBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
  },
  pillBtnText: { color: colors.textSecondary, fontSize: 11, fontWeight: '700' },
  stage: {
    width: '100%',
    borderRadius: radii.lg,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  plateFooter: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    backgroundColor: 'rgba(11, 13, 18, 0.7)',
  },
  plateFooterText: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  dumbbellStage: {
    width: '100%',
    borderRadius: radii.lg,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 5,
  },
  dumbbellEyebrow: { color: colors.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  dumbbellWeightValue: { color: colors.text, fontSize: 30, fontWeight: '900' },
  dumbbellSub: { color: colors.textSecondary, fontSize: 12 },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.pill,
    padding: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: radii.pill,
    alignItems: 'center',
  },
  tabBtnActive: { backgroundColor: colors.primary },
  tabText: { color: colors.textSecondary, fontSize: 13, fontWeight: '700' },
  tabTextActive: { color: colors.primaryText, fontWeight: '800' },
  scroll: { flex: 1 },
  scrollContent: { gap: 10, paddingBottom: 16 },
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
  },
  cardLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  cardValue: { color: colors.text, fontSize: 14, fontWeight: '600' },
  cueList: { gap: 8, marginTop: 4 },
  cueRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  cueNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cueNumText: { color: colors.primary, fontSize: 11, fontWeight: '700' },
  cueText: { flex: 1, color: colors.text, fontSize: 13, lineHeight: 19 },
  progressHint: { color: colors.textSecondary, fontSize: 12 },
  entryCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 13,
    gap: 10,
  },
  entryCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceElevated,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  entryDate: { color: colors.text, fontSize: 13, fontWeight: '700' },
  entryRoutine: { color: colors.textSecondary, fontSize: 11, marginTop: 2 },
  entryTopBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  prTag: {
    color: colors.success,
    backgroundColor: colors.successSoft,
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  entryTopWeight: { color: colors.text, fontSize: 14, fontWeight: '800' },
  setRowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  setChip: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: radii.sm,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  setChipSelected: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  setChipText: { color: colors.textSecondary, fontSize: 11, fontWeight: '600' },
  setChipTextSelected: { color: colors.primary, fontWeight: '700' },
  emptyCard: {
    padding: 22,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
  emptyCopy: { color: colors.textSecondary, fontSize: 12, textAlign: 'center', lineHeight: 18 },
})
