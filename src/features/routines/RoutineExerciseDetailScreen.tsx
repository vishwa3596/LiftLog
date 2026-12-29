import { Pressable, StyleSheet, Text, View } from 'react-native'
import { CompletedSession, ExerciseItem } from '../../domain/types'
import { colors, radii } from '../../theme/tokens'
import { ExerciseDetailContent } from '../../components/shared/ExerciseDetailContent'

type RoutineExerciseDetailScreenProps = {
  exercise: ExerciseItem
  sessions: CompletedSession[]
  onBack: () => void
}

export function RoutineExerciseDetailScreen({
  exercise,
  sessions,
  onBack,
}: RoutineExerciseDetailScreenProps) {
  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} style={styles.backBtn} accessibilityRole="button">
          <Text style={styles.backBtnText}>‹ Routines</Text>
        </Pressable>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {exercise.name}
          </Text>
          <Text style={styles.subtitle}>
            {exercise.primaryMuscle} · {exercise.equipment}
          </Text>
        </View>
      </View>

      <ExerciseDetailContent exercise={exercise} sessions={sessions} />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  backBtnText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  titleBlock: { flex: 1 },
  title: { color: colors.text, fontSize: 18, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 1 },
})
