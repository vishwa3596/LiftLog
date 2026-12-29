import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { DUMBBELL_WEIGHT_PRESETS, resolveExercise } from '../../domain/catalog'
import {
  ActiveExercise,
  ActiveWorkout,
  CompletedSession,
  ExerciseItem,
  Routine,
} from '../../domain/types'
import {
  createActiveExerciseFromCatalog,
  createId,
  formatRepTarget,
  formatWeight,
} from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ConfirmModal } from '../../components/shared/ConfirmModal'
import { EquipmentLoadVisual } from '../../components/shared/EquipmentLoadVisual'
import { ExercisePickerModal } from '../../components/shared/ExercisePickerModal'

type ActiveWorkoutViewProps = {
  workout: ActiveWorkout | null
  routines: Routine[]
  sessions: CompletedSession[]
  onStartRoutine: (routine: Routine) => void
  onStartBlank: () => void
  onUpdateWorkout: (next: ActiveWorkout) => void
  onFinishWorkout: () => void
  onDiscardWorkout: () => void
  onMinimize?: () => void
  onPreviewExercise: (exercise: ExerciseItem) => void
}

const getContextualDumbbellRange = (anchorWeight: number): number[] => {
  const snapped = Math.max(2.5, Math.min(40, Math.round((anchorWeight || 12.5) / 2.5) * 2.5))
  const minW = Math.max(2.5, snapped - 5)
  const maxW = Math.min(40, snapped + 5)
  return DUMBBELL_WEIGHT_PRESETS.filter((w) => w >= minW - 0.01 && w <= maxW + 0.01)
}

