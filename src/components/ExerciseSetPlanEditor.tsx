import { useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { createId, getRepRange, getRepRangeMaximum } from '../lib/workout'
import { appStyles } from '../styles/appStyles'
import { RoutineSetTemplate } from '../types'
import { SetEntryRow } from './SetEntryRow'

type ExerciseSetPlanEditorProps = {
  sets: RoutineSetTemplate[]
  repMode: 'reps' | 'range'
  onChange: (sets: RoutineSetTemplate[], repMode: 'reps' | 'range') => void
}

const getBounds = (set: RoutineSetTemplate) => {
  const value = set.targetRepRange ?? getRepRange(set.targetReps)
  const [minimum, maximum] = value.split('-')
  return value.includes('-')
    ? { minimum: minimum || '8', maximum: maximum || String(set.targetReps) }
    : { minimum: String(set.targetReps), maximum: String(set.targetReps) }
}

export function ExerciseSetPlanEditor({ sets, repMode, onChange }: ExerciseSetPlanEditorProps) {
  const [isModePickerVisible, setIsModePickerVisible] = useState(false)

  const updateWeight = (setId: string, value: string) => {
    onChange(sets.map((set) => set.id === setId ? { ...set, targetWeight: Number(value) || 0 } : set), repMode)
  }

  const updateReps = (setId: string, value: string) => {
    const reps = Number(value) || 0
    onChange(sets.map((set) => set.id === setId
      ? { ...set, targetReps: reps, targetRepRange: String(reps) }
      : set), repMode)
  }

  const updateRange = (setId: string, field: 'minimum' | 'maximum', value: string) => {
    const set = sets.find((item) => item.id === setId)
    if (!set) return
    const bounds = getBounds(set)
    const nextBounds = { ...bounds, [field]: value.replace(/[^0-9]/g, '') }
    const range = `${nextBounds.minimum}-${nextBounds.maximum}`
    onChange(sets.map((item) => item.id === setId
      ? { ...item, targetRepRange: range, targetReps: getRepRangeMaximum(range) }
      : item), repMode)
  }

  const changeMode = (nextMode: 'reps' | 'range') => {
    const nextSets = sets.map((set) => {
      const bounds = getBounds(set)
      if (nextMode === 'reps') {
        return { ...set, targetReps: Number(bounds.maximum) || set.targetReps, targetRepRange: String(Number(bounds.maximum) || set.targetReps) }
      }
      const minimum = Number(bounds.minimum) || set.targetReps || 8
      const maximum = Number(bounds.maximum) > minimum ? Number(bounds.maximum) : minimum + 2
      return { ...set, targetReps: maximum, targetRepRange: `${minimum}-${maximum}` }
    })
    onChange(nextSets, nextMode)
    setIsModePickerVisible(false)
  }

  const addSet = () => {
    const previous = sets[sets.length - 1]
    const targetReps = previous?.targetReps ?? (repMode === 'reps' ? 10 : 10)
    onChange([...sets, {
      id: createId('routine-set'),
      targetWeight: previous?.targetWeight ?? 0,
      targetReps,
      targetRepRange: repMode === 'reps' ? String(targetReps) : previous?.targetRepRange ?? '8-10',
    }], repMode)
  }

  const removeSet = (setId: string) => {
    onChange(sets.filter((set) => set.id !== setId), repMode)
  }

  return (
    <View style={appStyles.routineSetEditor}>
      <View style={appStyles.routineSetHeader}>
        <Text style={[appStyles.templateHeaderText, appStyles.routineSetHeaderIndex]}>Set</Text>
        <Text style={[appStyles.templateHeaderText, appStyles.routineSetHeaderWeight]}>Kg</Text>
        <Pressable onPress={() => setIsModePickerVisible(true)} style={[appStyles.routineSetModeButton, appStyles.routineSetHeaderRange]}>
          <Text style={appStyles.routineSetModeText}>{repMode === 'reps' ? 'Reps' : 'Rep range'} ▾</Text>
        </Pressable>
      </View>
      {sets.map((set, index) => {
        const bounds = getBounds(set)
        return (
          <SetEntryRow
              key={set.id}
              variant="planned"
              index={index}
              weight={String(set.targetWeight)}
              reps={String(set.targetReps)}
              repMode={repMode}
              minimumReps={bounds.minimum}
              maximumReps={bounds.maximum}
              onDelete={() => removeSet(set.id)}
              onWeightChange={(value) => updateWeight(set.id, value.replace(/[^0-9.]/g, ''))}
              onRepsChange={(value) => updateReps(set.id, value)}
              onRangeChange={(field, value) => updateRange(set.id, field, value)}
          />
        )
      })}
      <Pressable onPress={addSet} style={appStyles.routineAddSetButton}>
        <Text style={appStyles.routineAddSetButtonText}>+ Add set</Text>
      </Pressable>
      <Modal visible={isModePickerVisible} transparent animationType="fade" onRequestClose={() => setIsModePickerVisible(false)}>
        <View style={appStyles.sheetBackdrop}>
          <Pressable style={appStyles.sheetDismissArea} onPress={() => setIsModePickerVisible(false)} />
          <View style={appStyles.exerciseActionsCard}>
            <Text style={appStyles.sectionTitle}>Rep format</Text>
            <Pressable onPress={() => changeMode('reps')} style={appStyles.sheetAction}>
              <Text style={appStyles.sheetActionText}>Reps</Text>
            </Pressable>
            <Pressable onPress={() => changeMode('range')} style={appStyles.sheetAction}>
              <Text style={appStyles.sheetActionText}>Rep range</Text>
            </Pressable>
            <Pressable onPress={() => setIsModePickerVisible(false)} style={appStyles.secondaryButton}>
              <Text style={appStyles.secondaryButtonText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  )
}
