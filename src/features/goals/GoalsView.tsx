import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import Svg, { Circle, Text as SvgText } from 'react-native-svg'
import { computeGoalProgress, LinkedExerciseTrend } from '../../domain/analytics'
import { resolveExercise } from '../../domain/catalog'
import { CompletedSession, ExerciseItem, Goal } from '../../domain/types'
import { formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ConfirmModal } from '../../components/shared/ConfirmModal'
import { TrendChart } from '../../components/shared/TrendChart'
import { GoalEditorModal } from './GoalEditorModal'

type GoalsViewProps = {
  goals: Goal[]
  sessions: CompletedSession[]
  onSaveGoal: (goal: Goal) => void
  onDeleteGoal: (goalId: string) => void
  onPreviewExercise: (exercise: ExerciseItem) => void
}

function GoalRing({ percent, current, target }: { percent: number; current: number; target: number }) {
  const r = 42
  const circ = 2 * Math.PI * r
  const dash = circ * (1 - Math.min(100, Math.max(0, percent)) / 100)

  return (
    <Svg width={104} height={104} viewBox="0 0 104 104">
      <Circle cx={52} cy={52} r={r} fill="none" stroke={colors.surfaceMuted} strokeWidth={9} />
      <Circle
        cx={52}
        cy={52}
        r={r}
        fill="none"
        stroke={percent >= 100 ? colors.success : colors.primary}
        strokeWidth={9}
        strokeLinecap="round"
        strokeDasharray={`${circ.toFixed(1)} ${circ.toFixed(1)}`}
        strokeDashoffset={dash.toFixed(1)}
        transform="rotate(-90 52 52)"
      />
      <SvgText
        x={52}
        y={50}
        textAnchor="middle"
        fill={colors.text}
        fontSize={18}
        fontWeight="800"
      >
        {percent}%
      </SvgText>
      <SvgText
        x={52}
        y={66}
        textAnchor="middle"
        fill={colors.textSecondary}
        fontSize={10}
      >
        {formatWeight(current)} / {formatWeight(target)} kg
      </SvgText>
    </Svg>
  )
}

