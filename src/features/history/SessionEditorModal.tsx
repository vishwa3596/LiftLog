import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { CompletedExercise, CompletedSession, ExerciseItem } from '../../domain/types'
import {
  combineDateAndTimeIso,
  createId,
  toDateInputValue,
  toTimeInputValue,
} from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ExercisePickerModal } from '../../components/shared/ExercisePickerModal'
import { SessionTimeEditor } from '../../components/shared/SessionTimeEditor'
import { WeightInput } from '../../components/shared/WeightInput'

type SessionEditorModalProps = {
  session: CompletedSession | null
  onClose: () => void
  onSave: (updated: CompletedSession) => void
}

export function SessionEditorModal({ session, onClose, onSave }: SessionEditorModalProps) {
  const [dateValue, setDateValue] = useState('')
  const [timeValue, setTimeValue] = useState('')
  const [durationStr, setDurationStr] = useState('45')
  const [notes, setNotes] = useState('')
  const [exercises, setExercises] = useState<CompletedExercise[]>([])
  const [pickerOpen, setPickerOpen] = useState(false)
  const [replacingId, setReplacingId] = useState<string | null>(null)

  useEffect(() => {
    if (!session) return
    setDateValue(toDateInputValue(session.startedAt))
    setTimeValue(toTimeInputValue(session.startedAt))
    setDurationStr(String(session.durationMinutes))
    setNotes(session.notes)
    setExercises(
      session.exercises.map((ex) => ({
        ...ex,
        sets: ex.sets.map((s) => ({ ...s })),
      })),
    )
  }, [session?.id])

  if (!session) return null

  const updateExercise = (exId: string, updater: (ex: CompletedExercise) => CompletedExercise) => {
    setExercises((prev) => prev.map((ex) => (ex.id === exId ? updater(ex) : ex)))
  }

  const handleSelectExercise = (item: ExerciseItem) => {
    const newEx: CompletedExercise = {
      id: createId('ce'),
      exerciseId: item.id,
      name: item.name,
      primaryMuscle: item.primaryMuscle,
      category: item.category,
      equipmentType: item.equipmentType,
      sets: [
        {
          id: createId('cset'),
          weight: item.equipmentType === 'dumbbell' ? 12.5 : 40,
          reps: 10,
          completed: true,
        },
      ],
    }

    if (replacingId) {
      setExercises((prev) => prev.map((ex) => (ex.id === replacingId ? newEx : ex)))
      setReplacingId(null)
    } else {
      setExercises((prev) => [...prev, newEx])
    }
  }

  const handleSave = () => {
    const startedAt = combineDateAndTimeIso(dateValue, timeValue, session.startedAt)
    const durationMinutes = Math.max(1, Number(durationStr) || session.durationMinutes)
    const finishedAt = new Date(
      new Date(startedAt).getTime() + durationMinutes * 60_000,
    ).toISOString()

    onSave({
      ...session,
      startedAt,
      finishedAt,
      durationMinutes,
      notes: notes.trim(),
      exercises: exercises.filter((ex) => ex.sets.length > 0),
    })
    onClose()
  }

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Edit Completed Workout</Text>
              <Text style={styles.subtitle}>{session.routineName}</Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            <View style={styles.sectionCard}>
              <Text style={styles.sectionLabel}>Date, Time & Duration</Text>
              <SessionTimeEditor
                dateValue={dateValue}
                timeValue={timeValue}
                durationMinutes={durationStr}
                onChangeDate={setDateValue}
                onChangeTime={setTimeValue}
                onChangeDuration={setDurationStr}
              />
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Workout notes..."
                placeholderTextColor={colors.textMuted}
                style={styles.notesInput}
              />
            </View>

            <View style={styles.exHeaderRow}>
              <Text style={styles.sectionTitle}>Exercises ({exercises.length})</Text>
              <Pressable
                onPress={() => {
                  setReplacingId(null)
                  setPickerOpen(true)
                }}
                style={styles.addExBtn}
              >
                <Text style={styles.addExText}>+ Add Exercise</Text>
              </Pressable>
            </View>

            {exercises.map((ex) => (
              <View key={ex.id} style={styles.exerciseCard}>
                <View style={styles.exTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.exName}>{ex.name}</Text>
                    <Text style={styles.exMeta}>
                      {ex.primaryMuscle} · {ex.equipmentType.toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.exActions}>
                    <Pressable
                      onPress={() => {
                        setReplacingId(ex.id)
                        setPickerOpen(true)
                      }}
                      style={styles.smallBtn}
                    >
                      <Text style={styles.smallBtnText}>Replace</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => setExercises((prev) => prev.filter((item) => item.id !== ex.id))}
                      style={[styles.smallBtn, styles.dangerBtn]}
                    >
                      <Text style={styles.dangerText}>Remove</Text>
                    </Pressable>
                  </View>
                </View>

                {ex.sets.map((set, index) => (
                  <View key={set.id} style={styles.setRow}>
                    <Text style={styles.setIndex}>{index + 1}</Text>
                    <View style={{ flex: 1.2 }}>
                      <WeightInput
                        value={set.weight}
                        equipmentType={ex.equipmentType}
                        compact
                        onChange={(nextWeight) =>
                          updateExercise(ex.id, (curr) => ({
                            ...curr,
                            sets: curr.sets.map((s) =>
                              s.id === set.id ? { ...s, weight: nextWeight } : s,
                            ),
                          }))
                        }
                      />
                    </View>
                    <View style={styles.repsBox}>
                      <TextInput
                        value={set.reps > 0 ? String(set.reps) : ''}
                        onChangeText={(val) => {
                          const clean = val.replace(/[^0-9]/g, '')
                          updateExercise(ex.id, (curr) => ({
                            ...curr,
                            sets: curr.sets.map((s) =>
                              s.id === set.id ? { ...s, reps: clean === '' ? 0 : Number(clean) } : s,
                            ),
                          }))
                        }}
                        keyboardType="number-pad"
                        placeholder="0"
                        placeholderTextColor={colors.textMuted}
                        style={styles.repsInput}
                      />
                      <Text style={styles.repsUnit}>reps</Text>
                    </View>
                    <Pressable
                      onPress={() =>
                        updateExercise(ex.id, (curr) => ({
                          ...curr,
                          sets: curr.sets.filter((s) => s.id !== set.id),
                        }))
                      }
                      style={styles.delSetBtn}
                    >
                      <Text style={styles.delSetText}>×</Text>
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
                            id: createId('cset'),
                            weight: last?.weight ?? (curr.equipmentType === 'dumbbell' ? 12.5 : 40),
                            reps: last?.reps ?? 10,
                            completed: true,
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
            ))}
          </ScrollView>

          <Pressable onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save Workout Changes</Text>
          </Pressable>
        </View>
      </View>

      <ExercisePickerModal
        visible={pickerOpen}
        title={replacingId ? 'Replace Exercise' : 'Add Exercise'}
        actionLabel={replacingId ? 'Replace' : 'Add'}
        onClose={() => {
          setPickerOpen(false)
          setReplacingId(null)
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: colors.text, fontSize: 22, lineHeight: 24 },
  scroll: { flex: 1 },
  scrollContent: { gap: 14, paddingBottom: 18 },
  sectionCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 10,
  },
  sectionLabel: { color: colors.text, fontSize: 13, fontWeight: '700' },
  notesInput: {
    minHeight: 38,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: 10,
    fontSize: 13,
  },
  exHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
  addExBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  addExText: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  exerciseCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 8,
  },
  exTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
  exName: { color: colors.text, fontSize: 14, fontWeight: '700' },
  exMeta: { color: colors.textSecondary, fontSize: 11, marginTop: 2 },
  exActions: { flexDirection: 'row', gap: 6 },
  smallBtn: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: radii.sm, backgroundColor: colors.surfaceMuted },
  smallBtnText: { color: colors.textSecondary, fontSize: 11, fontWeight: '600' },
  dangerBtn: { backgroundColor: colors.dangerSoft },
  dangerText: { color: colors.danger, fontSize: 11, fontWeight: '600' },
  setRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  setIndex: { width: 22, textAlign: 'center', color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  repsBox: {
    width: 92,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 36,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 8,
    gap: 4,
    overflow: 'hidden',
  },
  repsInput: { flex: 1, minWidth: 0, width: '100%', color: colors.text, fontSize: 13, fontWeight: '600', textAlign: 'center', paddingVertical: 5 },
  repsUnit: { color: colors.textMuted, fontSize: 10, fontWeight: '600' },
  delSetBtn: { width: 28, height: 36, alignItems: 'center', justifyContent: 'center' },
  delSetText: { color: colors.textMuted, fontSize: 18, lineHeight: 20 },
  addSetBtn: {
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addSetText: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  saveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  saveBtnText: { color: colors.primaryText, fontSize: 14, fontWeight: '800' },
})
