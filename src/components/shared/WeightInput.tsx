import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { DUMBBELL_WEIGHT_PRESETS } from '../../domain/catalog'
import { EquipmentType } from '../../domain/types'
import { formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'

type WeightInputProps = {
  value: number
  equipmentType: EquipmentType
  onChange: (nextWeight: number) => void
  compact?: boolean
  accessibilityLabel?: string
}

export function WeightInput({
  value,
  equipmentType,
  onChange,
  compact = false,
  accessibilityLabel = 'Weight in kg',
}: WeightInputProps) {
  const [pickerOpen, setPickerOpen] = useState(false)
  const [draft, setDraft] = useState(value > 0 ? formatWeight(value) : '')

  useEffect(() => {
    const parsed = Number(draft)
    if (!Number.isFinite(parsed) || parsed !== value) {
      setDraft(value > 0 ? formatWeight(value) : '')
    }
  }, [value])

  if (equipmentType === 'dumbbell') {
    return (
      <>
        <Pressable
          onPress={() => setPickerOpen(true)}
          style={[styles.dumbbellTrigger, compact && styles.compact]}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
        >
          <Text style={styles.dumbbellTriggerText}>
            {value > 0 ? `${formatWeight(value)} kg` : 'Pick kg'}
          </Text>
          <Text style={styles.dumbbellChevron}>▾</Text>
        </Pressable>

        <Modal
          visible={pickerOpen}
          transparent
          animationType="none"
          onRequestClose={() => setPickerOpen(false)}
        >
          <View style={styles.modalBackdrop}>
            <Pressable style={styles.dismissArea} onPress={() => setPickerOpen(false)} />
            <View style={styles.modalSheet}>
              <View style={styles.sheetHeader}>
                <View>
                  <Text style={styles.sheetTitle}>Select Dumbbell Weight</Text>
                  <Text style={styles.sheetSubtitle}>Tap a weight preset (kg per dumbbell)</Text>
                </View>
                <Pressable onPress={() => setPickerOpen(false)} style={styles.closeBtn}>
                  <Text style={styles.closeBtnText}>×</Text>
                </Pressable>
              </View>

              <ScrollView contentContainerStyle={styles.presetGrid}>
                {DUMBBELL_WEIGHT_PRESETS.map((preset) => {
                  const selected = Math.abs(preset - value) < 0.01
                  return (
                    <Pressable
                      key={preset}
                      onPress={() => {
                        onChange(preset)
                        setPickerOpen(false)
                      }}
                      style={[styles.presetChip, selected && styles.presetChipActive]}
                      accessibilityRole="button"
                    >
                      <Text style={[styles.presetChipText, selected && styles.presetChipTextActive]}>
                        {formatWeight(preset)} kg
                      </Text>
                    </Pressable>
                  )
                })}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </>
    )
  }

  return (
    <View style={[styles.numericWrapper, compact && styles.compact]}>
      <TextInput
        value={draft}
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9.]/g, '')
          setDraft(cleaned)
          const parsed = Number(cleaned)
          if (cleaned === '') {
            onChange(0)
          } else if (Number.isFinite(parsed)) {
            onChange(parsed)
          }
        }}
        keyboardType="decimal-pad"
        placeholder="0"
        placeholderTextColor={colors.textMuted}
        style={styles.numericInput}
        accessibilityLabel={accessibilityLabel}
      />
      <Text style={styles.unitLabel}>kg</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  compact: {
    minHeight: 36,
  },
  dumbbellTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    minHeight: 40,
    paddingHorizontal: 10,
    borderRadius: radii.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  dumbbellTriggerText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  dumbbellChevron: {
    color: colors.primary,
    fontSize: 11,
  },
  numericWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 40,
    paddingHorizontal: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  numericInput: {
    flex: 1,
    minWidth: 0,
    width: '100%',
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 6,
  },
  unitLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 12,
  },
  dismissArea: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  modalSheet: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '72%',
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 14,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  sheetTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  sheetSubtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 24,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 6,
  },
  presetChip: {
    width: '23%',
    minWidth: 74,
    paddingVertical: 12,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  presetChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  presetChipText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  presetChipTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
})