export function GoalsView({
  goals,
  sessions,
  onSaveGoal,
  onDeleteGoal,
  onPreviewExercise,
}: GoalsViewProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})
  const [editorVisible, setEditorVisible] = useState(false)
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null)
  const [deletingGoal, setDeletingGoal] = useState<Goal | null>(null)

  const toggleExpand = (goalId: string) => {
    setExpandedIds((prev) => ({ ...prev, [goalId]: !prev[goalId] }))
  }

  const renderLinkedCard = (item: LinkedExerciseTrend, accentColor: string) => {
    const exercise = resolveExercise({ id: item.exerciseId })
    const deltaSign = item.delta > 0 ? '+' : ''
    return (
      <View key={`${item.role}-${item.exerciseId}`} style={styles.linkedCard}>
        <View style={styles.linkedTop}>
          <Pressable onPress={() => onPreviewExercise(exercise)} style={{ flex: 1 }}>
            <Text style={styles.linkedName}>{exercise.name} ⓘ</Text>
            <Text style={styles.linkedMeta}>
              {exercise.primaryMuscle} · {exercise.equipment}
            </Text>
          </Pressable>
          <View style={styles.linkedMetrics}>
            <Text style={styles.linkedValue}>
              {item.latestValue > 0 ? `${formatWeight(item.latestValue)} kg` : '—'}
            </Text>
            {item.points.length > 1 ? (
              <Text
                style={[
                  styles.linkedDelta,
                  { color: item.delta >= 0 ? colors.success : colors.danger },
                ]}
              >
                {deltaSign}
                {formatWeight(item.delta)} kg
              </Text>
            ) : null}
          </View>
        </View>
        <TrendChart
          points={item.points}
          color={accentColor}
          height={120}
          emptyLabel={`Log ${exercise.name} to see its progression`}
        />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>STRENGTH TELEMETRY</Text>
          <Text style={styles.heading}>Goals</Text>
        </View>
        <Pressable
          onPress={() => {
            setEditingGoal(null)
            setEditorVisible(true)
          }}
          style={styles.newBtn}
          accessibilityRole="button"
        >
          <Text style={styles.newBtnText}>+ Goal</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {goals.map((goal) => {
          const isExpanded = Boolean(expandedIds[goal.id])
          const summary = computeGoalProgress(goal, sessions)

          return (
            <View key={goal.id} style={styles.goalCard}>
              {/* Collapsed Summary Header */}
              <Pressable
                onPress={() => toggleExpand(goal.id)}
                style={styles.goalHeader}
                accessibilityRole="button"
                accessibilityState={{ expanded: isExpanded }}
              >
                <View style={styles.goalHeaderLeft}>
                  <Text style={styles.goalTitle} numberOfLines={1}>
                    {goal.title}
                  </Text>
                  <Text style={styles.goalMeta}>
                    {formatWeight(summary.currentBest)} / {formatWeight(goal.targetWeightKg)} kg ·{' '}
                    {summary.remainingKg === 0
                      ? 'Achieved!'
                      : `${formatWeight(summary.remainingKg)} kg to go`}
                  </Text>
                  <View style={styles.miniProgressTrack}>
                    <View
                      style={[
                        styles.miniProgressFill,
                        {
                          width: `${summary.progressPercent}%`,
                          backgroundColor:
                            summary.progressPercent >= 100 ? colors.success : colors.primary,
                        },
                      ]}
                    />
                  </View>
                </View>

                <View style={styles.goalHeaderRight}>
                  <Text
                    style={[
                      styles.goalPctText,
                      summary.progressPercent >= 100 && { color: colors.success },
                    ]}
                  >
                    {summary.progressPercent}%
                  </Text>
                  <Text style={styles.chevron}>{isExpanded ? '⌄' : '›'}</Text>
                </View>
              </Pressable>

              {/* Expanded Telemetry Body */}
              {isExpanded ? (
                <View style={styles.expandedBody}>
                  {/* Current Standings */}
                  <View style={styles.standingsRow}>
                    <GoalRing
                      percent={summary.progressPercent}
                      current={summary.currentBest}
                      target={goal.targetWeightKg}
                    />
                    <View style={styles.standingsStats}>
                      <Text style={styles.standingsEyebrow}>
                        {goal.metricMode === 'estimated_1rm' ? 'ESTIMATED 1RM' : 'MAX WEIGHT'}
                      </Text>
                      <View style={styles.statGrid}>
                        <View style={styles.statBox}>
                          <Text style={styles.statLabel}>Current PR</Text>
                          <Text style={styles.statValue}>
                            {formatWeight(summary.currentBest)} kg
                          </Text>
                        </View>
                        <View style={styles.statBox}>
                          <Text style={styles.statLabel}>Remaining</Text>
                          <Text
                            style={[
                              styles.statValue,
                              { color: summary.remainingKg === 0 ? colors.success : colors.primary },
                            ]}
                          >
                            {summary.remainingKg === 0
                              ? 'Done!'
                              : `${formatWeight(summary.remainingKg)} kg`}
                          </Text>
                        </View>
                      </View>
                      {summary.targetPoints.length > 1 ? (
                        <Text style={styles.trendNote}>
                          {summary.deltaSinceStart >= 0 ? '+' : ''}
                          {formatWeight(summary.deltaSinceStart)} kg across{' '}
                          {summary.targetPoints.length} logged sessions
                        </Text>
                      ) : null}
                    </View>
                  </View>

                  {/* Target Exercise Progression Chart */}
                  <View style={styles.sectionBlock}>
                    <Text style={styles.sectionHeading}>Goal Progression</Text>
                    <TrendChart
                      points={summary.targetPoints}
                      color={colors.primary}
                      targetValue={goal.targetWeightKg}
                      height={162}
                    />
                  </View>

                  {/* Primary Movers */}
                  <View style={styles.sectionBlock}>
                    <View style={styles.sectionTitleRow}>
                      <View style={[styles.sectionDot, { backgroundColor: colors.primary }]} />
                      <Text style={styles.sectionHeading}>
                        Primary Movers ({summary.primaryTrends.length})
                      </Text>
                    </View>
                    {summary.primaryTrends.length > 0 ? (
                      summary.primaryTrends.map((item) => renderLinkedCard(item, colors.primary))
                    ) : (
                      <Text style={styles.emptyText}>No primary movers tagged yet.</Text>
                    )}
                  </View>

                  {/* Accessories */}
                  <View style={styles.sectionBlock}>
                    <View style={styles.sectionTitleRow}>
                      <View style={[styles.sectionDot, { backgroundColor: colors.warning }]} />
                      <Text style={styles.sectionHeading}>
                        Accessories ({summary.accessoryTrends.length})
                      </Text>
                    </View>
                    {summary.accessoryTrends.length > 0 ? (
                      summary.accessoryTrends.map((item) => renderLinkedCard(item, colors.warning))
                    ) : (
                      <Text style={styles.emptyText}>No accessories tagged yet.</Text>
                    )}
                  </View>

                  {/* Edit / Delete Actions */}
                  <View style={styles.actionsRow}>
                    <Pressable
                      onPress={() => {
                        setEditingGoal(goal)
                        setEditorVisible(true)
                      }}
                      style={styles.editBtn}
                      accessibilityRole="button"
                    >
                      <Text style={styles.editBtnText}>Edit Goal</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => setDeletingGoal(goal)}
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

        {goals.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Set your first strength goal</Text>
            <Text style={styles.emptyCopy}>
              Example: Achieve a 100 kg Bench Press, link your primary movers & accessories, and track how close you are.
            </Text>
          </View>
        ) : null}
      </ScrollView>

      <GoalEditorModal
        visible={editorVisible}
        initialGoal={editingGoal}
        onClose={() => {
          setEditorVisible(false)
          setEditingGoal(null)
        }}
        onSave={(saved) => {
          onSaveGoal(saved)
          setExpandedIds((prev) => ({ ...prev, [saved.id]: true }))
        }}
      />

      <ConfirmModal
        visible={deletingGoal !== null}
        title="Delete goal?"
        message={`Remove "${deletingGoal?.title ?? ''}"? Your workout history will not be affected.`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeletingGoal(null)}
        onConfirm={() => {
          if (deletingGoal) onDeleteGoal(deletingGoal.id)
          setDeletingGoal(null)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 16, gap: 14 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  eyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  heading: { color: colors.text, fontSize: 26, fontWeight: '900', letterSpacing: -0.6, marginTop: 2 },
  newBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  newBtnText: { color: colors.primaryText, fontSize: 13, fontWeight: '800' },
  scroll: { flex: 1 },
  scrollContent: { gap: 12, paddingBottom: 24 },
  goalCard: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  goalHeaderLeft: { flex: 1, gap: 6 },
  goalTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  goalMeta: { color: colors.textSecondary, fontSize: 12, fontWeight: '500' },
  miniProgressTrack: {
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.bg,
    overflow: 'hidden',
    marginTop: 2,
  },
  miniProgressFill: {
    height: '100%',
    borderRadius: radii.pill,
  },
  goalHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  goalPctText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '900',
  },
  chevron: { color: colors.textSecondary, fontSize: 20, fontWeight: '700', lineHeight: 22 },
  expandedBody: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 16,
  },
  standingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  standingsStats: { flex: 1, gap: 8 },
  standingsEyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  statGrid: { flexDirection: 'row', gap: 8 },
  statBox: {
    flex: 1,
    backgroundColor: colors.bg,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 9,
    gap: 2,
  },
  statLabel: { color: colors.textMuted, fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  statValue: { color: colors.text, fontSize: 14, fontWeight: '800' },
  trendNote: { color: colors.textSecondary, fontSize: 11, fontWeight: '600' },
  sectionBlock: { gap: 10 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionDot: { width: 8, height: 8, borderRadius: 4 },
  sectionHeading: { color: colors.text, fontSize: 14, fontWeight: '800' },
  linkedCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 8,
  },
  linkedTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  linkedName: { color: colors.text, fontSize: 13, fontWeight: '700' },
  linkedMeta: { color: colors.textSecondary, fontSize: 11, marginTop: 2 },
  linkedMetrics: { alignItems: 'flex-end' },
  linkedValue: { color: colors.text, fontSize: 14, fontWeight: '800' },
  linkedDelta: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  actionsRow: { flexDirection: 'row', gap: 10, paddingTop: 4 },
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
  emptyText: { color: colors.textMuted, fontSize: 12 },
  emptyCard: {
    padding: 28,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
  emptyCopy: { color: colors.textSecondary, fontSize: 13, textAlign: 'center', lineHeight: 19 },
})
