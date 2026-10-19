import { useEffect, useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { ActiveWorkoutExercise, ExercisePlan } from '../types'
import { appStyles } from '../styles/appStyles'
import { ExercisePlanFields } from './ExercisePlanFields'

type ExercisePlanModalProps = {
  exercise: ActiveWorkoutExercise | null
  onClose: () => void
  onSave: (exerciseId: string, plan: ExercisePlan) => void
}

export function ExercisePlanModal({ exercise, onClose, onSave }: ExercisePlanModalProps) {
  const [plan, setPlan] = useState<ExercisePlan>({ setCount: '1', repRange: '8-10', weight: '0' })

  useEffect(() => {
    if (!exercise) return
    setPlan({
      setCount: String(exercise.sets.length),
      repRange: exercise.targetRepRange ?? '8-10',
      weight: String(exercise.sets[0]?.targetWeight ?? 0),
    })
  }, [exercise])

  return (
    <Modal visible={exercise !== null} transparent animationType="fade" onRequestClose={onClose}>
      <View style={appStyles.sheetBackdrop}>
        <Pressable style={appStyles.sheetDismissArea} onPress={onClose} accessibilityLabel="Close exercise plan" />
        <View style={appStyles.exercisePlanCard}>
          <Text style={appStyles.sectionTitle}>{exercise?.name}</Text>
          <Text style={appStyles.sectionSubtitle}>Adjust this workout's target.</Text>
          <ExercisePlanFields plan={plan} onChange={setPlan} />
          <Pressable
            onPress={() => exercise && onSave(exercise.id, plan)}
            style={appStyles.primaryButton}
          >
            <Text style={appStyles.primaryButtonText}>Save changes</Text>
          </Pressable>
          <Pressable onPress={onClose} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}
