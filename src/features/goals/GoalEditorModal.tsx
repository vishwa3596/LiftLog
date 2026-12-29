import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { resolveExercise } from '../../domain/catalog'
import { ExerciseItem, Goal, GoalExerciseLink, GoalExerciseRole, GoalMetricMode } from '../../domain/types'
import { createId } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'
import { ExercisePickerModal } from '../../components/shared/ExercisePickerModal'

type GoalEditorModalProps = {
  visible: boolean
  initialGoal: Goal | null
  onClose: () => void
  onSave: (goal: Goal) => void
}

type PickerTarget = 'target' | 'primary' | 'accessory' | null

export function GoalEditorModal({
  visible,
  initialGoal,
  onClose,
  onSave,
}: GoalEditorModalProps) {
  const [title, setTitle] = useState('')
  const [targetExerciseId, setTargetExerciseId] = useState('barbell_bench_press')
  const [targetWeightStr, setTargetWeightStr] = useState('100')
  const [metricMode, setMetricMode] = useState<GoalMetricMode>('max_weight')
  const [linkedExercises, setLinkedExercises] = useState<GoalExerciseLink[]>([])
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>(null)

  useEffect(() => {
    if (!visible) return
    if (initialGoal) {
      setTitle(initialGoal.title)
      setTargetExerciseId(initialGoal.targetExerciseId)
      setTargetWeightStr(String(initialGoal.targetWeightKg))
      setMetricMode(initialGoal.metricMode)
      setLinkedExercises(initialGoal.linkedExercises.map((l) => ({ ...l })))
    } else {
      setTitle('')
      setTargetExerciseId('barbell_bench_press')
      setTargetWeightStr('100')
      setMetricMode('max_weight')
      setLinkedExercises([{ exerciseId: 'barbell_bench_press', role: 'primary' }])
    }
  }, [visible, initialGoal])

  const targetExercise = resolveExercise({ id: targetExerciseId })

  const handleSelectExercise = (item: ExerciseItem) => {
    if (pickerTarget === 'target') {
      setTargetExerciseId(item.id)
      if (!title.trim()) {
        setTitle(`${targetWeightStr || '100'} kg ${item.name}`)
      }
      setLinkedExercises((prev) =>
        prev.some((l) => l.exerciseId === item.id)
          ? prev
          : [{ exerciseId: item.id, role: 'primary' }, ...prev],
      )
    } else if (pickerTarget === 'primary' || pickerTarget === 'accessory') {
      const role: GoalExerciseRole = pickerTarget
      setLinkedExercises((prev) => {
        const filtered = prev.filter((l) => l.exerciseId !== item.id)
        return [...filtered, { exerciseId: item.id, role }]
      })
    }
    setPickerTarget(null)
  }

  const removeLinked = (exerciseId: string) => {
    setLinkedExercises((prev) => prev.filter((l) => l.exerciseId !== exerciseId))
  }

  const targetWeightKg = Number(targetWeightStr)
  const canSave = title.trim().length > 0 && Number.isFinite(targetWeightKg) && targetWeightKg > 0

  const handleSave = () => {
    if (!canSave) return
    onSave({
      id: initialGoal?.id ?? createId('goal'),
      title: title.trim(),
      targetExerciseId,
      targetWeightKg,
      metricMode,
      linkedExercises,
      createdAt: initialGoal?.createdAt ?? new Date().toISOString(),
    })
    onClose()
  }

  const primaryLinks = linkedExercises.filter((l) => l.role === 'primary')
  const accessoryLinks = linkedExercises.filter((l) => l.role === 'accessory')

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>{initialGoal ? 'Edit Goal' : 'Create Strength Goal'}</Text>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            <View style={styles.field}>
              <Text style={styles.label}>Goal Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g., 100 kg Bench Press"
                placeholderTextColor={colors.textMuted}
                style={styles.input}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.field, { flex: 1.4 }]}>
                <Text style={styles.label}>Target Exercise</Text>
                <Pressable
                  onPress={() => setPickerTarget('target')}
                  style={styles.pickerTrigger}
                >
                  <Text style={styles.pickerTriggerText} numberOfLines={1}>
                    {targetExercise.name}
                  </Text>
                  <Text style={styles.pickerChevron}>▾</Text>
                </Pressable>
              </View>
              <View style={[styles.field, { flex: 0.8 }]}>
                <Text style={styles.label}>Target (kg)</Text>
                <TextInput
                  value={targetWeightStr}
                  onChangeText={(v) => setTargetWeightStr(v.replace(/[^0-9.]/g, ''))}
                  keyboardType="decimal-pad"
                  placeholder="100"
                  placeholderTextColor={colors.textMuted}
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Progress Metric</Text>
              <View style={styles.modeRow}>
                <Pressable
                  onPress={() => setMetricMode('max_weight')}
                  style={[styles.modeBtn, metricMode === 'max_weight' && styles.modeBtnActive]}
                >
                  <Text style={[styles.modeText, metricMode === 'max_weight' && styles.modeTextActive]}>
                    Heaviest Weight
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setMetricMode('estimated_1rm')}
                  style={[styles.modeBtn, metricMode === 'estimated_1rm' && styles.modeBtnActive]}
                >
                  <Text style={[styles.modeText, metricMode === 'estimated_1rm' && styles.modeTextActive]}>
                    Estimated 1RM
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.groupBlock}>
              <View style={styles.groupHeader}>
                <Text style={styles.groupTitle}>Primary Movers</Text>
                <Pressable onPress={() => setPickerTarget('primary')} style={styles.addChip}>
                  <Text style={styles.addChipText}>+ Add Primary</Text>
                </Pressable>
              </View>
              {primaryLinks.map((link) => {
                const ex = resolveExercise({ id: link.exerciseId })
                return (
                  <View key={`p-${link.exerciseId}`} style={styles.linkRow}>
                    <View style={[styles.roleDot, { backgroundColor: colors.primary }]} />
                    <Text style={styles.linkName}>{ex.name}</Text>
                    <Pressable onPress={() => removeLinked(link.exerciseId)} style={styles.removeBtn}>
                      <Text style={styles.removeBtnText}>×</Text>
                    </Pressable>
                  </View>
                )
              })}
              {primaryLinks.length === 0 ? (
                <Text style={styles.emptyHint}>Add main compound lifts driving this goal.</Text>
              ) : null}
            </View>

            <View style={styles.groupBlock}>
              <View style={styles.groupHeader}>
                <Text style={styles.groupTitle}>Accessories</Text>
                <Pressable onPress={() => setPickerTarget('accessory')} style={[styles.addChip, styles.addChipAmber]}>
                  <Text style={[styles.addChipText, styles.addChipAmberText]}>+ Add Accessory</Text>
                </Pressable>
              </View>
              {accessoryLinks.map((link) => {
                const ex = resolveExercise({ id: link.exerciseId })
                return (
                  <View key={`a-${link.exerciseId}`} style={styles.linkRow}>
                    <View style={[styles.roleDot, { backgroundColor: colors.warning }]} />
                    <Text style={styles.linkName}>{ex.name}</Text>
                    <Pressable onPress={() => removeLinked(link.exerciseId)} style={styles.removeBtn}>
                      <Text style={styles.removeBtnText}>×</Text>
                    </Pressable>
                  </View>
                )
              })}
              {accessoryLinks.length === 0 ? (
                <Text style={styles.emptyHint}>Add supporting isolation or secondary exercises.</Text>
              ) : null}
            </View>
          </ScrollView>

          <Pressable
            onPress={handleSave}
            disabled={!canSave}
            style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
          >
            <Text style={styles.saveBtnText}>
              {initialGoal ? 'Save Goal' : 'Create Goal'}
            </Text>
          </Pressable>
        </View>
      </View>

      <ExercisePickerModal
        visible={pickerTarget !== null}
        title={
          pickerTarget === 'target'
            ? 'Select Target Exercise'
            : pickerTarget === 'primary'
              ? 'Add Primary Mover'
              : 'Add Accessory Exercise'
        }
        actionLabel="Select"
        onClose={() => setPickerTarget(null)}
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
    maxWidth: 540,
    height: '90%',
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
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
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
  scrollContent: { gap: 14, paddingBottom: 16 },
  row: { flexDirection: 'row', gap: 10 },
  field: { gap: 6 },
  label: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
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
  pickerTrigger: {
    minHeight: 42,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  pickerTriggerText: { color: colors.text, fontSize: 13, fontWeight: '600', flex: 1 },
  pickerChevron: { color: colors.textMuted, fontSize: 12 },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  modeBtnActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  modeText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  modeTextActive: { color: colors.primary, fontWeight: '700' },
  groupBlock: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 8,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  groupTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  addChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
  },
  addChipText: { color: colors.primary, fontSize: 11, fontWeight: '700' },
  addChipAmber: { backgroundColor: colors.warningSoft },
  addChipAmberText: { color: colors.warning },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  roleDot: { width: 8, height: 8, borderRadius: 4 },
  linkName: { color: colors.text, fontSize: 13, fontWeight: '600', flex: 1 },
  removeBtn: { width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  removeBtnText: { color: colors.textMuted, fontSize: 18, lineHeight: 20 },
  emptyHint: { color: colors.textMuted, fontSize: 12 },
  saveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  saveBtnDisabled: { opacity: 0.4 },
  saveBtnText: { color: colors.primaryText, fontSize: 14, fontWeight: '800' },
})
