import {
  ActiveWorkout,
  ActiveWorkoutExercise,
  ActiveWorkoutSet,
  ChartSeries,
  CompletedSession,
  CompletedWorkoutExercise,
  CompletedWorkoutSet,
  ExerciseLibraryItem,
  ExercisePlan,
  MetricWindow,
  PlannedExercise,
  Routine,
  RoutineExercise,
  RoutineSetTemplate,
} from '../types'

export const ROUTINE_COLORS = ['#F97316', '#06B6D4', '#22C55E', '#F43F5E', '#A855F7', '#EAB308']

const shortDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
})

export const createId = (prefix: string) => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`
  }

  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

export const formatWeightRep = (weight: number, reps: number) => `${weight} x ${reps}`

export const formatMinutes = (minutes: number) => `${minutes} min`

export const getSessionVolumeKg = (session: CompletedSession) =>
  session.exercises.reduce(
    (exerciseTotal, exercise) => exerciseTotal + exercise.sets.reduce(
      (setTotal, set) => setTotal + (set.completed ? set.actualWeight * set.actualReps : 0),
      0,
    ),
    0,
  )

export const formatVolumeKg = (volume: number) =>
  `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(volume)} kg`

export const formatElapsedTime = (seconds: number) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60
  return hours > 0
    ? `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

const getCompletedSetTopWeight = (exercise: CompletedWorkoutExercise) =>
  exercise.sets.reduce(
    (best, set) => (set.completed ? Math.max(best, Number(set.actualWeight || 0)) : best),
    0,
  )

const getLatestCompletedExercise = (
  sessions: CompletedSession[],
  routineId: string,
  exerciseId: string,
) => {
  for (const session of sessions) {
    if (session.routineId !== routineId) {
      continue
    }

    const match = session.exercises.find((exercise) => exercise.exerciseId === exerciseId)
    if (match) {
      return match
    }
  }

  return null
}

const getLatestCompletedExerciseAcrossSessions = (
  sessions: CompletedSession[],
  exerciseId: string,
) => {
  for (const session of sessions) {
    const match = session.exercises.find((exercise) => exercise.exerciseId === exerciseId)
    if (match) {
      return match
    }
  }

  return null
}

const getPreviousLabelForSet = (
  sessions: CompletedSession[],
  routineId: string,
  exerciseId: string,
  setIndex: number,
) => {
  const latestExercise = getLatestCompletedExercise(sessions, routineId, exerciseId)
  const previousSet = latestExercise?.sets[setIndex]
  return previousSet
    ? formatWeightRep(previousSet.actualWeight, previousSet.actualReps)
    : '--'
}

export const createRoutineExerciseFromLibrary = (
  exercise: ExerciseLibraryItem,
  plan?: ExercisePlan,
  targetSets?: RoutineSetTemplate[],
  targetRepMode?: 'reps' | 'range',
): RoutineExercise => ({
  id: createId('routine-exercise'),
  exerciseId: exercise.id,
  name: exercise.name,
  primaryMuscle: exercise.primaryMuscle,
  category: exercise.category,
  targetRepRange: plan?.repRange || '8-10',
  targetRepMode: targetRepMode ?? 'range',
  targetSets: targetSets?.length ? targetSets : Array.from({ length: Math.min(20, Math.max(1, Number(plan?.setCount) || 1)) }, () => ({
    id: createId('routine-set'),
    targetWeight: Number(plan?.weight) || 0,
    targetReps: getRepRangeMaximum(plan?.repRange || '8-10'),
    targetRepRange: plan?.repRange || '8-10',
  })),
})

export const createRoutineFromExercises = (
  name: string,
  exercises: PlannedExercise[],
  colorIndex: number,
): Routine => ({
  id: createId('routine'),
  name,
  color: ROUTINE_COLORS[colorIndex % ROUTINE_COLORS.length],
  description: exercises.length
    ? `${exercises.length} exercises ready to train.`
    : 'Custom workout routine.',
  exercises: exercises.map(({ exercise, plan, targetSets, targetRepMode }) =>
    createRoutineExerciseFromLibrary(exercise, plan, targetSets, targetRepMode),
  ),
})

const createActiveWorkoutSet = (
  template: RoutineSetTemplate,
  previousLabel: string,
): ActiveWorkoutSet => ({
  id: createId('active-set'),
  previousLabel,
  targetWeight: template.targetWeight,
  targetReps: template.targetReps,
  targetRepRange: template.targetRepRange,
  actualWeight: template.targetWeight ? String(template.targetWeight) : '',
  actualReps: '',
  completed: false,
})

