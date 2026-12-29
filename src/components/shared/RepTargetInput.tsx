import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { RepMode } from '../../domain/types'
import { colors, radii } from '../../theme/tokens'

type RepModeToggleProps = {
  mode: RepMode
  onChange: (nextMode: RepMode) => void
}

export function RepModeToggle({ mode, onChange }: RepModeToggleProps) {
  return (
    <View style={styles.toggleRow}>
      <Pressable
        onPress={() => onChange('reps')}
        style={[styles.togglePill, mode === 'reps' && styles.togglePillActive]}
      >
        <Text style={[styles.toggleText, mode === 'reps' && styles.toggleTextActive]}>Fixed Reps</Text>
      </Pressable>
      <Pressable
        onPress={() => onChange('range')}
        style={[styles.togglePill, mode === 'range' && styles.togglePillActive]}
      >
        <Text style={[styles.toggleText, mode === 'range' && styles.toggleTextActive]}>Rep Range</Text>
      </Pressable>
    </View>
  )
}

type RepTargetInputProps = {
  mode: RepMode
  reps: number
  repRange?: string
  onChangeReps: (nextReps: number) => void
  onChangeRepRange: (nextRange: string) => void
}

export function RepTargetInput({
  mode,
  reps,
  repRange,
  onChangeReps,
  onChangeRepRange,
}: RepTargetInputProps) {
  if (mode === 'range') {
    const [minStr = '', maxStr = ''] = (repRange ?? `${reps}-${reps + 2}`).split('-')
    const updateRange = (nextMin: string, nextMax: string) => {
      const cleanMin = nextMin.replace(/[^0-9]/g, '')
      const cleanMax = nextMax.replace(/[^0-9]/g, '')
      onChangeRepRange(`${cleanMin}-${cleanMax}`)
      const parsedMax = Number(cleanMax) || Number(cleanMin) || reps
      if (parsedMax > 0) onChangeReps(parsedMax)
    }

    return (
      <View style={styles.rangeRow}>
        <TextInput
          value={minStr}
          onChangeText={(val) => updateRange(val, maxStr)}
          keyboardType="number-pad"
          placeholder="8"
          placeholderTextColor={colors.textMuted}
          style={styles.rangeInput}
          accessibilityLabel="Minimum reps"
        />
        <Text style={styles.dash}>–</Text>
        <TextInput
          value={maxStr}
          onChangeText={(val) => updateRange(minStr, val)}
          keyboardType="number-pad"
          placeholder="10"
          placeholderTextColor={colors.textMuted}
          style={styles.rangeInput}
          accessibilityLabel="Maximum reps"
        />
      </View>
    )
  }

  return (
    <View style={styles.singleWrapper}>
      <TextInput
        value={reps > 0 ? String(reps) : ''}
        onChangeText={(val) => {
          const clean = val.replace(/[^0-9]/g, '')
          onChangeReps(clean === '' ? 0 : Number(clean))
        }}
        keyboardType="number-pad"
        placeholder="8"
        placeholderTextColor={colors.textMuted}
        style={styles.singleInput}
        accessibilityLabel="Target reps"
      />
      <Text style={styles.unit}>reps</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: colors.bg,
    borderRadius: radii.md,
    padding: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  togglePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.sm,
  },
  togglePillActive: {
    backgroundColor: colors.primarySoft,
  },
  toggleText: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: colors.primary,
  },
  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rangeInput: {
    flex: 1,
    minWidth: 34,
    minHeight: 36,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 6,
  },
  dash: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  singleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 36,
    paddingHorizontal: 10,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  singleInput: {
    flex: 1,
    minWidth: 28,
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 6,
  },
  unit: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
})
