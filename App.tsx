import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { Alert, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native'
import { CreateRoutineModal } from './src/components/CreateRoutineModal'
import { EditHistorySessionModal } from './src/components/EditHistorySessionModal'
import { ExerciseDetailsModal } from './src/components/ExerciseDetailsModal'
import { ExerciseLibraryScreen } from './src/components/ExerciseLibraryScreen'
import { createSeedState } from './src/data/seed'
import { useExerciseCatalog } from './src/hooks/useExerciseCatalog'
import { resolveExerciseDetails } from './src/lib/exerciseCatalog'
import {
  createActiveWorkoutFromRoutine,
  createCompletedExerciseFromActive,
  createFreeWorkout,
  createId,
  createLiveWorkoutExerciseFromLibrary,
  createRoutineFromExercises,
  createRoutineExerciseFromLibrary,
  getRepRangeMaximum,
  getWorkoutDurationMinutes,
  rebuildSessionPreviousLabels,
} from './src/lib/workout'
import { loadAppState, saveAppState } from './src/lib/storage'
import { HistoryScreen } from './src/screens/HistoryScreen'
import { RoutinesScreen } from './src/screens/RoutinesScreen'
import { WorkoutScreen } from './src/screens/WorkoutScreen'
import { appStyles } from './src/styles/appStyles'
import {
  AppState,
  CompletedSession,
  ExerciseLibraryItem,
  ExercisePlan,
  PlannedExercise,
  Routine,
  RoutineSetTemplate,
  TabKey,
} from './src/types'

const HOME_TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'workout', label: 'Workout' },
  { key: 'history', label: 'History' },
]

type LibraryModalMode =
  | { type: 'routine'; routineId: string; routineExerciseId?: string }
  | { type: 'workout'; activeExerciseId?: string }
  | null

