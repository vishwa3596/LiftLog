import { Modal, Pressable, Text, TextInput, View } from 'react-native'
import { appStyles } from '../styles/appStyles'

export type ModalAction = {
  label: string
  onPress: () => void
  destructive?: boolean
}

type AppActionModalProps = {
  visible: boolean
  title: string
  subtitle: string
  value: string
  onChangeText: (value: string) => void
  onClose: () => void
  actions: ModalAction[]
}

export function AppActionModal({
  visible,
  title,
  subtitle,
  value,
  onChangeText,
  onClose,
  actions,
}: AppActionModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={appStyles.sheetBackdrop}>
        <Pressable style={appStyles.sheetDismissArea} onPress={onClose} accessibilityLabel="Close" />
        <View style={appStyles.exerciseActionsCard}>
          <Text style={appStyles.sectionTitle}>{title}</Text>
          <Text style={appStyles.sectionSubtitle}>{subtitle}</Text>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder="Name"
            placeholderTextColor="#98A39C"
            style={appStyles.input}
            selectTextOnFocus
          />
          {actions.map((action) => (
            <Pressable
              key={action.label}
              onPress={action.onPress}
              style={action.destructive ? appStyles.sheetActionDestructive : appStyles.sheetAction}
            >
              <Text style={action.destructive ? appStyles.sheetActionDestructiveText : appStyles.sheetActionText}>
                {action.label}
              </Text>
            </Pressable>
          ))}
          <Pressable onPress={onClose} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}
