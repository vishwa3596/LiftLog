import {
  ActiveExercise,
  ActiveSet,
  ActiveWorkout,
  CompletedExercise,
  CompletedSession,
  EquipmentType,
  ExerciseItem,
  RepMode,
  Routine,
  RoutineExercise,
} from './types'

export const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

export const formatWeight = (weight: number) => {
  if (!Number.isFinite(weight)) return '0'
  return Number.isInteger(weight) ? `${weight}` : `${Number(weight.toFixed(2))}`
}

export const calculateE1RM = (weight: number, reps: number) => {
  if (weight <= 0 || reps <= 0) return 0
  if (reps === 1) return weight
  return Math.round(weight * (1 + reps / 30) * 10) / 10
}

export const formatRepTarget = (reps: number, repRange?: string, repMode: RepMode = 'reps') => {
  if (repMode === 'range' && repRange?.trim()) return `${repRange.trim()} reps`
  return `${reps} reps`
}

export const formatShortDate = (iso: string) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export const formatDateTimeLabel = (iso: string) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export const toDateInputValue = (iso: string) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const year = d.getFullYear()
  const month = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const toTimeInputValue = (iso: string) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '08:00'
  const hours = `${d.getHours()}`.padStart(2, '0')
  const minutes = `${d.getMinutes()}`.padStart(2, '0')
  return `${hours}:${minutes}`
}

export const combineDateAndTimeIso = (dateStr: string, timeStr: string, fallbackIso: string) => {
  const [y, m, d] = dateStr.split('-').map(Number)
  const [hh, mm] = timeStr.split(':').map(Number)
  if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(mm)) return fallbackIso
  const next = new Date(y, m - 1, d, hh, mm, 0, 0)
  return Number.isNaN(next.getTime()) ? fallbackIso : next.toISOString()
}

export const getPreviousSetsForExercise = (
  sessions: CompletedSession[],
  exerciseId: string,
): Array<{ weight: number; reps: number }> => {
  const sorted = [...sessions].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
  )
  for (const session of sorted) {
    const match = session.exercises.find((ex) => ex.exerciseId === exerciseId)
    if (match?.sets.length) {
      return match.sets.map((s) => ({ weight: s.weight, reps: s.reps }))
    }
  }
  return []
}

export const createRoutineExerciseFromCatalog = (
  exercise: ExerciseItem,
  defaultWeight?: number,
): RoutineExercise => {
  const weight = defaultWeight ?? (exercise.equipmentType === 'dumbbell' ? 12.5 : 40)
  return {
    id: createId('re'),
    exerciseId: exercise.id,
    name: exercise.name,
    primaryMuscle: exercise.primaryMuscle,
    category: exercise.category,
    equipmentType: exercise.equipmentType,
    repMode: 'range',
    sets: [
      { id: createId('rset'), targetWeight: weight, targetReps: 10, targetRepRange: '8-10' },
      { id: createId('rset'), targetWeight: weight, targetReps: 10, targetRepRange: '8-10' },
      { id: createId('rset'), targetWeight: weight, targetReps: 10, targetRepRange: '8-10' },
    ],
  }
}

export const createActiveExerciseFromCatalog = (
  exercise: ExerciseItem,
  sessions: CompletedSession[],
): ActiveExercise => {
  const previous = getPreviousSetsForExercise(sessions, exercise.id)
  const defaultWeight = previous[0]?.weight ?? (exercise.equipmentType === 'dumbbell' ? 12.5 : 40)
  const defaultReps = previous[0]?.reps ?? 10
  return {
    id: createId('ae'),
    exerciseId: exercise.id,
    name: exercise.name,
    primaryMuscle: exercise.primaryMuscle,
    category: exercise.category,
    equipmentType: exercise.equipmentType,
    repMode: 'range',
    sets: [0, 1, 2].map((index): ActiveSet => {
      const prev = previous[index]
      const w = prev?.weight ?? defaultWeight
      const r = prev?.reps ?? defaultReps
      return {
        id: createId('aset'),
        previousLabel: prev ? `${formatWeight(prev.weight)}kg × ${prev.reps}` : '—',
        targetWeight: w,
        targetReps: r,
        targetRepRange: '8-10',
        actualWeight: w,
        actualReps: r,
        completed: false,
      }
    }),
  }
}

export const createActiveWorkoutFromRoutine = (
  routine: Routine,
  sessions: CompletedSession[],
): ActiveWorkout => ({
  id: createId('workout'),
  routineId: routine.id,
  routineName: routine.name,
  routineColor: routine.color,
  startedAt: new Date().toISOString(),
  notes: '',
  exercises: routine.exercises.map((routineExercise): ActiveExercise => {
    const previous = getPreviousSetsForExercise(sessions, routineExercise.exerciseId)
    return {
      id: createId('ae'),
      exerciseId: routineExercise.exerciseId,
      name: routineExercise.name,
      primaryMuscle: routineExercise.primaryMuscle,
      category: routineExercise.category,
      equipmentType: routineExercise.equipmentType,
      repMode: routineExercise.repMode,
      sets: routineExercise.sets.map((setTemplate, index): ActiveSet => {
        const prev = previous[index]
        return {
          id: createId('aset'),
          previousLabel: prev ? `${formatWeight(prev.weight)}kg × ${prev.reps}` : '—',
          targetWeight: setTemplate.targetWeight,
          targetReps: setTemplate.targetReps,
          targetRepRange: setTemplate.targetRepRange,
          actualWeight: setTemplate.targetWeight,
          actualReps: setTemplate.targetReps,
          completed: false,
        }
      }),
    }
  }),
})

export const buildCompletedSession = (workout: ActiveWorkout): CompletedSession => {
  const finishedAt = new Date().toISOString()
  const elapsedMs = Math.max(60_000, new Date(finishedAt).getTime() - new Date(workout.startedAt).getTime())
  const durationMinutes = Math.max(1, Math.round(elapsedMs / 60_000))

  const exercises: CompletedExercise[] = workout.exercises
    .map((ex) => {
      const completedSets = ex.sets.filter((s) => s.completed)
      const setsToSave = completedSets.length > 0 ? completedSets : ex.sets
      return {
        id: ex.id,
        exerciseId: ex.exerciseId,
        name: ex.name,
        primaryMuscle: ex.primaryMuscle,
        category: ex.category,
        equipmentType: ex.equipmentType as EquipmentType,
        repMode: ex.repMode,
        sets: setsToSave.map((s) => ({
          id: s.id,
          weight: Number(s.actualWeight) || 0,
          reps: Math.max(0, Math.round(Number(s.actualReps) || 0)),
          completed: true,
        })),
      }
    })
    .filter((ex) => ex.sets.length > 0)

  return {
    id: createId('session'),
    routineId: workout.routineId,
    routineName: workout.routineName,
    routineColor: workout.routineColor,
    startedAt: workout.startedAt,
    finishedAt,
    durationMinutes,
    notes: workout.notes,
    exercises,
  }
}