export default function App() {
  const [appState, setAppState] = useState<AppState>(createSeedState())
  const { exercises: exerciseCatalog, hasMore: hasMoreExercises, isLoading: isLoadingExercises, isCatalogReady: isExerciseCatalogReady, error: exerciseCatalogError, loadAll: loadAllExercises } = useExerciseCatalog()
  const [isHydrated, setIsHydrated] = useState(false)
  const [isActiveWorkoutScreen, setIsActiveWorkoutScreen] = useState(false)
  const [libraryModalMode, setLibraryModalMode] = useState<LibraryModalMode>(null)
  const [isCreateRoutineVisible, setIsCreateRoutineVisible] = useState(false)
  const [routineBeingEditedId, setRoutineBeingEditedId] = useState<string | null>(null)
  const [historySessionBeingEditedId, setHistorySessionBeingEditedId] = useState<string | null>(null)
  const [exerciseIdentity, setExerciseIdentity] = useState<Pick<ExerciseLibraryItem, 'id' | 'name' | 'primaryMuscle' | 'category'> | null>(null)
  const [workoutTabPressKey, setWorkoutTabPressKey] = useState(0)
  const [tick, setTick] = useState(Date.now())
  const [storageError, setStorageError] = useState('')

  const exerciseDetails = exerciseIdentity ? resolveExerciseDetails(exerciseCatalog, exerciseIdentity) : null
  const showExerciseDetails = (id: string, name: string, primaryMuscle: string, category: string) =>
    setExerciseIdentity({ id, name, primaryMuscle, category })

  useEffect(() => {
    loadAppState().then((state) => {
      setAppState(state)
      setIsActiveWorkoutScreen(Boolean(state.activeWorkout))
      setIsHydrated(true)
    })
  }, [])

  useEffect(() => {
    if (!isHydrated) return
    saveAppState(appState).then(() => {
      if (storageError) setStorageError('')
    }).catch((error: unknown) => {
      setStorageError(error instanceof Error ? error.message : 'Could not save workout data.')
    })
  }, [appState, isHydrated])

  useEffect(() => {
    if (!appState.activeWorkout || !isActiveWorkoutScreen) return
    setTick(Date.now())
    const interval = setInterval(() => setTick(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [appState.activeWorkout?.id, isActiveWorkoutScreen])

  const activeWorkout = appState.activeWorkout
  const historySessionBeingEdited = appState.sessions.find((session) => session.id === historySessionBeingEditedId) ?? null
  const activeWorkoutElapsedSeconds = activeWorkout
    ? Math.max(0, Math.floor((tick - new Date(activeWorkout.startedAt).getTime()) / 1000))
    : 0

  const selectTab = (tab: TabKey) => {
    setIsActiveWorkoutScreen(false)
    if (tab === 'workout') setWorkoutTabPressKey((key) => key + 1)
    setAppState((state) => ({ ...state, selectedTab: tab }))
  }

  const createRoutine = (name: string, exercises: PlannedExercise[], routineId?: string) => {
    setAppState((state) => {
      const routine = createRoutineFromExercises(name, exercises, state.routines.length)
      if (routineId) {
        const existing = state.routines.find((item) => item.id === routineId)
        if (existing) {
          const existingIdsByExercise = new Map<string, string[]>(existing.exercises.reduce((entries, exercise) => {
            const ids = entries.get(exercise.exerciseId) ?? []
            ids.push(exercise.id)
            entries.set(exercise.exerciseId, ids)
            return entries
          }, new Map<string, string[]>()))
          const preservedRoutine = {
            ...routine,
            id: existing.id,
            color: existing.color,
            exercises: routine.exercises.map((exercise) => {
              const matchingIds = existingIdsByExercise.get(exercise.exerciseId)
              const preservedId = matchingIds?.shift()
              return preservedId ? { ...exercise, id: preservedId } : exercise
            }),
          }
          return {
            ...state,
            routines: state.routines.map((item) => item.id === routineId
              ? preservedRoutine
              : item),
            selectedRoutineId: existing.id,
            selectedTab: 'workout',
          }
        }
      }
      return {
        ...state,
        routines: [routine, ...state.routines],
        selectedRoutineId: routine.id,
        selectedTab: 'workout',
      }
    })
    setIsCreateRoutineVisible(false)
    setRoutineBeingEditedId(null)
  }

  const startRoutine = (routine: Routine) => {
    if (activeWorkout) {
      Alert.alert('Workout in progress', 'Finish or resume the current workout before starting another.')
      setIsActiveWorkoutScreen(true)
      return
    }

    setAppState((state) => ({
      ...state,
      activeWorkout: createActiveWorkoutFromRoutine(routine, state.sessions),
      selectedTab: 'workout',
    }))
    setIsActiveWorkoutScreen(true)
    setTick(Date.now())
  }

  const startFreeWorkout = (name: string) => {
    if (activeWorkout) {
      Alert.alert('Workout in progress', 'Finish or resume the current workout before starting another.')
      setIsActiveWorkoutScreen(true)
      return
    }

    setAppState((state) => ({ ...state, activeWorkout: createFreeWorkout(name), selectedTab: 'workout' }))
    setIsActiveWorkoutScreen(true)
    setTick(Date.now())
  }

  const addRoutineExercise = (
    routineId: string,
    exercise: ExerciseLibraryItem,
    plan?: ExercisePlan,
    targetSets?: RoutineSetTemplate[],
    targetRepMode?: 'reps' | 'range',
  ) => {
    setAppState((state) => ({
      ...state,
      routines: state.routines.map((routine) =>
        routine.id === routineId
          ? { ...routine, exercises: [...routine.exercises, createRoutineExerciseFromLibrary(exercise, plan, targetSets, targetRepMode)] }
          : routine,
      ),
    }))
    setLibraryModalMode(null)
  }

  const replaceRoutineExercise = (routineId: string, routineExerciseId: string, exercise: ExerciseLibraryItem) => {
    setAppState((state) => ({
      ...state,
      routines: state.routines.map((routine) =>
        routine.id === routineId
          ? {
              ...routine,
              exercises: routine.exercises.map((entry) =>
                entry.id === routineExerciseId
                  ? { ...entry, exerciseId: exercise.id, name: exercise.name, primaryMuscle: exercise.primaryMuscle, category: exercise.category }
                  : entry,
              ),
            }
          : routine,
      ),
    }))
    setLibraryModalMode(null)
  }

  const renameRoutine = (routineId: string, name: string) => {
    setAppState((state) => ({
      ...state,
      routines: state.routines.map((routine) => routine.id === routineId ? { ...routine, name } : routine),
    }))
  }

  const deleteRoutine = (routineId: string) => {
    setAppState((state) => {
      const routines = state.routines.filter((routine) => routine.id !== routineId)
      return {
        ...state,
        routines,
        selectedRoutineId: routines[0]?.id ?? '',
      }
    })
  }

  const deleteRoutineExercise = (routineId: string, exerciseId: string) => {
    setAppState((state) => ({
      ...state,
      routines: state.routines.map((routine) => routine.id === routineId
        ? { ...routine, exercises: routine.exercises.filter((exercise) => exercise.id !== exerciseId) }
        : routine),
    }))
  }

  const saveRoutineSets = (
    routineId: string,
    exerciseId: string,
    sets: RoutineSetTemplate[],
    repMode: 'reps' | 'range',
  ) => {
    setAppState((state) => ({
      ...state,
      routines: state.routines.map((routine) => routine.id !== routineId ? routine : {
        ...routine,
        exercises: routine.exercises.map((exercise) => exercise.id !== exerciseId ? exercise : {
          ...exercise,
          targetSets: sets,
          targetRepMode: repMode,
        }),
      }),
    }))
  }

  const addExerciseToActiveWorkout = (
    exercise: ExerciseLibraryItem,
    plan?: ExercisePlan,
    targetSets?: RoutineSetTemplate[],
    targetRepMode?: 'reps' | 'range',
  ) => {
    setAppState((state) => {
      if (!state.activeWorkout) return state
      const mode = libraryModalMode
      const nextExercise = createLiveWorkoutExerciseFromLibrary(exercise, state.sessions, plan, targetSets, targetRepMode)
      return {
        ...state,
        activeWorkout: {
          ...state.activeWorkout,
          exercises: mode?.type === 'workout' && mode.activeExerciseId
            ? state.activeWorkout.exercises.map((entry) => entry.id === mode.activeExerciseId
                ? { ...nextExercise, id: entry.id, sets: entry.sets, targetRepRange: entry.targetRepRange }
                : entry)
            : [...state.activeWorkout.exercises, nextExercise],
        },
      }
    })
    setLibraryModalMode(null)
  }

  const updateActiveSet = (
    exerciseId: string,
    setId: string,
    field: 'actualWeight' | 'actualReps',
    value: string,
  ) => {
    setAppState((state) => state.activeWorkout ? {
      ...state,
      activeWorkout: {
        ...state.activeWorkout,
        exercises: state.activeWorkout.exercises.map((exercise) => exercise.id === exerciseId
          ? { ...exercise, sets: exercise.sets.map((set) => set.id === setId ? { ...set, [field]: value } : set) }
          : exercise),
      },
    } : state)
  }

  const toggleActiveSet = (exerciseId: string, setId: string) => {
    setAppState((state) => {
      if (!state.activeWorkout) return state
      return {
        ...state,
        activeWorkout: {
          ...state.activeWorkout,
          exercises: state.activeWorkout.exercises.map((exercise) => exercise.id !== exerciseId ? exercise : {
            ...exercise,
            sets: exercise.sets.map((set) => {
              if (set.id !== setId) return set
              const completing = !set.completed
              if (!completing) return { ...set, completed: false }
              const targetRange = set.targetRepRange ?? exercise.targetRepRange ?? ''
              const repMode = exercise.targetRepMode ?? (targetRange.includes('-') ? 'range' : 'reps')
              const defaultReps = repMode === 'range'
                ? getRepRangeMaximum(targetRange || '8-10')
                : set.targetReps
              return {
                ...set,
                actualReps: set.actualReps.trim() ? set.actualReps : String(defaultReps),
                completed: true,
              }
            }),
          }),
        },
      }
    })
  }

  const addActiveSet = (exerciseId: string) => {
    setAppState((state) => state.activeWorkout ? {
      ...state,
      activeWorkout: {
        ...state.activeWorkout,
        exercises: state.activeWorkout.exercises.map((exercise) => {
          if (exercise.id !== exerciseId) return exercise
          const previous = exercise.sets[exercise.sets.length - 1]
          return { ...exercise, sets: [...exercise.sets, {
            id: createId('active-set'),
            previousLabel: previous?.previousLabel ?? '--',
            targetWeight: previous?.targetWeight ?? 0,
            targetReps: previous?.targetReps ?? 10,
            targetRepRange: previous?.targetRepRange ?? exercise.targetRepRange ?? '8-10',
            actualWeight: previous?.actualWeight ?? '',
            actualReps: '',
            completed: false,
          }] }
        }),
      },
    } : state)
  }

  const updateWorkoutNotes = (notes: string) => {
    setAppState((state) => state.activeWorkout
      ? { ...state, activeWorkout: { ...state.activeWorkout, notes } }
      : state)
  }

  const deleteActiveExercise = (exerciseId: string) => {
    setAppState((state) => state.activeWorkout ? {
      ...state,
      activeWorkout: {
        ...state.activeWorkout,
        exercises: state.activeWorkout.exercises.filter((exercise) => exercise.id !== exerciseId),
      },
    } : state)
  }

  const deleteActiveSet = (exerciseId: string, setId: string) => {
    setAppState((state) => state.activeWorkout ? {
      ...state,
      activeWorkout: {
        ...state.activeWorkout,
        exercises: state.activeWorkout.exercises.map((exercise) => exercise.id === exerciseId
          ? { ...exercise, sets: exercise.sets.filter((set) => set.id !== setId) }
          : exercise),
      },
    } : state)
  }

  const discardWorkout = () => {
    setAppState((state) => ({ ...state, activeWorkout: null, selectedTab: 'workout' }))
    setIsActiveWorkoutScreen(false)
  }

  const deleteHistorySession = (sessionId: string) => {
    setAppState((state) => {
      const sessions = rebuildSessionPreviousLabels(state.sessions.filter((session) => session.id !== sessionId))
      return { ...state, sessions }
    })
  }

  const saveHistorySession = (editedSession: CompletedSession) => {
    setAppState((state) => ({
      ...state,
      sessions: rebuildSessionPreviousLabels(state.sessions.map((session) =>
        session.id === editedSession.id ? editedSession : session,
      )),
    }))
    setHistorySessionBeingEditedId(null)
  }

  const finishWorkout = () => {
    setAppState((state) => {
      const workout = state.activeWorkout
      if (!workout) return state
      const session: CompletedSession = {
        id: createId('session'),
        routineId: workout.routineId,
        routineName: workout.routineName,
        routineColor: workout.routineColor,
        startedAt: workout.startedAt,
        finishedAt: new Date().toISOString(),
        durationMinutes: getWorkoutDurationMinutes(workout.startedAt),
        notes: workout.notes.trim(),
        exercises: workout.exercises.map(createCompletedExerciseFromActive).filter((exercise) => exercise.sets.length > 0),
      }
      return { ...state, sessions: [session, ...state.sessions], activeWorkout: null, selectedTab: 'history' }
    })
    setIsActiveWorkoutScreen(false)
  }

  const selectLibraryExercise = (
    exercise: ExerciseLibraryItem,
    plan?: ExercisePlan,
    targetSets?: RoutineSetTemplate[],
    targetRepMode?: 'reps' | 'range',
  ) => {
    if (!libraryModalMode) return
    if (libraryModalMode.type === 'routine') {
      if (libraryModalMode.routineExerciseId) {
        replaceRoutineExercise(libraryModalMode.routineId, libraryModalMode.routineExerciseId, exercise)
      } else {
        addRoutineExercise(libraryModalMode.routineId, exercise, plan, targetSets, targetRepMode)
      }
    } else {
      addExerciseToActiveWorkout(exercise, plan, targetSets, targetRepMode)
    }
  }

  const isWorkoutTab = appState.selectedTab === 'workout'
  const selectedTabLabel = isWorkoutTab ? 'Workout' : 'History'
  const homeContent = isWorkoutTab ? (
    <RoutinesScreen
      routines={appState.routines}
      workoutTabPressKey={workoutTabPressKey}
      onSelectRoutine={(routineId) => setAppState((state) => ({ ...state, selectedRoutineId: routineId }))}
      onStartRoutine={startRoutine}
      onStartFreeWorkout={startFreeWorkout}
      onOpenCreateRoutine={() => setIsCreateRoutineVisible(true)}
      onOpenAddExercise={(routineId) => setLibraryModalMode({ type: 'routine', routineId })}
      onRenameRoutine={renameRoutine}
      onDeleteRoutine={deleteRoutine}
      onEditRoutine={(routineId) => {
        setRoutineBeingEditedId(routineId)
        setIsCreateRoutineVisible(true)
      }}
      onReplaceExercise={(routineId, routineExerciseId) => setLibraryModalMode({ type: 'routine', routineId, routineExerciseId })}
      onDeleteExercise={deleteRoutineExercise}
      onSaveRoutineSets={saveRoutineSets}
      onShowExerciseDetails={showExerciseDetails}
    />
  ) : (
    <HistoryScreen
      sessions={appState.sessions}
      onDeleteSession={deleteHistorySession}
      onEditSession={(session) => setHistorySessionBeingEditedId(session.id)}
      onShowExerciseDetails={showExerciseDetails}
    />
  )

  return (
    <SafeAreaView style={appStyles.safeArea}>
      <StatusBar style="dark" />
      <View style={appStyles.appBackground}>
        {isActiveWorkoutScreen && activeWorkout ? (
          <ScrollView style={appStyles.scrollView} contentContainerStyle={appStyles.scrollContent} keyboardShouldPersistTaps="handled">
            <WorkoutScreen
              activeWorkout={activeWorkout}
              elapsedSeconds={activeWorkoutElapsedSeconds}
              onBack={() => setIsActiveWorkoutScreen(false)}
              onFinishWorkout={finishWorkout}
              onDiscardWorkout={discardWorkout}
              onOpenAddExercise={() => setLibraryModalMode({ type: 'workout' })}
              onUpdateWorkoutNotes={updateWorkoutNotes}
              onAddSet={addActiveSet}
              onUpdateSet={updateActiveSet}
              onToggleSet={toggleActiveSet}
              onDeleteSet={deleteActiveSet}
              onDeleteExercise={deleteActiveExercise}
              onReplaceExercise={(activeExerciseId) => setLibraryModalMode({ type: 'workout', activeExerciseId })}
              onShowExerciseDetails={showExerciseDetails}
            />
          </ScrollView>
        ) : (
          <>
            <View style={appStyles.header}>
              <Text style={appStyles.appTitle}>LiftLog</Text>
              <Text style={appStyles.appSubtitle}>{selectedTabLabel}</Text>
            </View>
            {storageError ? <Text style={appStyles.storageWarning}>{storageError}</Text> : null}
            <ScrollView style={appStyles.scrollView} contentContainerStyle={appStyles.scrollContent} keyboardShouldPersistTaps="handled">
              {homeContent}
            </ScrollView>
            {activeWorkout ? (
              <Pressable onPress={() => setIsActiveWorkoutScreen(true)} style={appStyles.resumeWorkout}>
                <Text style={appStyles.resumeWorkoutText}>Workout in progress · Tap to resume</Text>
              </Pressable>
            ) : null}
            <View style={appStyles.tabBar}>
              {HOME_TABS.map((tab) => (
                <Pressable
                  key={tab.key}
                  onPress={() => selectTab(tab.key)}
                  style={[appStyles.tabButton, appState.selectedTab === tab.key && appStyles.tabButtonActive]}
                >
                  <Text style={[appStyles.tabButtonText, appState.selectedTab === tab.key && appStyles.tabButtonTextActive]}>
                    {tab.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        )}
        {libraryModalMode ? (
          <View style={appStyles.exerciseLibraryOverlay}>
            <ExerciseLibraryScreen
              title="Exercise library"
              exercises={exerciseCatalog}
              configureExercise={false}
              hasMore={hasMoreExercises}
              isLoading={isLoadingExercises}
              isCatalogReady={isExerciseCatalogReady}
              catalogError={exerciseCatalogError}
              onLoadMore={loadAllExercises}
              onBack={() => setLibraryModalMode(null)}
              onSelect={selectLibraryExercise}
            />
          </View>
        ) : null}
      </View>

      <CreateRoutineModal
        visible={isCreateRoutineVisible}
        initialRoutine={appState.routines.find((routine) => routine.id === routineBeingEditedId) ?? null}
        exercises={exerciseCatalog}
        hasMoreExercises={hasMoreExercises}
        isLoadingExercises={isLoadingExercises}
        isExerciseCatalogReady={isExerciseCatalogReady}
        exerciseCatalogError={exerciseCatalogError}
        onLoadMoreExercises={loadAllExercises}
        onClose={() => {
          setIsCreateRoutineVisible(false)
          setRoutineBeingEditedId(null)
        }}
        onShowExerciseDetails={showExerciseDetails}
        onSave={createRoutine}
      />
      <EditHistorySessionModal
        visible={historySessionBeingEditedId !== null}
        session={historySessionBeingEdited}
        exerciseLibrary={exerciseCatalog}
        hasMoreExercises={hasMoreExercises}
        isLoadingExercises={isLoadingExercises}
        isExerciseCatalogReady={isExerciseCatalogReady}
        exerciseCatalogError={exerciseCatalogError}
        onLoadMoreExercises={loadAllExercises}
        onClose={() => setHistorySessionBeingEditedId(null)}
        onShowExerciseDetails={showExerciseDetails}
        onSave={saveHistorySession}
      />
      <ExerciseDetailsModal exercise={exerciseDetails} onClose={() => setExerciseIdentity(null)} />
    </SafeAreaView>
  )
}
