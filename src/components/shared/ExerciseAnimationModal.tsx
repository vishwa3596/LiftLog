import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import { CompletedSession, ExerciseItem } from '../../domain/types'
import { colors, radii } from '../../theme/tokens'
import { ExerciseDetailContent } from './ExerciseDetailContent'

type ExerciseAnimationModalProps = {
  exercise: ExerciseItem | null
  sessions?: CompletedSession[]
  onClose: () => void
}

export function ExerciseAnimationModal({
  exercise,
  sessions = [],
  onClose,
}: ExerciseAnimationModalProps) {
  if (!exercise) return null

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable
          style={styles.dismissArea}
          onPress={onClose}
          accessibilityLabel="Close exercise details"
        />
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title} numberOfLines={1}>
                {exercise.name}
              </Text>
              <Text style={styles.subtitle}>
                {exercise.primaryMuscle} · {exercise.equipment}
              </Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close">
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          <ExerciseDetailContent exercise={exercise} sessions={sessions} />
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
  },
  dismissArea: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    height: '88%',
    borderRadius: radii.xl,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerText: { flex: 1 },
  title: { color: colors.text, fontSize: 18, fontWeight: '800' },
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
})
