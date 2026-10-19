import { useEffect, useRef, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { AppActionModal } from '../components/AppActionModal'
import { ExerciseMenuModal } from '../components/ExerciseMenuModal'
import { ExerciseSetPlanEditor } from '../components/ExerciseSetPlanEditor'
import { UnsavedRoutineChangesModal } from '../components/UnsavedRoutineChangesModal'
import { getRepRange } from '../lib/workout'
import { Routine, RoutineSetTemplate } from '../types'
import { appStyles } from '../styles/appStyles'

type RoutinesScreenProps = {
  routines: Routine[]
  workoutTabPressKey: number
  onSelectRoutine: (routineId: string) => void
  onStartRoutine: (routine: Routine) => void
  onStartFreeWorkout: (name: string) => void
  onOpenCreateRoutine: () => void
  onOpenAddExercise: (routineId: string) => void
  onRenameRoutine: (routineId: string, name: string) => void
  onDeleteRoutine: (routineId: string) => void
  onEditRoutine: (routineId: string) => void
  onReplaceExercise: (routineId: string, routineExerciseId: string) => void
  onDeleteExercise: (routineId: string, routineExerciseId: string) => void
  onSaveRoutineSets: (
    routineId: string,
    exerciseId: string,
    sets: RoutineSetTemplate[],
    repMode: 'reps' | 'range',
  ) => void
  onShowExerciseDetails: (exerciseId: string, name: string, primaryMuscle: string, category: string) => void
}

export function RoutinesScreen({
  routines,
  workoutTabPressKey,
  onSelectRoutine,
  onStartRoutine,
  onStartFreeWorkout,
  onOpenCreateRoutine,
  onOpenAddExercise,
  onRenameRoutine,
  onDeleteRoutine,
  onEditRoutine,
  onReplaceExercise,
  onDeleteExercise,
  onSaveRoutineSets,
  onShowExerciseDetails,
}: RoutinesScreenProps) {
  const [openRoutineId, setOpenRoutineId] = useState('')
  const [expandedExerciseId, setExpandedExerciseId] = useState('')
  const [menuRoutine, setMenuRoutine] = useState<Routine | null>(null)
  const [routineNameDraft, setRoutineNameDraft] = useState('')
  const [menuExercise, setMenuExercise] = useState<{ routineId: string; exerciseId: string; name: string } | null>(null)
  const [drafts, setDrafts] = useState<Record<string, RoutineSetTemplate[]>>({})
  const [repModes, setRepModes] = useState<Record<string, 'reps' | 'range'>>({})
  const [dirtyExerciseIds, setDirtyExerciseIds] = useState<string[]>([])
  const [showUnsavedModal, setShowUnsavedModal] = useState(false)
  const [showFreeWorkoutModal, setShowFreeWorkoutModal] = useState(false)
  const [freeWorkoutName, setFreeWorkoutName] = useState('')
  const lastTabPressKey = useRef(workoutTabPressKey)
  const observedRoutineRef = useRef<{ id: string; exerciseCount: number } | null>(null)
  const selectedRoutine = routines.find((routine) => routine.id === openRoutineId) ?? null

  const openFreeWorkoutModal = () => {
    const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())
    setFreeWorkoutName(`${day} workout`)
    setShowFreeWorkoutModal(true)
  }

  const showRoutineMenu = (routine: Routine) => {
    setMenuRoutine(routine)
    setRoutineNameDraft(routine.name)
  }

  const showExerciseMenu = (routineId: string, exerciseId: string, exerciseName: string) => {
    setMenuExercise({ routineId, exerciseId, name: exerciseName })
  }

  const closeRoutineDetail = () => {
    setOpenRoutineId('')
    setExpandedExerciseId('')
    onSelectRoutine('')
  }

  const requestCloseRoutine = () => {
    if (dirtyExerciseIds.length > 0) {
      setShowUnsavedModal(true)
      return
    }
    closeRoutineDetail()
  }

  useEffect(() => {
    if (lastTabPressKey.current === workoutTabPressKey) return
    lastTabPressKey.current = workoutTabPressKey
    requestCloseRoutine()
  }, [workoutTabPressKey])

  useEffect(() => {
    if (!selectedRoutine) {
      observedRoutineRef.current = null
      return
    }
    const previous = observedRoutineRef.current
    if (previous?.id === selectedRoutine.id && selectedRoutine.exercises.length > previous.exerciseCount) {
      setExpandedExerciseId(selectedRoutine.exercises[selectedRoutine.exercises.length - 1]?.id ?? '')
    }
    observedRoutineRef.current = { id: selectedRoutine.id, exerciseCount: selectedRoutine.exercises.length }
  }, [selectedRoutine?.id, selectedRoutine?.exercises.length])

  const getDrafts = (exerciseId: string, setTemplates: RoutineSetTemplate[]) => drafts[exerciseId] ?? setTemplates

  const getRepMode = (exerciseId: string) => {
    const exercise = selectedRoutine?.exercises.find((entry) => entry.id === exerciseId)
    const persistedRange = exercise?.targetSets[0]?.targetRepRange ?? exercise?.targetRepRange ?? ''
    return repModes[exerciseId] ?? exercise?.targetRepMode ?? (persistedRange.includes('-') ? 'range' : 'reps')
  }

  const updateDraft = (exerciseId: string, sets: RoutineSetTemplate[], mode: 'reps' | 'range') => {
    setDrafts((current) => ({ ...current, [exerciseId]: sets }))
    setRepModes((current) => ({ ...current, [exerciseId]: mode }))
    setDirtyExerciseIds((current) => current.includes(exerciseId) ? current : [...current, exerciseId])
  }

  const saveDrafts = () => {
    if (!selectedRoutine) return
    dirtyExerciseIds.forEach((exerciseId) => {
      const exercise = selectedRoutine.exercises.find((item) => item.id === exerciseId)
      const exerciseDrafts = drafts[exerciseId]
      if (!exercise || !exerciseDrafts) return
      const repMode = getRepMode(exerciseId)
      onSaveRoutineSets(selectedRoutine.id, exerciseId, exerciseDrafts, repMode)
    })
    setDirtyExerciseIds([])
    setDrafts({})
    setRepModes({})
  }

  const saveAndClose = () => {
    saveDrafts()
    setShowUnsavedModal(false)
    closeRoutineDetail()
  }

  const discardAndClose = () => {
    setDirtyExerciseIds([])
    setDrafts({})
    setRepModes({})
    setShowUnsavedModal(false)
    closeRoutineDetail()
  }

  return (
    <View style={appStyles.sectionStack}>
      {selectedRoutine ? (
        <View style={appStyles.sectionStack}>
          <View style={appStyles.routineHeaderRow}>
            <Pressable onPress={requestCloseRoutine} style={appStyles.detailBackButton}>
              <Text style={appStyles.detailBackText}>‹  All workouts</Text>
            </Pressable>
            <Pressable onPress={() => showRoutineMenu(selectedRoutine)} style={appStyles.moreButton}>
              <Text style={appStyles.moreButtonText}>···</Text>
            </Pressable>
          </View>
          <View style={appStyles.card}>
            <Pressable onPress={requestCloseRoutine} accessibilityLabel="Return to all workouts">
              <Text style={appStyles.sectionTitle}>{selectedRoutine.name}</Text>
            </Pressable>
            <Text style={appStyles.sectionSubtitle}>{selectedRoutine.exercises.length} exercises · Ready when you are</Text>
            <Pressable onPress={() => onStartRoutine(selectedRoutine)} style={appStyles.primaryButton}>
              <Text style={appStyles.primaryButtonText}>Start workout</Text>
            </Pressable>
          </View>

          {selectedRoutine.exercises.length ? (
            <View style={appStyles.exerciseList}>
              {selectedRoutine.exercises.map((exercise) => (
                <View key={exercise.id} style={appStyles.routineExerciseItem}>
                  <View style={appStyles.routineExerciseRow}>
                    <Pressable
                      onPress={() => onShowExerciseDetails(exercise.exerciseId, exercise.name, exercise.primaryMuscle, exercise.category)}
                      style={appStyles.routineExerciseCopy}
                      accessibilityRole="button"
                      accessibilityLabel={`Details for ${exercise.name}`}
                    >
                      <Text style={appStyles.exerciseTitle}>{exercise.name}</Text>
                      <Text style={appStyles.exerciseMeta}>{exercise.primaryMuscle} · {drafts[exercise.id]?.length ?? exercise.targetSets.length} sets</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        if (expandedExerciseId !== exercise.id && !drafts[exercise.id]) {
                          setDrafts((current) => ({ ...current, [exercise.id]: getDrafts(exercise.id, exercise.targetSets) }))
                        }
                        setExpandedExerciseId(expandedExerciseId === exercise.id ? '' : exercise.id)
                      }}
                      style={appStyles.moreButton}
                      accessibilityLabel={`${expandedExerciseId === exercise.id ? 'Hide' : 'Edit'} sets for ${exercise.name}`}
                      accessibilityState={{ expanded: expandedExerciseId === exercise.id }}
                    >
                      <Text style={appStyles.routineChevron}>{expandedExerciseId === exercise.id ? '⌄' : '›'}</Text>
                    </Pressable>
                    <Pressable onPress={() => showExerciseMenu(selectedRoutine.id, exercise.id, exercise.name)} style={appStyles.moreButton}>
                      <Text style={appStyles.moreButtonText}>···</Text>
                    </Pressable>
                  </View>
                  {expandedExerciseId === exercise.id ? (
                    <ExerciseSetPlanEditor
                      sets={getDrafts(exercise.id, exercise.targetSets)}
                      repMode={getRepMode(exercise.id)}
                      onChange={(sets, mode) => updateDraft(exercise.id, sets, mode)}
                    />
                  ) : null}
                </View>
              ))}
            </View>
          ) : (
            <Text style={[appStyles.emptyStateText, { marginTop: 16 }]}>Add exercises to this routine from the library.</Text>
          )}
          {dirtyExerciseIds.length > 0 ? (
            <Pressable onPress={saveDrafts} style={appStyles.primaryButton}>
              <Text style={appStyles.primaryButtonText}>Save changes</Text>
            </Pressable>
          ) : null}
          <Pressable onPress={() => onOpenAddExercise(selectedRoutine.id)} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>+ Add exercise</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={appStyles.sectionHeadingRow}>
            <View>
              <Text style={appStyles.sectionTitle}>Your workouts</Text>
              <Text style={appStyles.sectionSubtitle}>Pick a routine or start from scratch.</Text>
            </View>
          </View>
          {routines.length === 0 ? (
            <View style={appStyles.card}>
              <Text style={appStyles.emptyStateText}>No routines yet. Create one to get started.</Text>
            </View>
          ) : (
            <View style={appStyles.routineList}>
              {routines.map((routine) => (
                <View key={routine.id} style={appStyles.routineListCard}>
                  <View style={appStyles.routineListCardHeader}>
                    <Pressable onPress={() => {
                      if (openRoutineId === routine.id) requestCloseRoutine()
                      else {
                        setOpenRoutineId(routine.id)
                        onSelectRoutine(routine.id)
                      }
                    }} style={appStyles.routineListMain}>
                      <View style={[appStyles.colorDot, { backgroundColor: routine.color }]} />
                      <View style={appStyles.routineHeaderTextGroup}>
                        <Text style={appStyles.routineChipText}>{routine.name}</Text>
                        <Text style={appStyles.exerciseMeta}>{routine.exercises.length} exercises</Text>
                      </View>
                    </Pressable>
                    <Pressable onPress={() => showRoutineMenu(routine)} style={appStyles.moreButton} accessibilityLabel={`Edit ${routine.name}`}>
                      <Text style={appStyles.moreButtonText}>···</Text>
                    </Pressable>
                  </View>
                  <Pressable onPress={() => onStartRoutine(routine)} style={appStyles.routineStartButton}>
                    <Text style={appStyles.routineStartButtonText}>Start workout</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
          <View style={appStyles.homeActions}>
            <Pressable onPress={onOpenCreateRoutine} style={[appStyles.secondaryButton, appStyles.homeActionButton]}>
              <Text style={appStyles.secondaryButtonText}>+ Add workout</Text>
            </Pressable>
            <Pressable onPress={openFreeWorkoutModal} style={[appStyles.primaryButton, appStyles.homeActionButton]}>
              <Text style={appStyles.primaryButtonText}>Start empty</Text>
            </Pressable>
          </View>
        </>
      )}

      <AppActionModal
        visible={showFreeWorkoutModal}
        title="Start empty workout"
        subtitle="Choose a name for this workout."
        value={freeWorkoutName}
        onChangeText={setFreeWorkoutName}
        onClose={() => setShowFreeWorkoutModal(false)}
        actions={[{
          label: 'Start workout',
          onPress: () => {
            const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())
            setShowFreeWorkoutModal(false)
            onStartFreeWorkout(freeWorkoutName.trim() || `${day} workout`)
          },
        }]}
      />

      <AppActionModal
        visible={menuRoutine !== null}
        title="Edit workout"
        subtitle="Update the routine name or remove this routine."
        value={routineNameDraft}
        onChangeText={setRoutineNameDraft}
        onClose={() => setMenuRoutine(null)}
        actions={menuRoutine ? [
          { label: 'Save name', onPress: () => {
            const name = routineNameDraft.trim()
            if (name) onRenameRoutine(menuRoutine.id, name)
            setMenuRoutine(null)
          } },
          { label: 'Edit workout', onPress: () => {
            onEditRoutine(menuRoutine.id)
            setMenuRoutine(null)
          } },
          { label: 'Delete workout', destructive: true, onPress: () => {
            onDeleteRoutine(menuRoutine.id)
            if (openRoutineId === menuRoutine.id) setOpenRoutineId('')
            setMenuRoutine(null)
          } },
        ] : []}
      />
      <ExerciseMenuModal
        visible={menuExercise !== null}
        exerciseName={menuExercise?.name ?? 'Exercise'}
        onClose={() => setMenuExercise(null)}
        onReplace={() => {
          if (!menuExercise) return
          onReplaceExercise(menuExercise.routineId, menuExercise.exerciseId)
          setMenuExercise(null)
        }}
        onDelete={() => {
          if (!menuExercise) return
          onDeleteExercise(menuExercise.routineId, menuExercise.exerciseId)
          if (expandedExerciseId === menuExercise.exerciseId) setExpandedExerciseId('')
          setMenuExercise(null)
        }}
      />
      <UnsavedRoutineChangesModal
        visible={showUnsavedModal}
        onSave={saveAndClose}
        onDiscard={discardAndClose}
        onCancel={() => setShowUnsavedModal(false)}
      />
    </View>
  )
}
