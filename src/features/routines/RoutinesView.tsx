import { useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { getExerciseHistorySummary } from '../../domain/analytics'
import { resolveExercise } from '../../domain/catalog'
import { CompletedSession, ExerciseItem, Routine } from '../../domain/types'
import { formatRepTarget, formatShortDate, formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ConfirmModal } from '../../components/shared/ConfirmModal'
import { RoutineBuilderModal } from './RoutineBuilderModal'

type RoutinesViewProps = {
  routines: Routine[]
  sessions: CompletedSession[]
  hasActiveWorkout: boolean
  userEmail?: string
  onOpenSync: () => void
  onStartRoutine: (routine: Routine) => void
  onSaveRoutine: (routine: Routine) => void
  onDeleteRoutine: (routineId: string) => void
  onPreviewExercise: (exercise: ExerciseItem) => void
}

export function RoutinesView({
  routines,
  sessions,
  hasActiveWorkout,
  userEmail,
  onOpenSync,
  onStartRoutine,
  onSaveRoutine,
  onDeleteRoutine,
  onPreviewExercise,
}: RoutinesViewProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})
  const [menuRoutine, setMenuRoutine] = useState<Routine | null>(null)
  const [builderVisible, setBuilderVisible] = useState(false)
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null)
  const [deletingRoutine, setDeletingRoutine] = useState<Routine | null>(null)

  const toggleExpand = (routineId: string) => {
    setExpandedIds((prev) => ({ ...prev, [routineId]: !prev[routineId] }))
  }

  const getLastPerformedLabel = (routineId: string) => {
    const match = [...sessions]
      .filter((s) => s.routineId === routineId)
      .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())[0]
    if (!match) return 'Not started yet'
    return `Last: ${formatShortDate(match.startedAt)}`
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <View style={styles.eyebrowRow}>
            <Text style={styles.eyebrow}>LIFTLOG · READY</Text>
            <Pressable onPress={onOpenSync} style={styles.syncPill} accessibilityRole="button">
              <View style={[styles.syncDot, userEmail ? styles.syncDotOnline : styles.syncDotIdle]} />
              <Text style={styles.syncText} numberOfLines={1}>
                {userEmail ? userEmail.split('@')[0] : 'Sync'}
              </Text>
            </Pressable>
          </View>
          <Text style={styles.heading}>Your Routines</Text>
        </View>
        <Pressable
          onPress={() => {
            setEditingRoutine(null)
            setBuilderVisible(true)
          }}
          style={styles.newBtn}
          accessibilityRole="button"
        >
          <Text style={styles.newBtnText}>+ Split</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {routines.map((routine) => {
          const isExpanded = Boolean(expandedIds[routine.id])
          const muscles = Array.from(
            new Set(routine.exercises.map((e) => e.primaryMuscle.toUpperCase())),
          )
            .slice(0, 3)
            .join(' · ')

          return (
            <View key={routine.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Pressable
                  onPress={() => toggleExpand(routine.id)}
                  style={styles.cardTopToggle}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isExpanded }}
                  accessibilityLabel={`${routine.name}, ${isExpanded ? 'collapse' : 'expand'} exercises`}
                >
                  {muscles ? (
                    <View style={styles.musclePill}>
                      <Text style={styles.musclePillText} numberOfLines={1}>
                        {muscles}
                      </Text>
                    </View>
                  ) : null}
                  <View style={styles.titleRow}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {routine.name}
                    </Text>
                    <Text style={styles.chevron}>{isExpanded ? '⌄' : '›'}</Text>
                  </View>
                  <Text style={styles.cardMeta}>
                    {routine.exercises.length} lifts · {getLastPerformedLabel(routine.id)}
                  </Text>
                </Pressable>

                <View style={styles.cardTopActions}>
                  <Pressable
                    onPress={() => onStartRoutine(routine)}
                    style={styles.goBtn}
                    accessibilityRole="button"
                  >
                    <Text style={styles.goBtnText}>
                      {hasActiveWorkout ? 'GO →' : 'GO →'}
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setMenuRoutine(routine)}
                    style={styles.menuBtn}
                    accessibilityRole="button"
                    accessibilityLabel={`Options for ${routine.name}`}
                  >
                    <Text style={styles.menuBtnText}>⋯</Text>
                  </Pressable>
                </View>
              </View>

              {isExpanded ? (
                <View style={styles.exerciseStack}>
                  {routine.exercises.map((ex) => {
                    const catalogItem = resolveExercise({
                      id: ex.exerciseId,
                      name: ex.name,
                      primaryMuscle: ex.primaryMuscle,
                      category: ex.category,
                      equipmentType: ex.equipmentType,
                    })
                    const firstSet = ex.sets[0]
                    const history = getExerciseHistorySummary(sessions, ex.exerciseId)
                    const weightLabel =
                      history.prWeight !== null
                        ? `${formatWeight(history.prWeight)} kg PR`
                        : `${formatWeight(firstSet?.targetWeight ?? 0)} kg`

                    return (
                      <Pressable
                        key={ex.id}
                        onPress={() => onPreviewExercise(catalogItem)}
                        style={styles.exerciseTile}
                        accessibilityRole="button"
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={styles.exerciseName}>{ex.name}</Text>
                          <Text style={styles.exerciseMeta}>
                            {weightLabel} · {ex.sets.length}×{' '}
                            {formatRepTarget(
                              firstSet?.targetReps ?? 10,
                              firstSet?.targetRepRange,
                              ex.repMode,
                            )}
                          </Text>
                        </View>
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>
                            {catalogItem.animationId ? 'ANIM ›' : 'DB ›'}
                          </Text>
                        </View>
                      </Pressable>
                    )
                  })}
                </View>
              ) : null}
            </View>
          )
        })}

        {routines.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Build your first split</Text>
            <Text style={styles.emptyCopy}>
              Tap + Split to pick animated exercises, set weights, and choose fixed reps or rep ranges.
            </Text>
          </View>
        ) : null}
      </ScrollView>

      {/* Three-Dot Routine Action Sheet */}
      <Modal
        visible={menuRoutine !== null}
        transparent
        animationType="none"
        onRequestClose={() => setMenuRoutine(null)}
      >
        <View style={styles.menuBackdrop}>
          <Pressable style={styles.menuDismiss} onPress={() => setMenuRoutine(null)} />
          <View style={styles.menuSheet}>
            <Text style={styles.menuTitle}>{menuRoutine?.name}</Text>
            <Pressable
              onPress={() => {
                const target = menuRoutine
                setMenuRoutine(null)
                if (target) {
                  setEditingRoutine(target)
                  setBuilderVisible(true)
                }
              }}
              style={styles.menuOption}
              accessibilityRole="button"
            >
              <Text style={styles.menuOptionText}>Edit Routine</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                const target = menuRoutine
                setMenuRoutine(null)
                if (target) setDeletingRoutine(target)
              }}
              style={[styles.menuOption, styles.menuOptionDanger]}
              accessibilityRole="button"
            >
              <Text style={styles.menuOptionDangerText}>Delete Routine</Text>
            </Pressable>
            <Pressable
              onPress={() => setMenuRoutine(null)}
              style={styles.menuCancel}
              accessibilityRole="button"
            >
              <Text style={styles.menuCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <RoutineBuilderModal
        visible={builderVisible}
        initialRoutine={editingRoutine}
        onClose={() => {
          setBuilderVisible(false)
          setEditingRoutine(null)
        }}
        onSave={onSaveRoutine}
        onPreviewExercise={onPreviewExercise}
      />

      <ConfirmModal
        visible={deletingRoutine !== null}
        title="Delete routine?"
        message={`Remove "${deletingRoutine?.name ?? ''}"? Past workout history will be kept.`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeletingRoutine(null)}
        onConfirm={() => {
          if (deletingRoutine) onDeleteRoutine(deletingRoutine.id)
          setDeletingRoutine(null)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  eyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  syncPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    maxWidth: 130,
  },
  syncDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  syncDotOnline: {
    backgroundColor: colors.success,
  },
  syncDotIdle: {
    backgroundColor: colors.textMuted,
  },
  syncText: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '700',
  },
  heading: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.6,
    marginTop: 2,
  },
  newBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  newBtnText: {
    color: colors.primaryText,
    fontSize: 13,
    fontWeight: '800',
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: 12,
    paddingBottom: 16,
  },
  card: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardTopToggle: {
    flex: 1,
    gap: 4,
  },
  musclePill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
  },
  musclePillText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  chevron: {
    color: colors.textSecondary,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  cardMeta: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  cardTopActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  goBtn: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  goBtnText: {
    color: colors.primaryText,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  menuBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBtnText: {
    color: colors.textSecondary,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 20,
  },
  exerciseStack: {
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  exerciseTile: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
  },
  exerciseName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.bg,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  menuBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 14,
  },
  menuDismiss: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  menuSheet: {
    width: '100%',
    maxWidth: 420,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  menuTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    paddingHorizontal: 4,
    paddingBottom: 2,
  },
  menuOption: {
    paddingVertical: 13,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  menuOptionText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  menuOptionDanger: {
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
  },
  menuOptionDangerText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '700',
  },
  menuCancel: {
    paddingVertical: 11,
    alignItems: 'center',
  },
  menuCancelText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  emptyCard: {
    padding: 28,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  emptyCopy: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
})
