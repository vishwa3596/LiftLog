import { useEffect, useState } from 'react'
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { colors, radii } from '../../theme/tokens'

type EmailSyncModalProps = {
  visible: boolean
  currentEmail?: string
  isSyncing: boolean
  syncStatus: string
  onClose: () => void
  onConnectEmail: (email: string) => Promise<void>
}

export function EmailSyncModal({
  visible,
  currentEmail,
  isSyncing,
  syncStatus,
  onClose,
  onConnectEmail,
}: EmailSyncModalProps) {
  const [email, setEmail] = useState(currentEmail ?? '')
  const [error, setError] = useState('')

  useEffect(() => {
    if (visible) {
      setEmail(currentEmail ?? '')
      setError('')
    }
  }, [visible, currentEmail])

  const handleSubmit = async () => {
    const trimmed = email.trim().toLowerCase()
    if (!trimmed || !trimmed.includes('@')) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    try {
      await onConnectEmail(trimmed)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to Supabase.')
    }
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.dismiss} onPress={onClose} />
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Cloud Sync (Supabase)</Text>
              <Text style={styles.subtitle}>
                Enter your email to save splits, goals, and workouts to Supabase—no password needed.
              </Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Email ID</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
              accessibilityLabel="Email address for cloud sync"
            />
          </View>

          {syncStatus ? <Text style={styles.statusText}>{syncStatus}</Text> : null}
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable
            onPress={() => void handleSubmit()}
            disabled={isSyncing}
            style={[styles.saveBtn, isSyncing && styles.saveBtnDisabled]}
            accessibilityRole="button"
          >
            <Text style={styles.saveBtnText}>
              {isSyncing ? 'Syncing…' : currentEmail ? 'Sync Now / Update Email' : 'Connect & Sync'}
            </Text>
          </Pressable>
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
    padding: 16,
  },
  dismiss: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  card: {
    width: '100%',
    maxWidth: 420,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 14,
  },
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  title: { color: colors.text, fontSize: 18, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 3, lineHeight: 17 },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: colors.text, fontSize: 22, lineHeight: 24 },
  field: { gap: 6 },
  label: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  input: {
    minHeight: 44,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  statusText: { color: colors.success, fontSize: 12, fontWeight: '600' },
  errorText: { color: colors.danger, fontSize: 12, fontWeight: '600' },
  saveBtn: {
    paddingVertical: 13,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: { color: colors.primaryText, fontSize: 14, fontWeight: '900' },
})