export const createActiveWorkoutFromRoutine = (
  routine: Routine,
  sessions: CompletedSession[],
): ActiveWorkout => ({
  id: createId('active-workout'),
  routineId: routine.id,
  routineName: routine.name,
  routineColor: routine.color,
  startedAt: new Date().toISOString(),
  notes: '',
  exercises: routine.exercises.map((exercise) => ({
    id: createId('active-exercise'),
    exerciseId: exercise.exerciseId,
    name: exercise.name,
    primaryMuscle: exercise.primaryMuscle,
    category: exercise.category,
    targetRepRange: exercise.targetRepRange ?? getRepRange(exercise.targetSets[0]?.targetReps ?? 8),
    targetRepMode: exercise.targetRepMode,
    source: 'routine',
    routineExerciseId: exercise.id,
    sets: exercise.targetSets.map((set, index) =>
      createActiveWorkoutSet(
        set,
        getPreviousLabelForSet(sessions, routine.id, exercise.exerciseId, index),
      ),
    ),
  })),
})

export const createFreeWorkout = (name: string): ActiveWorkout => ({
  id: createId('active-workout'),
  routineId: 'free-workout',
  routineName: name,
  routineColor: '#EF4444',
  startedAt: new Date().toISOString(),
  notes: '',
  exercises: [],
})

export const getRepRange = (targetReps: number) => {
  if (targetReps <= 6) return '4-6'
  if (targetReps <= 8) return '6-8'
  if (targetReps <= 10) return '8-10'
  if (targetReps <= 12) return '10-12'
  return '12-15'
}

export const getRepRangeMaximum = (repRange: string) =>
  Number(repRange.split('-')[1]) || 10

export const createLiveWorkoutExerciseFromLibrary = (
  exercise: ExerciseLibraryItem,
  sessions: CompletedSession[],
  plan?: ExercisePlan,
  targetSets?: RoutineSetTemplate[],
  targetRepMode?: 'reps' | 'range',
): ActiveWorkoutExercise => {
  const latestExercise = getLatestCompletedExerciseAcrossSessions(sessions, exercise.id)
  const latestSet = latestExercise?.sets[0]
  const previousLabel = latestSet
    ? formatWeightRep(latestSet.actualWeight, latestSet.actualReps)
    : '--'

  return {
    id: createId('active-exercise'),
    exerciseId: exercise.id,
    name: exercise.name,
    primaryMuscle: exercise.primaryMuscle,
    category: exercise.category,
    source: 'library',
    targetRepRange: targetSets?.[0]?.targetRepRange || plan?.repRange || '8-10',
    targetRepMode,
    sets: targetSets?.length
      ? targetSets.map((set) => createActiveWorkoutSet(set, previousLabel))
      : Array.from({ length: Math.min(20, Math.max(1, Number(plan?.setCount) || 1)) }, () => ({
          id: createId('active-set'),
          previousLabel,
          targetWeight: Number(plan?.weight) || 0,
          targetReps: getRepRangeMaximum(plan?.repRange || '8-10'),
          targetRepRange: plan?.repRange || '8-10',
          actualWeight: Number(plan?.weight) ? String(plan?.weight) : '',
          actualReps: '',
          completed: false,
        })),
  }
}

export const createCompletedExerciseFromActive = (
  exercise: ActiveWorkoutExercise,
): CompletedWorkoutExercise => ({
  id: createId('completed-exercise'),
  exerciseId: exercise.exerciseId,
  name: exercise.name,
  primaryMuscle: exercise.primaryMuscle,
  category: exercise.category,
  source: exercise.source,
  routineExerciseId: exercise.routineExerciseId,
  sets: exercise.sets
    .filter(
      (set) =>
        set.completed &&
        set.actualWeight.trim().length > 0 &&
        set.actualReps.trim().length > 0 &&
        Number.isFinite(Number(set.actualWeight)) &&
        Number.isFinite(Number(set.actualReps)) &&
        Number(set.actualWeight) >= 0 &&
        Number(set.actualReps) > 0,
    )
    .map(
      (set): CompletedWorkoutSet => ({
        id: createId('completed-set'),
        previousLabel: set.previousLabel,
        targetWeight: set.targetWeight,
        targetReps: set.targetReps,
        actualWeight: Number(set.actualWeight || 0),
        actualReps: Number(set.actualReps || 0),
        completed: set.completed,
      }),
    ),
})

