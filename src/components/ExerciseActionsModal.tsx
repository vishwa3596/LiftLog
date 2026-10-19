import { Modal, Pressable, Text, View } from 'react-native'
import { appStyles } from '../styles/appStyles'

type ExerciseActionsModalProps = {
  visible: boolean
  exerciseName: string
  onClose: () => void
  onReplace: () => void
  onRemove: () => void
}

export function ExerciseActionsModal({
  visible,
  exerciseName,
  onClose,
  onReplace,
  onRemove,
}: ExerciseActionsModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={appStyles.sheetBackdrop}>
        <Pressable style={appStyles.sheetDismissArea} onPress={onClose} accessibilityLabel="Close exercise options" />
        <View style={appStyles.exerciseActionsCard}>
          <Text style={appStyles.sectionTitle}>{exerciseName}</Text>
          <Text style={appStyles.sectionSubtitle}>Exercise options</Text>
          <Pressable onPress={onReplace} style={appStyles.sheetAction}>
            <Text style={appStyles.sheetActionText}>Replace exercise</Text>
          </Pressable>
          <Pressable onPress={onRemove} style={appStyles.sheetActionDestructive}>
            <Text style={appStyles.sheetActionDestructiveText}>Remove exercise</Text>
          </Pressable>
          <Pressable onPress={onClose} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}
