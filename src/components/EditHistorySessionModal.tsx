import { useEffect, useState } from 'react'
import { Modal, Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native'
import { ExerciseLibraryScreen } from './ExerciseLibraryScreen'
import { CompletedSession, CompletedWorkoutExercise, CompletedWorkoutSet, ExerciseLibraryItem } from '../types'
import { createId } from '../lib/workout'
import { appStyles } from '../styles/appStyles'
import { SetEntryRow } from './SetEntryRow'

type EditHistorySessionModalProps = {
  visible: boolean
  session: CompletedSession | null
  exerciseLibrary: ExerciseLibraryItem[]
  hasMoreExercises?: boolean
  isLoadingExercises?: boolean
  isExerciseCatalogReady?: boolean
  exerciseCatalogError?: string
  onLoadMoreExercises?: () => void
  onClose: () => void
  onShowExerciseDetails: (exerciseId: string, name: string, primaryMuscle: string, category: string) => void
  onSave: (session: CompletedSession) => void
}

const copySession = (session: CompletedSession): CompletedSession => ({
  ...session,
  exercises: session.exercises.map((exercise) => ({
    ...exercise,
    sets: exercise.sets.map((set) => ({ ...set })),
  })),
})

export function EditHistorySessionModal({
  visible,
  session,
  exerciseLibrary,
  hasMoreExercises = false,
  isLoadingExercises = false,
  isExerciseCatalogReady = true,
  exerciseCatalogError = '',
  onLoadMoreExercises,
  onClose,
  onShowExerciseDetails,
  onSave,
}: EditHistorySessionModalProps) {
  const [draft, setDraft] = useState<CompletedSession | null>(null)
  const [isAddingExercise, setIsAddingExercise] = useState(false)

  useEffect(() => {
    if (!visible || !session) return
    setDraft(copySession(session))
    setIsAddingExercise(false)
  }, [visible, session?.id])

  const updateDraft = (updater: (current: CompletedSession) => CompletedSession) => {
    setDraft((current) => current ? updater(current) : current)
  }

  const updateSet = (exerciseId: string, setId: string, changes: Partial<CompletedWorkoutSet>) => {
    updateDraft((current) => ({
      ...current,
      exercises: current.exercises.map((exercise) => exercise.id !== exerciseId ? exercise : {
        ...exercise,
        sets: exercise.sets.map((set) => set.id === setId ? { ...set, ...changes } : set),
      }),
    }))
  }

  const removeExercise = (exerciseId: string) => {
    updateDraft((current) => ({ ...current, exercises: current.exercises.filter((exercise) => exercise.id !== exerciseId) }))
  }

  const removeSet = (exerciseId: string, setId: string) => {
    updateDraft((current) => ({
      ...current,
      exercises: current.exercises.map((exercise) => exercise.id !== exerciseId
        ? exercise
        : { ...exercise, sets: exercise.sets.filter((set) => set.id !== setId) }),
    }))
  }

  const addSet = (exerciseId: string) => {
    updateDraft((current) => ({
      ...current,
      exercises: current.exercises.map((exercise) => {
        if (exercise.id !== exerciseId) return exercise
        const previous = exercise.sets[exercise.sets.length - 1]
        const nextSet: CompletedWorkoutSet = {
          id: createId('completed-set'),
          previousLabel: previous?.previousLabel ?? '--',
          targetWeight: previous?.targetWeight ?? 0,
          targetReps: previous?.targetReps ?? 8,
          actualWeight: 0,
          actualReps: 0,
          completed: false,
        }
        return { ...exercise, sets: [...exercise.sets, nextSet] }
      }),
    }))
  }

  const addExercise = (item: ExerciseLibraryItem) => {
    const exercise: CompletedWorkoutExercise = {
      id: createId('completed-exercise'),
      exerciseId: item.id,
      name: item.name,
      primaryMuscle: item.primaryMuscle,
      category: item.category,
      source: 'library',
      sets: [{
        id: createId('completed-set'),
        previousLabel: '--',
        targetWeight: 0,
        targetReps: 8,
        actualWeight: 0,
        actualReps: 0,
        completed: false,
      }],
    }
    updateDraft((current) => ({ ...current, exercises: [...current.exercises, exercise] }))
    setIsAddingExercise(false)
  }

  const save = () => {
    if (!draft) return
    const saved = {
      ...draft,
      exercises: draft.exercises.map((exercise) => ({
        ...exercise,
        sets: exercise.sets.filter((set) => set.completed && set.actualReps > 0 && set.actualWeight >= 0),
      })).filter((exercise) => exercise.sets.length > 0),
    }
    onSave(saved)
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={appStyles.routineBuilderScreen}>
        {isAddingExercise ? (
          <ExerciseLibraryScreen
            title="Add exercise"
            exercises={exerciseLibrary}
            configureExercise={false}
            hasMore={hasMoreExercises}
            isLoading={isLoadingExercises}
            isCatalogReady={isExerciseCatalogReady}
            catalogError={exerciseCatalogError}
            onLoadMore={onLoadMoreExercises}
            onBack={() => setIsAddingExercise(false)}
            onSelect={addExercise}
          />
        ) : draft ? (
          <View style={appStyles.routineBuilderContent}>
            <View style={appStyles.historyEditorTopBar}>
              <Pressable onPress={onClose} style={appStyles.detailBackButton}>
                <Text style={appStyles.detailBackText}>‹  History</Text>
              </Pressable>
              <Pressable onPress={save} style={appStyles.historyEditorSaveButton}>
                <Text style={appStyles.primaryButtonText}>Save</Text>
              </Pressable>
            </View>
            <ScrollView style={appStyles.routineBuilderList} keyboardShouldPersistTaps="handled">
              <View style={appStyles.historyEditorFields}>
                <TextInput
                  value={draft.routineName}
                  onChangeText={(routineName) => updateDraft((current) => ({ ...current, routineName }))}
                  placeholder="Workout name"
                  placeholderTextColor="#98A39C"
                  style={appStyles.input}
                />
                <TextInput
                  value={draft.notes}
                  onChangeText={(notes) => updateDraft((current) => ({ ...current, notes }))}
                  placeholder="Workout note (optional)"
                  placeholderTextColor="#98A39C"
                  style={[appStyles.input, appStyles.notesInput]}
                  multiline
                />
              </View>
              {draft.exercises.map((exercise) => (
                <View key={exercise.id} style={appStyles.historyEditExercise}>
                  <View style={appStyles.historyEditExerciseHeader}>
                    <View style={appStyles.routineHeaderTextGroup}>
                      <Pressable onPress={() => onShowExerciseDetails(exercise.exerciseId, exercise.name, exercise.primaryMuscle, exercise.category)}>
                        <Text style={appStyles.exerciseTitle}>{exercise.name}</Text>
                      </Pressable>
                      <Text style={appStyles.exerciseMeta}>{exercise.primaryMuscle} · {exercise.sets.length} sets</Text>
                    </View>
                    <Pressable onPress={() => removeExercise(exercise.id)} style={appStyles.historyEditDeleteButton}>
                      <Text style={appStyles.historyDeleteText}>Delete</Text>
                    </Pressable>
                  </View>
                  <View style={appStyles.historyEditSetHeader}>
                    <Text style={appStyles.historyEditSetPrevious}>Previous</Text>
                    <Text style={appStyles.historyEditSetWeightHeader}>Kg</Text>
                    <Text style={appStyles.historyEditSetRepsHeader}>Reps</Text>
                  </View>
                  {exercise.sets.map((set, index) => (
                      <SetEntryRow
                        key={set.id}
                        onDelete={() => removeSet(exercise.id, set.id)}
                        variant="history"
                        index={index}
                        previous={set.previousLabel}
                        weight={set.actualWeight > 0 ? String(set.actualWeight) : ''}
                        weightPlaceholder={String(set.targetWeight || 0)}
                        reps={set.actualReps > 0 ? String(set.actualReps) : ''}
                        repTarget={String(set.targetReps)}
                        onWeightChange={(value) => updateSet(exercise.id, set.id, { actualWeight: Number(value) || 0 })}
                        onRepsChange={(value) => updateSet(exercise.id, set.id, { actualReps: Number(value) || 0 })}
                      />
                  ))}
                  <Pressable onPress={() => addSet(exercise.id)} style={appStyles.routineAddSetButton}>
                    <Text style={appStyles.routineAddSetButtonText}>+ Add set</Text>
                  </Pressable>
                </View>
              ))}
              <Pressable onPress={() => setIsAddingExercise(true)} style={appStyles.secondaryButton}>
                <Text style={appStyles.secondaryButtonText}>+ Add exercise</Text>
              </Pressable>
            </ScrollView>
          </View>
        ) : null}
      </SafeAreaView>
    </Modal>
  )
}