export const rebuildSessionPreviousLabels = (sessions: CompletedSession[]) => {
  const latest = new Map<string, CompletedWorkoutSet[]>()
  const chronological = [...sessions].sort(
    (left, right) => new Date(left.finishedAt).getTime() - new Date(right.finishedAt).getTime(),
  )

  const rebuilt = chronological.map((session) => ({
    ...session,
    exercises: session.exercises.map((exercise) => {
      const key = `${session.routineId}:${exercise.exerciseId}`
      const previousSets = latest.get(key) ?? []
      const nextExercise = {
        ...exercise,
        sets: exercise.sets.map((set, index) => ({
          ...set,
          previousLabel: previousSets[index]
            ? formatWeightRep(previousSets[index].actualWeight, previousSets[index].actualReps)
            : '--',
        })),
      }
      latest.set(key, exercise.sets.filter((set) => set.completed))
      return nextExercise
    }),
  }))

  return rebuilt.reverse()
}

export const getWorkoutDurationMinutes = (
  startedAt: string,
  currentTime = Date.now(),
) => Math.max(1, Math.round((currentTime - new Date(startedAt).getTime()) / 60000))

export const getRoutineProgressSeries = (
  routine: Routine,
  sessions: CompletedSession[],
): ChartSeries[] => {
  const routineSessions = sessions
    .filter((session) => session.routineId === routine.id)
    .sort(
      (left, right) => new Date(left.finishedAt).getTime() - new Date(right.finishedAt).getTime(),
    )

  if (!routineSessions.length) {
    return []
  }

  return [
    {
      label: routine.name,
      color: routine.color,
      points: routineSessions.map((session) => {
        const topWeights = session.exercises.map(getCompletedSetTopWeight).filter(Boolean)
        const averageTopWeight = topWeights.length
          ? topWeights.reduce((sum, weight) => sum + weight, 0) / topWeights.length
          : 0

        return {
          label: shortDateFormatter.format(new Date(session.finishedAt)),
          value: Number(averageTopWeight.toFixed(1)),
        }
      }),
    },
  ]
}

export const getTimeSeries = (
  sessions: CompletedSession[],
  window: MetricWindow,
): ChartSeries[] => {
  if (window === 'weekly') {
    const points = Array.from({ length: 6 }, (_, index) => {
      const start = new Date()
      start.setHours(0, 0, 0, 0)
      start.setDate(start.getDate() - (5 - index) * 7)
      const end = new Date(start)
      end.setDate(end.getDate() + 7)

      const totalMinutes = sessions.reduce((sum, session) => {
        const finishedAt = new Date(session.finishedAt)
        return finishedAt >= start && finishedAt < end ? sum + session.durationMinutes : sum
      }, 0)

      return {
        label: `W${index + 1}`,
        value: Number((totalMinutes / 60).toFixed(1)),
      }
    })

    return [{ label: 'Workout hours', color: '#38BDF8', points }]
  }

  const points = Array.from({ length: 6 }, (_, index) => {
    const monthDate = new Date()
    monthDate.setDate(1)
    monthDate.setMonth(monthDate.getMonth() - (5 - index))

    const totalMinutes = sessions.reduce((sum, session) => {
      const finishedAt = new Date(session.finishedAt)
      return finishedAt.getMonth() === monthDate.getMonth() &&
        finishedAt.getFullYear() === monthDate.getFullYear()
        ? sum + session.durationMinutes
        : sum
    }, 0)

    return {
      label: monthDate.toLocaleString('en-US', { month: 'short' }),
      value: Number((totalMinutes / 60).toFixed(1)),
    }
  })

  return [{ label: 'Monthly active hours', color: '#F97316', points }]
}

export const getWorkoutSummary = (activeWorkout: ActiveWorkout | null) => {
  if (!activeWorkout) {
    return { completedSets: 0, totalSets: 0 }
  }

  const totalSets = activeWorkout.exercises.reduce((sum, exercise) => sum + exercise.sets.length, 0)
  const completedSets = activeWorkout.exercises.reduce(
    (sum, exercise) => sum + exercise.sets.filter((set) => set.completed).length,
    0,
  )

  return { completedSets, totalSets }
}
