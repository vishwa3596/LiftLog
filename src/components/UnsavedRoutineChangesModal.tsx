import { Modal, Pressable, Text, View } from 'react-native'
import { appStyles } from '../styles/appStyles'

type UnsavedRoutineChangesModalProps = {
  visible: boolean
  onSave: () => void
  onDiscard: () => void
  onCancel: () => void
}

export function UnsavedRoutineChangesModal({ visible, onSave, onDiscard, onCancel }: UnsavedRoutineChangesModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={appStyles.sheetBackdrop}>
        <Pressable style={appStyles.sheetDismissArea} onPress={onCancel} accessibilityLabel="Continue editing" />
        <View style={appStyles.exerciseActionsCard}>
          <Text style={appStyles.sectionTitle}>Unsaved changes</Text>
          <Text style={appStyles.sectionSubtitle}>Save your exercise targets before leaving?</Text>
          <Pressable onPress={onSave} style={appStyles.primaryButton}>
            <Text style={appStyles.primaryButtonText}>Save changes</Text>
          </Pressable>
          <Pressable onPress={onDiscard} style={appStyles.sheetActionDestructive}>
            <Text style={appStyles.sheetActionDestructiveText}>Discard changes</Text>
          </Pressable>
          <Pressable onPress={onCancel} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>Continue editing</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}
