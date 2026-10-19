import { Pressable, Text, View } from 'react-native'
import { ActiveWorkoutExercise } from '../types'
import { appStyles } from '../styles/appStyles'
import { WorkoutSetRow } from './WorkoutSetRow'

type WorkoutExerciseBlockProps = {
  exercise: ActiveWorkoutExercise
  onOpenMenu: () => void
  onAddSet: () => void
  onUpdateSet: (setId: string, field: 'actualWeight' | 'actualReps', value: string) => void
  onToggleSet: (setId: string) => void
  onDeleteSet: (setId: string) => void
  onShowExerciseDetails: () => void
}

export function WorkoutExerciseBlock({
  exercise,
  onOpenMenu,
  onAddSet,
  onUpdateSet,
  onToggleSet,
  onDeleteSet,
  onShowExerciseDetails,
}: WorkoutExerciseBlockProps) {
  return (
    <View style={appStyles.workoutExerciseBlock}>
      <View style={appStyles.workoutExerciseHeading}>
        <View style={appStyles.routineHeaderTextGroup}>
          <Pressable onPress={onShowExerciseDetails} accessibilityRole="button" accessibilityLabel={`Details for ${exercise.name}`}>
            <Text style={appStyles.workoutExerciseName}>{exercise.name}</Text>
          </Pressable>
          <Text style={appStyles.exerciseMeta}>{exercise.primaryMuscle}</Text>
        </View>
        <Pressable onPress={onOpenMenu} style={appStyles.moreButton} accessibilityLabel={`Options for ${exercise.name}`}>
          <Text style={appStyles.moreButtonText}>···</Text>
        </Pressable>
      </View>

      <View style={appStyles.workoutTableHeader}>
        <Text style={[appStyles.workoutTableLabel, appStyles.workoutSetHeaderPrevious]}>Previous</Text>
        <Text style={[appStyles.workoutTableLabel, appStyles.workoutSetHeaderWeight]}>Kg</Text>
        <Text style={[appStyles.workoutTableLabel, appStyles.workoutSetHeaderRep]}>Rep</Text>
        <Text style={[appStyles.workoutTableLabel, appStyles.workoutSetHeaderActions]}>Done</Text>
      </View>

      {exercise.sets.map((set, index) => (
          <WorkoutSetRow
            key={set.id}
            set={set}
            index={index}
            repMode={exercise.targetRepMode ?? ((set.targetRepRange ?? exercise.targetRepRange ?? '').includes('-') ? 'range' : 'reps')}
            onChange={(field, value) => onUpdateSet(set.id, field, value)}
            onToggleComplete={() => onToggleSet(set.id)}
            onDeleteSet={() => onDeleteSet(set.id)}
          />
      ))}

      <Pressable onPress={onAddSet} style={appStyles.addSetButton}>
        <Text style={appStyles.addSetButtonText}>+ Add set</Text>
      </Pressable>

    </View>
  )
}
