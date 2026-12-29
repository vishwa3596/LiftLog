import { StyleSheet, Text, TextInput, View } from 'react-native'
import { colors, radii } from '../../theme/tokens'

type SessionTimeEditorProps = {
  dateValue: string
  timeValue: string
  durationMinutes: string
  onChangeDate: (val: string) => void
  onChangeTime: (val: string) => void
  onChangeDuration: (val: string) => void
}

export function SessionTimeEditor({
  dateValue,
  timeValue,
  durationMinutes,
  onChangeDate,
  onChangeTime,
  onChangeDuration,
}: SessionTimeEditorProps) {
  return (
    <View style={styles.grid}>
      <View style={styles.field}>
        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput
          value={dateValue}
          onChangeText={onChangeDate}
          placeholder="2026-12-28"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          accessibilityLabel="Workout date"
        />
      </View>
      <View style={styles.fieldSmall}>
        <Text style={styles.label}>Start (HH:MM)</Text>
        <TextInput
          value={timeValue}
          onChangeText={onChangeTime}
          placeholder="18:00"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          accessibilityLabel="Start time"
        />
      </View>
      <View style={styles.fieldSmall}>
        <Text style={styles.label}>Duration (min)</Text>
        <TextInput
          value={durationMinutes}
          onChangeText={(val) => onChangeDuration(val.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
          placeholder="45"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          accessibilityLabel="Duration in minutes"
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: 8,
  },
  field: {
    flex: 1.35,
    gap: 5,
  },
  fieldSmall: {
    flex: 1,
    gap: 5,
  },
  label: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  input: {
    minHeight: 38,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    paddingHorizontal: 10,
  },
})
