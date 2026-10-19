import { Modal, Pressable, Text, View } from 'react-native'
import { appStyles } from '../styles/appStyles'

type HistoryActionsModalProps = {
  visible: boolean
  workoutName: string
  onClose: () => void
  onEdit: () => void
  onCopy: () => void
  onDelete: () => void
}

export function HistoryActionsModal({ visible, workoutName, onClose, onEdit, onCopy, onDelete }: HistoryActionsModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={appStyles.sheetBackdrop}>
        <Pressable style={appStyles.sheetDismissArea} onPress={onClose} accessibilityLabel="Close workout options" />
        <View style={appStyles.exerciseActionsCard}>
          <Text style={appStyles.sectionTitle}>{workoutName}</Text>
          <Text style={appStyles.sectionSubtitle}>Workout options</Text>
          <Pressable onPress={onEdit} style={appStyles.sheetAction}>
            <Text style={appStyles.sheetActionText}>Edit workout</Text>
          </Pressable>
          <Pressable onPress={onCopy} style={appStyles.sheetAction}>
            <Text style={appStyles.sheetActionText}>Copy workout text</Text>
          </Pressable>
          <Pressable onPress={onDelete} style={appStyles.sheetActionDestructive}>
            <Text style={appStyles.sheetActionDestructiveText}>Delete workout</Text>
          </Pressable>
          <Pressable onPress={onClose} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}
