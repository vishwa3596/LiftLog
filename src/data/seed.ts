import { exerciseLibrary } from './exerciseLibrary'
import {
  AppState,
  CompletedSession,
  CompletedWorkoutExercise,
  CompletedWorkoutSet,
  ExerciseLibraryItem,
  Routine,
  RoutineExercise,
  RoutineSetTemplate,
} from '../types'

const createSetTemplate = (
  id: string,
  targetWeight: number,
  targetReps: number,
): RoutineSetTemplate => ({
  id,
  targetWeight,
  targetReps,
})

const exerciseMap = Object.fromEntries(exerciseLibrary.map((exercise) => [exercise.id, exercise]))

const mustGetExercise = (exerciseId: string): ExerciseLibraryItem => {
  const exercise = exerciseMap[exerciseId]
  if (!exercise) {
    throw new Error(`Unknown exercise id: ${exerciseId}`)
  }

  return exercise
}

const createRoutineExercise = (
  id: string,
  exerciseId: string,
  targetSets: Array<[number, number]>,
): RoutineExercise => {
  const exercise = mustGetExercise(exerciseId)

  return {
    id,
    exerciseId,
    name: exercise.name,
    primaryMuscle: exercise.primaryMuscle,
    category: exercise.category,
    targetSets: targetSets.map(([targetWeight, targetReps], index) =>
      createSetTemplate(`${id}-set-${index + 1}`, targetWeight, targetReps),
    ),
  }
}

const starterRoutines: Routine[] = [
  {
    id: 'routine-push-strength',
    name: 'Push Strength',
    color: '#F97316',
    description: 'Heavy compounds with a focused chest and shoulder push day.',
    exercises: [
      createRoutineExercise('re-bench-strength', 'bench-press', [
        [50, 8],
        [50, 8],
        [52.5, 6],
      ]),
      createRoutineExercise('re-incline-strength', 'incline-dumbbell-press', [
        [20, 10],
        [20, 10],
        [22.5, 8],
      ]),
      createRoutineExercise('re-shoulder-strength', 'shoulder-press', [
        [16, 10],
        [16, 10],
        [18, 8],
      ]),
    ],
  },
  {
    id: 'routine-upper-volume',
    name: 'Upper Volume',
    color: '#06B6D4',
    description: 'Higher rep upper day with a second bench variation for progression tracking.',
    exercises: [
      createRoutineExercise('re-bench-volume', 'bench-press', [
        [35, 12],
        [35, 12],
        [37.5, 10],
      ]),
      createRoutineExercise('re-row-volume', 'seated-row', [
        [40, 12],
        [42.5, 10],
        [42.5, 10],
      ]),
      createRoutineExercise('re-pulldown-volume', 'lat-pulldown', [
        [45, 12],
        [47.5, 10],
        [47.5, 10],
      ]),
      createRoutineExercise('re-lateral-volume', 'lateral-raise', [
        [8, 15],
        [8, 15],
        [10, 12],
      ]),
    ],
  },
  {
    id: 'routine-lower-focus',
    name: 'Lower Focus',
    color: '#22C55E',
    description: 'Lower body strength and hypertrophy with squat priority.',
    exercises: [
      createRoutineExercise('re-squat-lower', 'back-squat', [
        [70, 6],
        [72.5, 6],
        [72.5, 6],
      ]),
      createRoutineExercise('re-rdl-lower', 'romanian-deadlift', [
        [60, 10],
        [60, 10],
        [62.5, 8],
      ]),
      createRoutineExercise('re-legpress-lower', 'leg-press', [
        [130, 12],
        [140, 10],
        [140, 10],
      ]),
    ],
  },
]

const weeksAgo = (count: number, hour: number) => {
  const date = new Date()
  date.setHours(hour, 0, 0, 0)
  date.setDate(date.getDate() - count * 7)
  return date
}

const minutesAfter = (date: Date, minutes: number) => {
  const result = new Date(date)
  result.setMinutes(result.getMinutes() + minutes)
  return result
}

const createCompletedSet = (
  id: string,
  previousLabel: string,
  targetWeight: number,
  targetReps: number,
  actualWeight: number,
  actualReps: number,
): CompletedWorkoutSet => ({
  id,
  previousLabel,
  targetWeight,
  targetReps,
  actualWeight,
  actualReps,
  completed: true,
})

const createCompletedExercise = (
  id: string,
  exerciseId: string,
  routineExerciseId: string,
  setInputs: Array<[string, number, number, number, number]>,
): CompletedWorkoutExercise => {
  const exercise = mustGetExercise(exerciseId)

  return {
    id,
    exerciseId,
    name: exercise.name,
    primaryMuscle: exercise.primaryMuscle,
    category: exercise.category,
    source: 'routine',
    routineExerciseId,
    sets: setInputs.map(
      ([previousLabel, targetWeight, targetReps, actualWeight, actualReps], index) =>
        createCompletedSet(
          `${id}-set-${index + 1}`,
          previousLabel,
          targetWeight,
          targetReps,
          actualWeight,
          actualReps,
        ),
    ),
  }
}

