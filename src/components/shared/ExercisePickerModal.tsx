import { useMemo, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { EXERCISE_CATALOG } from '../../domain/catalog'
import { EquipmentType, ExerciseItem } from '../../domain/types'
import { colors, radii } from '../../theme/tokens'
import { ExerciseAnimationModal } from './ExerciseAnimationModal'

type FilterKey = 'all' | EquipmentType

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'barbell', label: 'Barbell' },
  { key: 'dumbbell', label: 'Dumbbell' },
  { key: 'cable', label: 'Cable' },
  { key: 'machine', label: 'Machine' },
  { key: 'bodyweight', label: 'Bodyweight' },
]

type ExercisePickerModalProps = {
  visible: boolean
  title?: string
  actionLabel?: string
  onClose: () => void
  onSelect: (exercise: ExerciseItem) => void
}

export function ExercisePickerModal({
  visible,
  title = 'Choose Exercise',
  actionLabel = 'Add',
  onClose,
  onSelect,
}: ExercisePickerModalProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FilterKey>('all')
  const [previewExercise, setPreviewExercise] = useState<ExerciseItem | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EXERCISE_CATALOG.filter((item) => {
      if (filter !== 'all' && item.equipmentType !== filter) return false
      if (!q) return true
      return `${item.name} ${item.primaryMuscle} ${item.equipment} ${item.category}`
        .toLowerCase()
        .includes(q)
    })
  }, [query, filter])

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.subtitle}>Tap an exercise to preview its animation</Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by exercise, muscle, or equipment..."
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            autoCorrect={false}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar} contentContainerStyle={styles.filterContent}>
            {FILTERS.map((f) => (
              <Pressable
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={[styles.filterPill, filter === f.key && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, filter === f.key && styles.filterTextActive]}>
                  {f.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
            {filtered.map((item) => (
              <View key={item.id} style={styles.row}>
                <Pressable
                  onPress={() => setPreviewExercise(item)}
                  style={styles.rowInfo}
                  accessibilityRole="button"
                >
                  <View style={styles.nameRow}>
                    <Text style={styles.name}>{item.name}</Text>
                    {item.animationId ? <Text style={styles.animTag}>ANIM</Text> : null}
                  </View>
                  <Text style={styles.meta}>
                    {item.primaryMuscle} · {item.equipment}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    onSelect(item)
                    setQuery('')
                    onClose()
                  }}
                  style={styles.selectBtn}
                  accessibilityRole="button"
                >
                  <Text style={styles.selectBtnText}>{actionLabel}</Text>
                </Pressable>
              </View>
            ))}
            {filtered.length === 0 ? (
              <Text style={styles.emptyText}>No exercises match your search.</Text>
            ) : null}
          </ScrollView>
        </View>
      </View>

      <ExerciseAnimationModal
        exercise={previewExercise}
        onClose={() => setPreviewExercise(null)}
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
    maxWidth: 520,
    height: '88%',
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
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
  searchInput: {
    minHeight: 42,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 14,
  },
  filterBar: {
    flexGrow: 0,
  },
  filterContent: {
    gap: 8,
    paddingVertical: 2,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterPillActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  filterText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.primary,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    gap: 3,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  animTag: {
    color: colors.success,
    backgroundColor: colors.successSoft,
    fontSize: 9,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  selectBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radii.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  selectBtnText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 24,
  },
})