export function ActiveWorkoutView({
  workout,
  routines,
  sessions,
  onStartRoutine,
  onStartBlank,
  onUpdateWorkout,
  onFinishWorkout,
  onDiscardWorkout,
  onMinimize,
  onPreviewExercise,
}: ActiveWorkoutViewProps) {
  const [elapsedMinutes, setElapsedMinutes] = useState(0)
  const [activeExIdx, setActiveExIdx] = useState(0)
  const [activeSetIdx, setActiveSetIdx] = useState(0)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [replacingExerciseId, setReplacingExerciseId] = useState<string | null>(null)
  const [exerciseMenuOpen, setExerciseMenuOpen] = useState(false)
  const [allDbModalOpen, setAllDbModalOpen] = useState(false)
  const [discardVisible, setDiscardVisible] = useState(false)
  const [weightDraft, setWeightDraft] = useState('')

  useEffect(() => {
    if (!workout) return
    const update = () => {
      const diff = Math.max(0, Date.now() - new Date(workout.startedAt).getTime())
      setElapsedMinutes(Math.floor(diff / 60_000))
    }
    update()
    const timer = setInterval(update, 15_000)
    return () => clearInterval(timer)
  }, [workout?.id, workout?.startedAt])

  useEffect(() => {
    setActiveExIdx(0)
    setActiveSetIdx(0)
  }, [workout?.id])

  const exercises = workout?.exercises ?? []
  const safeExIdx = exercises.length > 0 ? Math.min(activeExIdx, exercises.length - 1) : 0
  const currentExercise = exercises[safeExIdx] ?? null
  const sets = currentExercise?.sets ?? []
  const safeSetIdx = sets.length > 0 ? Math.min(activeSetIdx, sets.length - 1) : 0
  const currentSet = sets[safeSetIdx] ?? null

  useEffect(() => {
    if (!currentSet) {
      setWeightDraft('')
      return
    }
    const parsed = Number(weightDraft)
    if (!Number.isFinite(parsed) || parsed !== currentSet.actualWeight) {
      setWeightDraft(currentSet.actualWeight > 0 ? formatWeight(currentSet.actualWeight) : '')
    }
  }, [currentSet?.id, currentSet?.actualWeight])

  if (!workout) {
    return (
      <ScrollView style={styles.emptyScroll} contentContainerStyle={styles.emptyContainer}>
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>READY TO TRAIN</Text>
          <Text style={styles.heroTitle}>Start a Workout</Text>
          <Text style={styles.heroCopy}>
            Pick a routine below or launch an open session.
          </Text>
          <Pressable onPress={onStartBlank} style={styles.blankBtn}>
            <Text style={styles.blankBtnText}>+ Start Empty Workout</Text>
          </Pressable>
        </View>
        {routines.map((routine) => (
          <Pressable
            key={routine.id}
            onPress={() => onStartRoutine(routine)}
            style={styles.quickCard}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.quickTitle}>{routine.name}</Text>
              <Text style={styles.quickMeta}>{routine.exercises.length} lifts</Text>
            </View>
            <Text style={styles.quickAction}>GO →</Text>
          </Pressable>
        ))}
      </ScrollView>
    )
  }

  const updateCurrentExercise = (updater: (ex: ActiveExercise) => ActiveExercise) => {
    if (!currentExercise) return
    onUpdateWorkout({
      ...workout,
      exercises: workout.exercises.map((ex) => (ex.id === currentExercise.id ? updater(ex) : ex)),
    })
  }

  const updateCurrentSet = (patch: Partial<NonNullable<typeof currentSet>>) => {
    if (!currentExercise || !currentSet) return
    updateCurrentExercise((ex) => ({
      ...ex,
      sets: ex.sets.map((s) => (s.id === currentSet.id ? { ...s, ...patch } : s)),
    }))
  }

  const handleSelectExercise = (item: ExerciseItem) => {
    const built = createActiveExerciseFromCatalog(item, sessions)
    if (replacingExerciseId) {
      onUpdateWorkout({
        ...workout,
        exercises: workout.exercises.map((ex) => (ex.id === replacingExerciseId ? built : ex)),
      })
      setReplacingExerciseId(null)
      setActiveSetIdx(0)
    } else {
      const nextIndex = workout.exercises.length
      onUpdateWorkout({
        ...workout,
        exercises: [...workout.exercises, built],
      })
      setActiveExIdx(nextIndex)
      setActiveSetIdx(0)
    }
  }

  const handleRemoveCurrentExercise = () => {
    if (!currentExercise) return
    const nextExercises = workout.exercises.filter((ex) => ex.id !== currentExercise.id)
    onUpdateWorkout({ ...workout, exercises: nextExercises })
    setActiveExIdx((prev) => Math.max(0, Math.min(prev, nextExercises.length - 1)))
    setActiveSetIdx(0)
  }

  const handleAddSet = () => {
    if (!currentExercise) return
    const last = currentExercise.sets[currentExercise.sets.length - 1]
    const nextSet = {
      id: createId('aset'),
      previousLabel: '—',
      targetWeight:
        last?.actualWeight ?? (currentExercise.equipmentType === 'dumbbell' ? 12.5 : 40),
      targetReps: last?.targetReps ?? 10,
      targetRepRange: last?.targetRepRange ?? '8-10',
      actualWeight:
        last?.actualWeight ?? (currentExercise.equipmentType === 'dumbbell' ? 12.5 : 40),
      actualReps: last?.actualReps ?? 10,
      completed: false,
    }
    updateCurrentExercise((ex) => ({ ...ex, sets: [...ex.sets, nextSet] }))
    setActiveSetIdx(currentExercise.sets.length)
  }

  const handleRemoveCurrentSet = () => {
    if (!currentExercise || !currentSet || currentExercise.sets.length <= 1) return
    const nextSets = currentExercise.sets.filter((s) => s.id !== currentSet.id)
    updateCurrentExercise((ex) => ({ ...ex, sets: nextSets }))
    setActiveSetIdx((prev) => Math.max(0, Math.min(prev, nextSets.length - 1)))
  }

  const handleLockSet = () => {
    if (!currentExercise || !currentSet) return
    const nextCompleted = !currentSet.completed
    const updatedSets = currentExercise.sets.map((s) =>
      s.id === currentSet.id ? { ...s, completed: nextCompleted } : s,
    )
    updateCurrentExercise((ex) => ({ ...ex, sets: updatedSets }))

    if (nextCompleted) {
      const nextIncompleteIdx = updatedSets.findIndex((s, i) => i > safeSetIdx && !s.completed)
      if (nextIncompleteIdx !== -1) {
        setActiveSetIdx(nextIncompleteIdx)
      } else {
        const anyIncomplete = updatedSets.findIndex((s) => !s.completed)
        if (anyIncomplete !== -1) {
          setActiveSetIdx(anyIncomplete)
        }
      }
    }
  }

  const allCurrentSetsDone =
    currentExercise !== null &&
    currentExercise.sets.length > 0 &&
    currentExercise.sets.every((s) => s.completed)

  return (
    <View style={styles.container}>
      {/* Top Active Header */}
      <View style={styles.topHeader}>
        {onMinimize ? (
          <Pressable
            onPress={onMinimize}
            style={styles.minimizeBtn}
            accessibilityRole="button"
            accessibilityLabel="Minimize workout"
          >
            <Text style={styles.minimizeText}>⌄</Text>
          </Pressable>
        ) : null}
        <View style={{ flex: 1 }}>
          <Text style={styles.liveMeta}>● LIVE · {elapsedMinutes} MIN</Text>
          <Text style={styles.routineTitle} numberOfLines={1}>
            {workout.routineName}
          </Text>
        </View>
        <Pressable
          onPress={() => setDiscardVisible(true)}
          style={styles.discardBtn}
          accessibilityRole="button"
        >
          <Text style={styles.discardText}>Discard</Text>
        </Pressable>
        <Pressable
          onPress={onFinishWorkout}
          style={styles.finishBtn}
          accessibilityRole="button"
        >
          <Text style={styles.finishText}>Finish & Save</Text>
        </Pressable>
      </View>

      {/* Top Exercise Switcher Strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.strip}
        contentContainerStyle={styles.stripContent}
      >
        {exercises.map((ex, index) => {
          const isSelected = index === safeExIdx
          const isDone = ex.sets.length > 0 && ex.sets.every((s) => s.completed)
          const shortLabel = ex.name.length > 18 ? `${ex.name.slice(0, 16)}…` : ex.name
          return (
            <Pressable
              key={ex.id}
              onPress={() => {
                setActiveExIdx(index)
                const firstOpen = ex.sets.findIndex((s) => !s.completed)
                setActiveSetIdx(firstOpen !== -1 ? firstOpen : 0)
              }}
              style={[
                styles.exPill,
                isSelected && styles.exPillActive,
                !isSelected && isDone && styles.exPillDone,
              ]}
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.exPillText,
                  isSelected && styles.exPillTextActive,
                  !isSelected && isDone && styles.exPillTextDone,
                ]}
              >
                {index + 1}. {shortLabel}
                {isDone ? ' ✓' : ''}
              </Text>
            </Pressable>
          )
        })}
        <Pressable
          onPress={() => {
            setReplacingExerciseId(null)
            setPickerOpen(true)
          }}
          style={styles.addExPill}
          accessibilityRole="button"
        >
          <Text style={styles.addExPillText}>+ Exercise</Text>
        </Pressable>
      </ScrollView>

      {/* Focused Exercise Deck */}
      {!currentExercise || !currentSet ? (
        <View style={styles.emptyDeck}>
          <Text style={styles.emptyDeckTitle}>No exercises in this session</Text>
          <Text style={styles.emptyDeckCopy}>
            Tap + Exercise above to add lifts from the LiftLog Animator library.
          </Text>
          <Pressable
            onPress={() => {
              setReplacingExerciseId(null)
              setPickerOpen(true)
            }}
            style={styles.emptyDeckBtn}
          >
            <Text style={styles.emptyDeckBtnText}>+ Add First Exercise</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView style={styles.deckScroll} contentContainerStyle={styles.deckContent}>
          {/* Active Exercise Title + Actions (Replace / Remove / Preview) */}
          <View style={styles.exHeaderCard}>
            <Pressable
              onPress={() =>
                onPreviewExercise(
                  resolveExercise({
                    id: currentExercise.exerciseId,
                    name: currentExercise.name,
                    primaryMuscle: currentExercise.primaryMuscle,
                    category: currentExercise.category,
                    equipmentType: currentExercise.equipmentType,
                  }),
                )
              }
              style={{ flex: 1 }}
              accessibilityRole="button"
            >
              <Text style={styles.exTitle}>{currentExercise.name}</Text>
              <Text style={styles.exSub}>
                {currentExercise.primaryMuscle} · {currentExercise.equipmentType.toUpperCase()} ·{' '}
                {formatRepTarget(
                  currentSet.targetReps,
                  currentSet.targetRepRange,
                  currentExercise.repMode,
                )}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setExerciseMenuOpen(true)}
              style={styles.exOptionsBtn}
              accessibilityRole="button"
              accessibilityLabel={`Exercise options for ${currentExercise.name}`}
            >
              <Text style={styles.exOptionsText}>⋯</Text>
            </Pressable>
          </View>

          {/* Horizontal Set Pills */}
          <View style={styles.setStripRow}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.setPillsWrap}
            >
              {currentExercise.sets.map((s, idx) => {
                const selected = idx === safeSetIdx
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => setActiveSetIdx(idx)}
                    style={[
                      styles.setPill,
                      s.completed && styles.setPillDone,
                      selected && styles.setPillSelected,
                    ]}
                    accessibilityRole="button"
                  >
                    <Text
                      style={[
                        styles.setPillText,
                        s.completed && styles.setPillTextDone,
                        selected && styles.setPillTextSelected,
                      ]}
                    >
                      S{idx + 1} {s.completed ? '✓' : '·'}
                    </Text>
                  </Pressable>
                )
              })}
              <Pressable onPress={handleAddSet} style={styles.addSetPill} accessibilityRole="button">
                <Text style={styles.addSetPillText}>+ Set</Text>
              </Pressable>
            </ScrollView>
          </View>

          {/* Set Meta Row (Previous + Remove Set) */}
          <View style={styles.setMetaRow}>
            <Text style={styles.setMetaText}>
              Set {safeSetIdx + 1} of {currentExercise.sets.length} · Prev: {currentSet.previousLabel}
            </Text>
            {currentExercise.sets.length > 1 ? (
              <Pressable onPress={handleRemoveCurrentSet} accessibilityRole="button">
                <Text style={styles.removeSetLink}>Remove Set</Text>
              </Pressable>
            ) : null}
          </View>

          {/* Weight Selector Card: Static Equipment Visual + Controls */}
          <View style={styles.controlCard}>
            <View style={styles.controlHeader}>
              <Text style={styles.controlLabel}>
                {currentExercise.equipmentType === 'dumbbell'
                  ? 'DUMBBELL WEIGHT (PREV ±5 KG)'
                  : currentExercise.equipmentType === 'cable'
                    ? 'CABLE STACK WEIGHT (KG)'
                    : 'BARBELL / LOAD WEIGHT (KG)'}
              </Text>
              <Text style={styles.controlBigValue}>
                {formatWeight(currentSet.actualWeight)} kg
              </Text>
            </View>

            {/* Static Equipment Graphic (IPF Barbell Plates / Dumbbell Pair / Color Cable Stack) */}
            <EquipmentLoadVisual
              equipmentType={currentExercise.equipmentType}
              weightKg={currentSet.actualWeight}
            />

            {currentExercise.equipmentType === 'dumbbell' ? (
              <>
                <View style={styles.dbRangeRow}>
                  {getContextualDumbbellRange(currentSet.targetWeight || currentSet.actualWeight).map((w) => {
                    const selected = Math.abs(currentSet.actualWeight - w) < 0.01
                    return (
                      <Pressable
                        key={w}
                        onPress={() => updateCurrentSet({ actualWeight: w })}
                        style={[styles.dbRangeTile, selected && styles.dbTileSelected]}
                        accessibilityRole="button"
                      >
                        <Text style={[styles.dbTileText, selected && styles.dbTileTextSelected]}>
                          {formatWeight(w)}
                        </Text>
                      </Pressable>
                    )
                  })}
                </View>
                <Pressable
                  onPress={() => setAllDbModalOpen(true)}
                  style={styles.allDbBtn}
                  accessibilityRole="button"
                >
                  <Text style={styles.allDbBtnText}>More presets (2.5 – 40 kg)</Text>
                </Pressable>
              </>
            ) : (
              <View style={styles.barbellRow}>
                <Pressable
                  onPress={() => {
                    const step = currentExercise.equipmentType === 'cable' ? 5 : 2.5
                    updateCurrentSet({
                      actualWeight: Math.max(0, Number((currentSet.actualWeight - step).toFixed(2))),
                    })
                  }}
                  style={styles.stepBtn}
                  accessibilityRole="button"
                >
                  <Text style={styles.stepBtnText}>
                    −{currentExercise.equipmentType === 'cable' ? '5' : '2.5'}
                  </Text>
                </Pressable>
                <View style={styles.weightInputBox}>
                  <TextInput
                    value={weightDraft}
                    onChangeText={(text) => {
                      const clean = text.replace(/[^0-9.]/g, '')
                      setWeightDraft(clean)
                      const parsed = Number(clean)
                      if (clean === '') updateCurrentSet({ actualWeight: 0 })
                      else if (Number.isFinite(parsed)) updateCurrentSet({ actualWeight: parsed })
                    }}
                    keyboardType="decimal-pad"
                    placeholder="0"
                    placeholderTextColor={colors.textMuted}
                    style={styles.weightInput}
                    accessibilityLabel="Weight in kg"
                  />
                  <Text style={styles.weightUnit}>kg</Text>
                </View>
                <Pressable
                  onPress={() => {
                    const step = currentExercise.equipmentType === 'cable' ? 5 : 2.5
                    updateCurrentSet({
                      actualWeight: Number((currentSet.actualWeight + step).toFixed(2)),
                    })
                  }}
                  style={styles.stepBtn}
                  accessibilityRole="button"
                >
                  <Text style={styles.stepBtnText}>
                    +{currentExercise.equipmentType === 'cable' ? '5' : '2.5'}
                  </Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* Big Tactile Rep Stepper Card: − [ Input ] + */}
          <View style={styles.controlCard}>
            <View style={styles.controlHeader}>
              <Text style={styles.controlLabel}>
                REPS ({formatRepTarget(currentSet.targetReps, currentSet.targetRepRange, currentExercise.repMode)})
              </Text>
              <Text style={styles.controlBigValue}>{currentSet.actualReps} reps</Text>
            </View>
            <View style={styles.barbellRow}>
              <Pressable
                onPress={() =>
                  updateCurrentSet({ actualReps: Math.max(0, currentSet.actualReps - 1) })
                }
                style={styles.repStepBtn}
                accessibilityRole="button"
                accessibilityLabel="Decrease reps"
              >
                <Text style={styles.repStepText}>−</Text>
              </Pressable>
              <View style={styles.weightInputBox}>
                <TextInput
                  value={currentSet.actualReps > 0 ? String(currentSet.actualReps) : ''}
                  onChangeText={(val) => {
                    const clean = val.replace(/[^0-9]/g, '')
                    updateCurrentSet({ actualReps: clean === '' ? 0 : Number(clean) })
                  }}
                  keyboardType="number-pad"
                  placeholder="0"
                  placeholderTextColor={colors.textMuted}
                  style={styles.weightInput}
                  accessibilityLabel="Reps performed"
                />
                <Text style={styles.weightUnit}>reps</Text>
              </View>
              <Pressable
                onPress={() => updateCurrentSet({ actualReps: currentSet.actualReps + 1 })}
                style={styles.repStepBtn}
                accessibilityRole="button"
                accessibilityLabel="Increase reps"
              >
                <Text style={styles.repStepText}>+</Text>
              </Pressable>
            </View>
          </View>

          {/* Primary Lock Set CTA */}
          <Pressable
            onPress={handleLockSet}
            style={[styles.lockBtn, currentSet.completed && styles.lockBtnDone]}
            accessibilityRole="button"
          >
            <Text style={[styles.lockBtnText, currentSet.completed && styles.lockBtnTextDone]}>
              {currentSet.completed
                ? `SET ${safeSetIdx + 1} LOCKED · ${formatWeight(currentSet.actualWeight)} KG × ${currentSet.actualReps} ✓`
                : `LOCK SET ${safeSetIdx + 1} · ${formatWeight(currentSet.actualWeight)} KG × ${currentSet.actualReps} ✓`}
            </Text>
          </Pressable>

          {/* Quick Next Exercise prompt once all sets for current exercise are locked */}
          {allCurrentSetsDone && safeExIdx < exercises.length - 1 ? (
            <Pressable
              onPress={() => {
                setActiveExIdx(safeExIdx + 1)
                setActiveSetIdx(0)
              }}
              style={styles.nextExBtn}
              accessibilityRole="button"
            >
              <Text style={styles.nextExBtnText}>
                Next: {exercises[safeExIdx + 1].name} →
              </Text>
            </Pressable>
          ) : null}
        </ScrollView>
      )}

      {/* Active Exercise Options Sheet (Replace / Remove / View Animation) */}
      <Modal
        visible={exerciseMenuOpen}
        transparent
        animationType="none"
        onRequestClose={() => setExerciseMenuOpen(false)}
      >
        <View style={styles.sheetBackdrop}>
          <Pressable style={styles.sheetDismiss} onPress={() => setExerciseMenuOpen(false)} />
          <View style={styles.sheetCard}>
            <Text style={styles.sheetTitle}>{currentExercise?.name}</Text>
            <Pressable
              onPress={() => {
                setExerciseMenuOpen(false)
                if (currentExercise) {
                  setReplacingExerciseId(currentExercise.id)
                  setPickerOpen(true)
                }
              }}
              style={styles.sheetOption}
              accessibilityRole="button"
            >
              <Text style={styles.sheetOptionText}>Replace Exercise</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setExerciseMenuOpen(false)
                if (currentExercise) {
                  onPreviewExercise(
                    resolveExercise({
                      id: currentExercise.exerciseId,
                      name: currentExercise.name,
                      primaryMuscle: currentExercise.primaryMuscle,
                      category: currentExercise.category,
                      equipmentType: currentExercise.equipmentType,
                    }),
                  )
                }
              }}
              style={styles.sheetOption}
              accessibilityRole="button"
            >
              <Text style={styles.sheetOptionText}>View Form Animation</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setExerciseMenuOpen(false)
                handleRemoveCurrentExercise()
              }}
              style={[styles.sheetOption, styles.sheetOptionDanger]}
              accessibilityRole="button"
            >
              <Text style={styles.sheetOptionDangerText}>Remove Exercise</Text>
            </Pressable>
            <Pressable
              onPress={() => setExerciseMenuOpen(false)}
              style={styles.sheetCancel}
              accessibilityRole="button"
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Full Dumbbell Presets Modal (2.5 - 50 kg) */}
      <Modal
        visible={allDbModalOpen}
        transparent
        animationType="none"
        onRequestClose={() => setAllDbModalOpen(false)}
      >
        <View style={styles.sheetBackdrop}>
          <Pressable style={styles.sheetDismiss} onPress={() => setAllDbModalOpen(false)} />
          <View style={styles.sheetCard}>
            <Text style={styles.sheetTitle}>All Dumbbell Weights (kg)</Text>
            <View style={styles.fullDbGrid}>
              {DUMBBELL_WEIGHT_PRESETS.map((preset) => {
                const selected = currentSet && Math.abs(currentSet.actualWeight - preset) < 0.01
                return (
                  <Pressable
                    key={preset}
                    onPress={() => {
                      updateCurrentSet({ actualWeight: preset })
                      setAllDbModalOpen(false)
                    }}
                    style={[styles.dbTile, selected && styles.dbTileSelected]}
                  >
                    <Text style={[styles.dbTileText, selected && styles.dbTileTextSelected]}>
                      {formatWeight(preset)}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
          </View>
        </View>
      </Modal>

      <ExercisePickerModal
        visible={pickerOpen}
        title={replacingExerciseId ? 'Replace Exercise' : 'Add Exercise'}
        actionLabel={replacingExerciseId ? 'Replace' : 'Add'}
        onClose={() => {
          setPickerOpen(false)
          setReplacingExerciseId(null)
        }}
        onSelect={handleSelectExercise}
      />

      <ConfirmModal
        visible={discardVisible}
        title="Discard active workout?"
        message="This workout and its logged sets will not be saved to history."
        confirmLabel="Discard"
        destructive
        onCancel={() => setDiscardVisible(false)}
        onConfirm={() => {
          setDiscardVisible(false)
          onDiscardWorkout()
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  emptyScroll: { flex: 1 },
  emptyContainer: { padding: 16, gap: 12, paddingBottom: 28 },
  heroCard: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 10,
  },
  heroEyebrow: { color: colors.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: colors.text, fontSize: 24, fontWeight: '800' },
  heroCopy: { color: colors.textSecondary, fontSize: 13 },
  blankBtn: {
    marginTop: 4,
    backgroundColor: colors.primary,
    paddingVertical: 13,
    borderRadius: radii.pill,
    alignItems: 'center',
  },
  blankBtnText: { color: colors.primaryText, fontSize: 14, fontWeight: '800' },
  quickCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
  },
  quickTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
  quickMeta: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  quickAction: { color: colors.primary, fontSize: 13, fontWeight: '800' },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12, gap: 12 },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  minimizeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minimizeText: { color: colors.textSecondary, fontSize: 18, fontWeight: '700', lineHeight: 20 },
  liveMeta: { color: colors.success, fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  routineTitle: { color: colors.text, fontSize: 17, fontWeight: '900' },
  discardBtn: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
  },
  discardText: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  finishBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radii.pill,
    backgroundColor: colors.success,
  },
  finishText: { color: '#032217', fontSize: 12, fontWeight: '900' },
  strip: { flexGrow: 0 },
  stripContent: { gap: 8, paddingVertical: 2 },
  exPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  exPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  exPillDone: {
    backgroundColor: colors.successSoft,
    borderColor: colors.successBorder,
  },
  exPillText: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  exPillTextActive: { color: colors.primaryText, fontWeight: '800' },
  exPillTextDone: { color: colors.success },
  addExPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderStyle: 'dashed',
  },
  addExPillText: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  emptyDeck: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 24,
  },
  emptyDeckTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  emptyDeckCopy: { color: colors.textSecondary, fontSize: 13, textAlign: 'center' },
  emptyDeckBtn: {
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },
  emptyDeckBtnText: { color: colors.primaryText, fontSize: 13, fontWeight: '800' },
  deckScroll: { flex: 1 },
  deckContent: { gap: 12, paddingBottom: 24 },
  exHeaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 16,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  exTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  exSub: { color: colors.textSecondary, fontSize: 12, marginTop: 3 },
  exOptionsBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exOptionsText: { color: colors.text, fontSize: 18, fontWeight: '800', lineHeight: 20 },
  setStripRow: { flexDirection: 'row', alignItems: 'center' },
  setPillsWrap: { gap: 8 },
  setPill: {
    minWidth: 64,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  setPillDone: {
    backgroundColor: colors.successSoft,
    borderColor: colors.successBorder,
  },
  setPillSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  setPillText: { color: colors.textSecondary, fontSize: 13, fontWeight: '700' },
  setPillTextDone: { color: colors.success, fontWeight: '800' },
  setPillTextSelected: { color: colors.text, fontWeight: '800' },
  addSetPill: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSetPillText: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  setMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  setMetaText: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  removeSetLink: { color: colors.danger, fontSize: 12, fontWeight: '700' },
  controlCard: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  controlHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controlLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  controlBigValue: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: '900',
  },
  dbRangeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dbRangeTile: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  fullDbGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dbTile: {
    width: '23%',
    minWidth: 68,
    paddingVertical: 12,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  dbTileSelected: {
    backgroundColor: colors.primary,
  },
  dbTileText: { color: colors.text, fontSize: 13, fontWeight: '800' },
  dbTileTextSelected: { color: colors.primaryText },
  allDbBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  allDbBtnText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  barbellRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepBtn: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: { color: colors.text, fontSize: 14, fontWeight: '800' },
  weightInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    gap: 6,
  },
  weightInput: {
    flex: 1,
    minWidth: 0,
    width: '100%',
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    paddingVertical: 6,
  },
  weightUnit: { color: colors.textMuted, fontSize: 13, fontWeight: '700' },
  repStepBtn: {
    width: 52,
    height: 48,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  repStepText: { color: colors.text, fontSize: 22, fontWeight: '800', lineHeight: 24 },
  lockBtn: {
    paddingVertical: 16,
    borderRadius: radii.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  lockBtnDone: {
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.successBorder,
  },
  lockBtnText: {
    color: colors.primaryText,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  lockBtnTextDone: {
    color: colors.success,
  },
  nextExBtn: {
    paddingVertical: 13,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  nextExBtnText: { color: colors.text, fontSize: 13, fontWeight: '800' },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 14,
  },
  sheetDismiss: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  sheetCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  sheetTitle: { color: colors.text, fontSize: 16, fontWeight: '800', paddingHorizontal: 4 },
  sheetOption: {
    paddingVertical: 13,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  sheetOptionText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  sheetOptionDanger: {
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
  },
  sheetOptionDangerText: { color: colors.danger, fontSize: 14, fontWeight: '700' },
  sheetCancel: { paddingVertical: 10, alignItems: 'center' },
  sheetCancelText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
})
