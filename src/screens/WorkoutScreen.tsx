import { useState } from 'react'
import { Alert, Pressable, Text, TextInput, View } from 'react-native'
import { formatElapsedTime } from '../lib/workout'
import { appStyles } from '../styles/appStyles'
import { ActiveWorkout, ActiveWorkoutExercise } from '../types'
import { WorkoutExerciseBlock } from '../components/WorkoutExerciseBlock'
import { ExerciseActionsModal } from '../components/ExerciseActionsModal'

type WorkoutScreenProps = {
  activeWorkout: ActiveWorkout
  elapsedSeconds: number
  onBack: () => void
  onFinishWorkout: () => void
  onDiscardWorkout: () => void
  onOpenAddExercise: () => void
  onUpdateWorkoutNotes: (value: string) => void
  onAddSet: (exerciseId: string) => void
  onUpdateSet: (
    exerciseId: string,
    setId: string,
    field: 'actualWeight' | 'actualReps',
    value: string,
  ) => void
  onToggleSet: (exerciseId: string, setId: string) => void
  onDeleteSet: (exerciseId: string, setId: string) => void
  onReplaceExercise: (exerciseId: string) => void
  onDeleteExercise: (exerciseId: string) => void
  onShowExerciseDetails: (exerciseId: string, name: string, primaryMuscle: string, category: string) => void
}

export function WorkoutScreen({
  activeWorkout,
  elapsedSeconds,
  onBack,
  onFinishWorkout,
  onDiscardWorkout,
  onOpenAddExercise,
  onUpdateWorkoutNotes,
  onAddSet,
  onUpdateSet,
  onToggleSet,
  onDeleteSet,
  onReplaceExercise,
  onDeleteExercise,
  onShowExerciseDetails,
}: WorkoutScreenProps) {
  const [selectedExercise, setSelectedExercise] = useState<ActiveWorkoutExercise | null>(null)

  return (
    <View style={appStyles.workoutScreen}>
      <View style={appStyles.workoutTopBar}>
        <Pressable onPress={onBack} style={appStyles.backButton}>
          <Text style={appStyles.backButtonText}>‹</Text>
        </Pressable>
        <View style={appStyles.timerBlock}>
          <Text style={appStyles.timerLabel}>RUNNING</Text>
          <Text style={appStyles.timerValue}>{formatElapsedTime(elapsedSeconds)}</Text>
        </View>
        <Pressable onPress={onFinishWorkout} style={appStyles.finishButton}>
          <Text style={appStyles.finishButtonText}>Finish</Text>
        </Pressable>
      </View>

      <View style={appStyles.workoutTitleBlock}>
        <Text style={appStyles.workoutTitle}>{activeWorkout.routineName}</Text>
        <Text style={appStyles.sectionSubtitle}>{activeWorkout.exercises.length} exercises</Text>
      </View>

      <TextInput
        value={activeWorkout.notes}
        onChangeText={onUpdateWorkoutNotes}
        placeholder="Workout note (optional)"
        placeholderTextColor="#64748B"
        style={[appStyles.input, appStyles.notesInput]}
        multiline
      />

      {activeWorkout.exercises.map((exercise) => (
        <WorkoutExerciseBlock
          key={exercise.id}
          exercise={exercise}
          onOpenMenu={() => setSelectedExercise(exercise)}
          onAddSet={() => onAddSet(exercise.id)}
          onUpdateSet={(setId, field, value) => onUpdateSet(exercise.id, setId, field, value)}
          onToggleSet={(setId) => onToggleSet(exercise.id, setId)}
          onDeleteSet={(setId) => onDeleteSet(exercise.id, setId)}
          onShowExerciseDetails={() => onShowExerciseDetails(exercise.exerciseId, exercise.name, exercise.primaryMuscle, exercise.category)}
        />
      ))}

      <Pressable onPress={onOpenAddExercise} style={appStyles.addExerciseButton}>
        <Text style={appStyles.addSetButtonText}>+ Add exercise</Text>
      </Pressable>
      <Pressable
        onPress={() => Alert.alert('Discard workout?', 'This active workout and its unlogged sets will be removed.', [
          { text: 'Keep workout', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: onDiscardWorkout },
        ])}
        style={appStyles.discardWorkoutButton}
      >
        <Text style={appStyles.discardWorkoutText}>Discard workout</Text>
      </Pressable>

      <ExerciseActionsModal
        visible={selectedExercise !== null}
        exerciseName={selectedExercise?.name ?? ''}
        onClose={() => setSelectedExercise(null)}
        onReplace={() => {
          if (selectedExercise) onReplaceExercise(selectedExercise.id)
          setSelectedExercise(null)
        }}
        onRemove={() => {
          if (selectedExercise) onDeleteExercise(selectedExercise.id)
          setSelectedExercise(null)
        }}
      />
    </View>
  )
}
