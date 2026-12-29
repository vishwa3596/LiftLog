import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { resolveExercise } from '../../domain/catalog'
import { ExerciseItem, Routine, RoutineExercise } from '../../domain/types'
import { createId, createRoutineExerciseFromCatalog } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ExercisePickerModal } from '../../components/shared/ExercisePickerModal'
import { RepModeToggle, RepTargetInput } from '../../components/shared/RepTargetInput'
import { WeightInput } from '../../components/shared/WeightInput'

type RoutineBuilderModalProps = {
  visible: boolean
  initialRoutine: Routine | null
  onClose: () => void
  onSave: (routine: Routine) => void
  onPreviewExercise: (exercise: ExerciseItem) => void
}

const ROUTINE_COLORS = ['#38BDF8', '#10B981', '#F59E0B', '#A78BFA', '#F43F5E']

export function RoutineBuilderModal({
  visible,
  initialRoutine,
  onClose,
  onSave,
  onPreviewExercise,
}: RoutineBuilderModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [exercises, setExercises] = useState<RoutineExercise[]>([])
  const [pickerOpen, setPickerOpen] = useState(false)
  const [replacingExerciseId, setReplacingExerciseId] = useState<string | null>(null)

  useEffect(() => {
    if (!visible) return
    if (initialRoutine) {
      setName(initialRoutine.name)
      setDescription(initialRoutine.description)
      setExercises(
        initialRoutine.exercises.map((ex) => ({
          ...ex,
          sets: ex.sets.map((s) => ({ ...s })),
        })),
      )
    } else {
      setName('')
      setDescription('')
      setExercises([])
    }
  }, [visible, initialRoutine])

  const handleSelectExercise = (item: ExerciseItem) => {
    if (replacingExerciseId) {
      setExercises((prev) =>
        prev.map((ex) =>
          ex.id === replacingExerciseId ? createRoutineExerciseFromCatalog(item) : ex,
        ),
      )
      setReplacingExerciseId(null)
    } else {
      setExercises((prev) => [...prev, createRoutineExerciseFromCatalog(item)])
    }
  }

  const updateExercise = (id: string, updater: (ex: RoutineExercise) => RoutineExercise) => {
    setExercises((prev) => prev.map((ex) => (ex.id === id ? updater(ex) : ex)))
  }

  const handleSave = () => {
    const trimmed = name.trim()
    if (!trimmed || exercises.length === 0) return
    const nextRoutine: Routine = {
      id: initialRoutine?.id ?? createId('routine'),
      name: trimmed,
      description: description.trim() || `${exercises.length} exercises`,
      color:
        initialRoutine?.color ??
        ROUTINE_COLORS[Math.floor(Math.random() * ROUTINE_COLORS.length)],
      exercises,
    }
    onSave(nextRoutine)
    onClose()
  }

  const canSave = name.trim().length > 0 && exercises.length > 0

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {initialRoutine ? 'Edit Routine' : 'Create Routine'}
            </Text>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            <View style={styles.field}>
              <Text style={styles.label}>Routine Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g., Push Day, Upper Strength"
                placeholderTextColor={colors.textMuted}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Notes (Optional)</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Focus, split, or goal notes"
                placeholderTextColor={colors.textMuted}
                style={styles.input}
              />
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Exercises ({exercises.length})</Text>
              <Pressable
                onPress={() => {
                  setReplacingExerciseId(null)
                  setPickerOpen(true)
                }}
                style={styles.addExBtn}
              >
                <Text style={styles.addExBtnText}>+ Add Exercise</Text>
              </Pressable>
            </View>

            {exercises.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyText}>
                  Add exercises to configure weights and single-rep or rep-range targets.
                </Text>
              </View>
            ) : (
              exercises.map((ex) => (
                <View key={ex.id} style={styles.exerciseCard}>
                  <View style={styles.exerciseTop}>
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
                      style={styles.exerciseTitleWrap}
                    >
                      <Text style={styles.exerciseName}>{ex.name}</Text>
                      <Text style={styles.exerciseMeta}>
                        {ex.primaryMuscle} · {ex.equipmentType.toUpperCase()}
                      </Text>
                    </Pressable>
                    <View style={styles.exerciseActions}>
                      <Pressable
                        onPress={() => {
                          setReplacingExerciseId(ex.id)
                          setPickerOpen(true)
                        }}
                        style={styles.smallActionBtn}
                      >
                        <Text style={styles.smallActionText}>Replace</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => setExercises((prev) => prev.filter((item) => item.id !== ex.id))}
                        style={[styles.smallActionBtn, styles.dangerBtn]}
                      >
                        <Text style={styles.dangerText}>Remove</Text>
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.modeRow}>
                    <Text style={styles.modeLabel}>Rep Target Mode</Text>
                    <RepModeToggle
                      mode={ex.repMode}
                      onChange={(nextMode) =>
                        updateExercise(ex.id, (curr) => ({ ...curr, repMode: nextMode }))
                      }
                    />
                  </View>

                  <View style={styles.setHeaderRow}>
                    <Text style={[styles.colHeader, styles.setNumCol]}>Set</Text>
                    <Text style={[styles.colHeader, styles.weightCol]}>
                      {ex.equipmentType === 'dumbbell' ? 'Dumbbell (Tap)' : 'Weight (kg)'}
                    </Text>
                    <Text style={[styles.colHeader, styles.repsCol]}>
                      {ex.repMode === 'range' ? 'Rep Range' : 'Reps'}
                    </Text>
                    <View style={styles.removeCol} />
                  </View>

                  {ex.sets.map((set, index) => (
                    <View key={set.id} style={styles.setRow}>
                      <Text style={[styles.setIndex, styles.setNumCol]}>{index + 1}</Text>
                      <View style={styles.weightCol}>
                        <WeightInput
                          value={set.targetWeight}
                          equipmentType={ex.equipmentType}
                          compact
                          onChange={(nextWeight) =>
                            updateExercise(ex.id, (curr) => ({
                              ...curr,
                              sets: curr.sets.map((s) =>
                                s.id === set.id ? { ...s, targetWeight: nextWeight } : s,
                              ),
                            }))
                          }
                        />
                      </View>
                      <View style={styles.repsCol}>
                        <RepTargetInput
                          mode={ex.repMode}
                          reps={set.targetReps}
                          repRange={set.targetRepRange}
                          onChangeReps={(nextReps) =>
                            updateExercise(ex.id, (curr) => ({
                              ...curr,
                              sets: curr.sets.map((s) =>
                                s.id === set.id ? { ...s, targetReps: nextReps } : s,
                              ),
                            }))
                          }
                          onChangeRepRange={(nextRange) =>
                            updateExercise(ex.id, (curr) => ({
                              ...curr,
                              sets: curr.sets.map((s) =>
                                s.id === set.id ? { ...s, targetRepRange: nextRange } : s,
                              ),
                            }))
                          }
                        />
                      </View>
                      <Pressable
                        onPress={() =>
                          updateExercise(ex.id, (curr) => ({
                            ...curr,
                            sets: curr.sets.length > 1 ? curr.sets.filter((s) => s.id !== set.id) : curr.sets,
                          }))
                        }
                        style={styles.removeSetBtn}
                        accessibilityLabel="Remove set"
                      >
                        <Text style={styles.removeSetText}>×</Text>
                      </Pressable>
                    </View>
                  ))}

                  <Pressable
                    onPress={() =>
                      updateExercise(ex.id, (curr) => {
                        const last = curr.sets[curr.sets.length - 1]
                        return {
                          ...curr,
                          sets: [
                            ...curr.sets,
                            {
                              id: createId('rset'),
                              targetWeight: last?.targetWeight ?? (curr.equipmentType === 'dumbbell' ? 12.5 : 40),
                              targetReps: last?.targetReps ?? 10,
                              targetRepRange: last?.targetRepRange ?? '8-10',
                            },
                          ],
                        }
                      })
                    }
                    style={styles.addSetBtn}
                  >
                    <Text style={styles.addSetText}>+ Add Set</Text>
                  </Pressable>
                </View>
              ))
            )}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              onPress={handleSave}
              disabled={!canSave}
              style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
            >
              <Text style={styles.saveBtnText}>
                {initialRoutine ? 'Save Routine Changes' : 'Save Routine'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      <ExercisePickerModal
        visible={pickerOpen}
        title={replacingExerciseId ? 'Replace Exercise' : 'Add Exercise to Routine'}
        actionLabel={replacingExerciseId ? 'Replace' : 'Add'}
        onClose={() => {
          setPickerOpen(false)
          setReplacingExerciseId(null)
        }}
        onSelect={handleSelectExercise}
      />
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 560,
    height: '92%',
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '700',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 24,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: 14,
    paddingBottom: 20,
  },
  field: {
    gap: 6,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  input: {
    minHeight: 42,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  addExBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  addExBtnText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  emptyCard: {
    padding: 20,
    borderRadius: radii.lg,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
  },
  exerciseCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 10,
  },
  exerciseTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  exerciseTitleWrap: {
    flex: 1,
  },
  exerciseName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  exerciseActions: {
    flexDirection: 'row',
    gap: 6,
  },
  smallActionBtn: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radii.sm,
    backgroundColor: colors.surfaceMuted,
  },
  smallActionText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  dangerBtn: {
    backgroundColor: colors.dangerSoft,
  },
  dangerText: {
    color: colors.danger,
    fontSize: 11,
    fontWeight: '600',
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modeLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  setHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  colHeader: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  setNumCol: {
    width: 24,
    textAlign: 'center',
  },
  weightCol: {
    flex: 1.1,
  },
  repsCol: {
    flex: 1,
  },
  removeCol: {
    width: 28,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  setIndex: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  removeSetBtn: {
    width: 28,
    height: 36,
    borderRadius: radii.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeSetText: {
    color: colors.textMuted,
    fontSize: 18,
    lineHeight: 20,
  },
  addSetBtn: {
    alignItems: 'center',
    paddingVertical: 9,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addSetText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {
    paddingTop: 6,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  saveBtnDisabled: {
    opacity: 0.4,
  },
  saveBtnText: {
    color: colors.primaryText,
    fontSize: 14,
    fontWeight: '800',
  },
})
