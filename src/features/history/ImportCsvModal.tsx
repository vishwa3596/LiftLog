import { useRef, useState } from 'react'
import { Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { CsvImportResult, parseHevyCsv } from '../../domain/hevyCsv'
import { CompletedSession } from '../../domain/types'
import { colors, radii } from '../../theme/tokens'

type ImportCsvModalProps = {
  visible: boolean
  onClose: () => void
  onImportSessions: (sessions: CompletedSession[]) => void
}

export function ImportCsvModal({
  visible,
  onClose,
  onImportSessions,
}: ImportCsvModalProps) {
  const [csvText, setCsvText] = useState('')
  const [fileName, setFileName] = useState('')
  const [preview, setPreview] = useState<CsvImportResult | null>(null)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const reset = () => {
    setCsvText('')
    setFileName('')
    setPreview(null)
    setError('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const parseContent = (content: string) => {
    setError('')
    try {
      const result = parseHevyCsv(content)
      setPreview(result)
    } catch (err) {
      setPreview(null)
      setError(err instanceof Error ? err.message : 'Could not parse CSV.')
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : ''
      setCsvText(text)
      parseContent(text)
    }
    reader.onerror = () => setError('Could not read the selected CSV file.')
    reader.readAsText(file)
  }

  const handleConfirmImport = () => {
    if (!preview) return
    onImportSessions(preview.sessions)
    handleClose()
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.dismiss} onPress={handleClose} />
        <View style={styles.card}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Import Hevy CSV</Text>
              <Text style={styles.subtitle}>
                Import workout history exported from Hevy (or compatible CSV)
              </Text>
            </View>
            <Pressable onPress={handleClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>×</Text>
            </Pressable>
          </View>

          {Platform.OS === 'web' ? (
            <View style={styles.uploadBox}>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <Pressable
                onPress={() => fileInputRef.current?.click()}
                style={styles.chooseFileBtn}
                accessibilityRole="button"
              >
                <Text style={styles.chooseFileText}>
                  {fileName ? `Selected: ${fileName}` : 'Choose Hevy .csv File'}
                </Text>
              </Pressable>
              <Text style={styles.hintText}>
                In Hevy: Profile → Settings → Export &amp; Import Data → Export Workouts (CSV)
              </Text>
            </View>
          ) : null}

          <View style={styles.pasteWrap}>
            <Text style={styles.label}>Or paste CSV text directly</Text>
            <TextInput
              value={csvText}
              onChangeText={(text) => {
                setCsvText(text)
                if (text.trim().length > 0) parseContent(text)
                else {
                  setPreview(null)
                  setError('')
                }
              }}
              multiline
              numberOfLines={4}
              placeholder="title,start_time,end_time,exercise_title,weight_kgs,reps..."
              placeholderTextColor={colors.textMuted}
              style={styles.textarea}
            />
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {preview ? (
            <View style={styles.previewCard}>
              <Text style={styles.previewTitle}>Ready to import</Text>
              <Text style={styles.previewStats}>
                {preview.sessions.length} {preview.sessions.length === 1 ? 'workout' : 'workouts'} ·{' '}
                {preview.totalExercises} exercises · {preview.totalSets} sets
              </Text>
              <Text style={styles.previewNote}>
                Duplicates are skipped automatically and synced to Supabase if connected.
              </Text>
            </View>
          ) : null}

          <Pressable
            onPress={handleConfirmImport}
            disabled={!preview}
            style={[styles.importBtn, !preview && styles.importBtnDisabled]}
            accessibilityRole="button"
          >
            <Text style={styles.importBtnText}>
              {preview ? `Import ${preview.sessions.length} Workouts` : 'Select a CSV to Import'}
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
    maxWidth: 460,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 14,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  title: { color: colors.text, fontSize: 18, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: colors.text, fontSize: 22, lineHeight: 24 },
  uploadBox: {
    borderRadius: radii.lg,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderStyle: 'dashed',
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  chooseFileBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  chooseFileText: { color: colors.primary, fontSize: 13, fontWeight: '800' },
  hintText: { color: colors.textMuted, fontSize: 11, textAlign: 'center' },
  pasteWrap: { gap: 6 },
  label: { color: colors.textSecondary, fontSize: 11, fontWeight: '700' },
  textarea: {
    minHeight: 82,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 12,
    padding: 10,
    textAlignVertical: 'top',
  },
  errorText: { color: colors.danger, fontSize: 12, fontWeight: '600' },
  previewCard: {
    borderRadius: radii.md,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.successBorder,
    padding: 12,
    gap: 3,
  },
  previewTitle: { color: colors.success, fontSize: 13, fontWeight: '800' },
  previewStats: { color: colors.text, fontSize: 13, fontWeight: '700' },
  previewNote: { color: colors.textSecondary, fontSize: 11 },
  importBtn: {
    paddingVertical: 13,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  importBtnDisabled: { opacity: 0.4 },
  importBtnText: { color: colors.primaryText, fontSize: 14, fontWeight: '900' },
})
