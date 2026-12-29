import type { ExerciseAnimationId } from '@liftlog/exercise-animations'

export type TabKey = 'workout' | 'history'
export type MetricWindow = 'weekly' | 'monthly'

export type ChartPoint = {
  label: string
  value: number
}

export type ChartSeries = {
  label: string
  color: string
  points: ChartPoint[]
}

export type ExerciseLibraryItem = {
  id: string
  animationId?: ExerciseAnimationId
  name: string
  primaryMuscle: string
  equipment: string
  category: string
  imageUrl?: string
  targetMuscles?: string[]
  secondaryMuscles?: string[]
  bodyParts?: string[]
  instructions?: string[]
}

export type ExercisePlan = {
  setCount: string
  repRange: string
  weight: string
}

export type PlannedExercise = {
  exercise: ExerciseLibraryItem
  plan: ExercisePlan
  targetSets?: RoutineSetTemplate[]
  targetRepMode?: 'reps' | 'range'
}

export type RoutineSetTemplate = {
  id: string
  targetWeight: number
  targetReps: number
  targetRepRange?: string
}

export type RoutineExercise = {
  id: string
  exerciseId: string
  name: string
  primaryMuscle: string
  category: string
  targetRepRange?: string
  targetRepMode?: 'reps' | 'range'
  targetSets: RoutineSetTemplate[]
}

export type Routine = {
  id: string
  name: string
  color: string
  description: string
  exercises: RoutineExercise[]
}

export type ActiveWorkoutSet = {
  id: string
  previousLabel: string
  targetWeight: number
  targetReps: number
  targetRepRange?: string
  actualWeight: string
  actualReps: string
  completed: boolean
}

export type CompletedWorkoutSet = {
  id: string
  previousLabel: string
  targetWeight: number
  targetReps: number
  actualWeight: number
  actualReps: number
  completed: boolean
}

export type ActiveWorkoutExercise = {
  id: string
  exerciseId: string
  name: string
  primaryMuscle: string
  category: string
  targetRepRange?: string
  targetRepMode?: 'reps' | 'range'
  source: 'routine' | 'library'
  routineExerciseId?: string
  sets: ActiveWorkoutSet[]
}

export type CompletedWorkoutExercise = {
  id: string
  exerciseId: string
  name: string
  primaryMuscle: string
  category: string
  source: 'routine' | 'library'
  routineExerciseId?: string
  sets: CompletedWorkoutSet[]
}

export type ActiveWorkout = {
  id: string
  routineId: string
  routineName: string
  routineColor: string
  startedAt: string
  notes: string
  exercises: ActiveWorkoutExercise[]
}

export type CompletedSession = {
  id: string
  routineId: string
  routineName: string
  routineColor: string
  startedAt: string
  finishedAt: string
  durationMinutes: number
  notes: string
  exercises: CompletedWorkoutExercise[]
}

export type CalendarDayEntry = {
  dateKey: string
  date: Date
  workouts: CompletedSession[]
  active: boolean
}

export type AppState = {
  selectedTab: TabKey
  selectedRoutineId: string
  dashboardMetric: MetricWindow
  routines: Routine[]
  sessions: CompletedSession[]
  activeWorkout: ActiveWorkout | null
}
