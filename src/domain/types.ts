import type { ExerciseAnimationId } from '@liftlog/exercise-animations'

export type AppTab = 'workout' | 'routines' | 'goals' | 'history'

export type EquipmentType = 'barbell' | 'dumbbell' | 'cable' | 'machine' | 'bodyweight'

export type RepMode = 'reps' | 'range'

export type ExerciseItem = {
  id: string
  animationId?: ExerciseAnimationId
  name: string
  primaryMuscle: string
  secondaryMuscles: string[]
  equipment: string
  equipmentType: EquipmentType
  category: string
  instructions: string[]
}

export type SetTemplate = {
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
  equipmentType: EquipmentType
  repMode: RepMode
  sets: SetTemplate[]
}

export type Routine = {
  id: string
  name: string
  color: string
  description: string
  exercises: RoutineExercise[]
}

export type ActiveSet = {
  id: string
  previousLabel: string
  targetWeight: number
  targetReps: number
  targetRepRange?: string
  actualWeight: number
  actualReps: number
  completed: boolean
}

export type ActiveExercise = {
  id: string
  exerciseId: string
  name: string
  primaryMuscle: string
  category: string
  equipmentType: EquipmentType
  repMode: RepMode
  sets: ActiveSet[]
}

export type ActiveWorkout = {
  id: string
  routineId: string
  routineName: string
  routineColor: string
  startedAt: string
  notes: string
  exercises: ActiveExercise[]
}

export type CompletedSet = {
  id: string
  weight: number
  reps: number
  completed: boolean
}

export type CompletedExercise = {
  id: string
  exerciseId: string
  name: string
  primaryMuscle: string
  category: string
  equipmentType: EquipmentType
  repMode?: RepMode
  sets: CompletedSet[]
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
  exercises: CompletedExercise[]
}

export type GoalMetricMode = 'max_weight' | 'estimated_1rm'

export type GoalExerciseRole = 'primary' | 'accessory'

export type GoalExerciseLink = {
  exerciseId: string
  role: GoalExerciseRole
}

export type Goal = {
  id: string
  title: string
  targetExerciseId: string
  targetWeightKg: number
  metricMode: GoalMetricMode
  linkedExercises: GoalExerciseLink[]
  createdAt: string
}

export type AppState = {
  selectedTab: AppTab
  userEmail?: string
  cloudUserId?: string
  routines: Routine[]
  activeWorkout: ActiveWorkout | null
  sessions: CompletedSession[]
  goals: Goal[]
}