const starterSessions: CompletedSession[] = [
  {
    id: 'session-push-1',
    routineId: 'routine-push-strength',
    routineName: 'Push Strength',
    routineColor: '#F97316',
    startedAt: weeksAgo(8, 7).toISOString(),
    finishedAt: minutesAfter(weeksAgo(8, 7), 66).toISOString(),
    durationMinutes: 66,
    notes: 'Bench moved smoothly. Shoulder press still the limiter.',
    exercises: [
      createCompletedExercise('session-push-1-bench', 'bench-press', 're-bench-strength', [
        ['--', 50, 8, 45, 8],
        ['--', 50, 8, 45, 8],
        ['--', 52.5, 6, 47.5, 6],
      ]),
      createCompletedExercise(
        'session-push-1-incline',
        'incline-dumbbell-press',
        're-incline-strength',
        [
          ['--', 20, 10, 18, 10],
          ['--', 20, 10, 18, 10],
          ['--', 22.5, 8, 20, 8],
        ],
      ),
      createCompletedExercise(
        'session-push-1-press',
        'shoulder-press',
        're-shoulder-strength',
        [
          ['--', 16, 10, 14, 10],
          ['--', 16, 10, 14, 10],
          ['--', 18, 8, 16, 8],
        ],
      ),
    ],
  },
  {
    id: 'session-upper-1',
    routineId: 'routine-upper-volume',
    routineName: 'Upper Volume',
    routineColor: '#06B6D4',
    startedAt: weeksAgo(7, 18).toISOString(),
    finishedAt: minutesAfter(weeksAgo(7, 18), 58).toISOString(),
    durationMinutes: 58,
    notes: 'Bench volume day felt easy enough to push next week.',
    exercises: [
      createCompletedExercise('session-upper-1-bench', 'bench-press', 're-bench-volume', [
        ['--', 35, 12, 30, 12],
        ['--', 35, 12, 30, 12],
        ['--', 37.5, 10, 32.5, 10],
      ]),
      createCompletedExercise('session-upper-1-row', 'seated-row', 're-row-volume', [
        ['--', 40, 12, 37.5, 12],
        ['--', 42.5, 10, 40, 10],
        ['--', 42.5, 10, 40, 10],
      ]),
    ],
  },
  {
    id: 'session-lower-1',
    routineId: 'routine-lower-focus',
    routineName: 'Lower Focus',
    routineColor: '#22C55E',
    startedAt: weeksAgo(6, 7).toISOString(),
    finishedAt: minutesAfter(weeksAgo(6, 7), 73).toISOString(),
    durationMinutes: 73,
    notes: 'Good squat depth today.',
    exercises: [
      createCompletedExercise('session-lower-1-squat', 'back-squat', 're-squat-lower', [
        ['--', 70, 6, 67.5, 6],
        ['--', 72.5, 6, 67.5, 6],
        ['--', 72.5, 6, 70, 6],
      ]),
      createCompletedExercise(
        'session-lower-1-rdl',
        'romanian-deadlift',
        're-rdl-lower',
        [
          ['--', 60, 10, 55, 10],
          ['--', 60, 10, 55, 10],
          ['--', 62.5, 8, 57.5, 8],
        ],
      ),
    ],
  },
  {
    id: 'session-push-2',
    routineId: 'routine-push-strength',
    routineName: 'Push Strength',
    routineColor: '#F97316',
    startedAt: weeksAgo(4, 7).toISOString(),
    finishedAt: minutesAfter(weeksAgo(4, 7), 69).toISOString(),
    durationMinutes: 69,
    notes: 'Small bench jump. Felt more stable on setup.',
    exercises: [
      createCompletedExercise('session-push-2-bench', 'bench-press', 're-bench-strength', [
        ['45 x 8', 50, 8, 47.5, 8],
        ['45 x 8', 50, 8, 47.5, 8],
        ['47.5 x 6', 52.5, 6, 50, 6],
      ]),
      createCompletedExercise(
        'session-push-2-incline',
        'incline-dumbbell-press',
        're-incline-strength',
        [
          ['18 x 10', 20, 10, 20, 10],
          ['18 x 10', 20, 10, 20, 10],
          ['20 x 8', 22.5, 8, 22.5, 8],
        ],
      ),
    ],
  },
  {
    id: 'session-upper-2',
    routineId: 'routine-upper-volume',
    routineName: 'Upper Volume',
    routineColor: '#06B6D4',
    startedAt: weeksAgo(3, 18).toISOString(),
    finishedAt: minutesAfter(weeksAgo(3, 18), 61).toISOString(),
    durationMinutes: 61,
    notes: 'Bench volume progressing. Keep rows strict.',
    exercises: [
      createCompletedExercise('session-upper-2-bench', 'bench-press', 're-bench-volume', [
        ['30 x 12', 35, 12, 32.5, 12],
        ['30 x 12', 35, 12, 32.5, 12],
        ['32.5 x 10', 37.5, 10, 35, 10],
      ]),
      createCompletedExercise('session-upper-2-row', 'seated-row', 're-row-volume', [
        ['37.5 x 12', 40, 12, 40, 12],
        ['40 x 10', 42.5, 10, 42.5, 10],
        ['40 x 10', 42.5, 10, 42.5, 10],
      ]),
      createCompletedExercise(
        'session-upper-2-pulldown',
        'lat-pulldown',
        're-pulldown-volume',
        [
          ['--', 45, 12, 42.5, 12],
          ['--', 47.5, 10, 45, 10],
          ['--', 47.5, 10, 45, 10],
        ],
      ),
    ],
  },
  {
    id: 'session-lower-2',
    routineId: 'routine-lower-focus',
    routineName: 'Lower Focus',
    routineColor: '#22C55E',
    startedAt: weeksAgo(2, 8).toISOString(),
    finishedAt: minutesAfter(weeksAgo(2, 8), 76).toISOString(),
    durationMinutes: 76,
    notes: 'Squat and leg press both moved up.',
    exercises: [
      createCompletedExercise('session-lower-2-squat', 'back-squat', 're-squat-lower', [
        ['67.5 x 6', 70, 6, 70, 6],
        ['67.5 x 6', 72.5, 6, 72.5, 6],
        ['70 x 6', 72.5, 6, 72.5, 6],
      ]),
      createCompletedExercise(
        'session-lower-2-rdl',
        'romanian-deadlift',
        're-rdl-lower',
        [
          ['55 x 10', 60, 10, 60, 10],
          ['55 x 10', 60, 10, 60, 10],
          ['57.5 x 8', 62.5, 8, 62.5, 8],
        ],
      ),
      createCompletedExercise(
        'session-lower-2-legpress',
        'leg-press',
        're-legpress-lower',
        [
          ['--', 130, 12, 130, 12],
          ['--', 140, 10, 140, 10],
          ['--', 140, 10, 140, 10],
        ],
      ),
    ],
  },
  {
    id: 'session-push-3',
    routineId: 'routine-push-strength',
    routineName: 'Push Strength',
    routineColor: '#F97316',
    startedAt: weeksAgo(1, 7).toISOString(),
    finishedAt: minutesAfter(weeksAgo(1, 7), 68).toISOString(),
    durationMinutes: 68,
    notes: 'Best bench week so far. Ready to nudge the top set again.',
    exercises: [
      createCompletedExercise('session-push-3-bench', 'bench-press', 're-bench-strength', [
        ['47.5 x 8', 50, 8, 50, 8],
        ['47.5 x 8', 50, 8, 50, 8],
        ['50 x 6', 52.5, 6, 52.5, 6],
      ]),
      createCompletedExercise(
        'session-push-3-incline',
        'incline-dumbbell-press',
        're-incline-strength',
        [
          ['20 x 10', 20, 10, 22.5, 10],
          ['20 x 10', 20, 10, 22.5, 10],
          ['22.5 x 8', 22.5, 8, 25, 8],
        ],
      ),
    ],
  },
  {
    id: 'session-upper-3',
    routineId: 'routine-upper-volume',
    routineName: 'Upper Volume',
    routineColor: '#06B6D4',
    startedAt: weeksAgo(0, 18).toISOString(),
    finishedAt: minutesAfter(weeksAgo(0, 18), 63).toISOString(),
    durationMinutes: 63,
    notes: 'Volume bench line is clearly climbing now.',
    exercises: [
      createCompletedExercise('session-upper-3-bench', 'bench-press', 're-bench-volume', [
        ['32.5 x 12', 35, 12, 35, 12],
        ['32.5 x 12', 35, 12, 35, 12],
        ['35 x 10', 37.5, 10, 37.5, 10],
      ]),
      createCompletedExercise('session-upper-3-row', 'seated-row', 're-row-volume', [
        ['40 x 12', 40, 12, 42.5, 12],
        ['42.5 x 10', 42.5, 10, 45, 10],
        ['42.5 x 10', 42.5, 10, 45, 10],
      ]),
    ],
  },
]

export const createSeedState = (): AppState => ({
  selectedTab: 'workout',
  selectedRoutineId: starterRoutines[0].id,
  dashboardMetric: 'weekly',
  routines: starterRoutines,
  sessions: [],
  activeWorkout: null,
})
