import {
  BARBELL_EXERCISE_LIST,
  BODYWEIGHT_EXERCISE_LIST,
  CABLE_EXERCISE_LIST,
  CABLE_MUSCLE_LABELS,
  DUMBBELL_EXERCISE_LIST,
  DUMBBELL_WEIGHT_PRESETS as ANIMATOR_DB_PRESETS,
  MACHINE_EXERCISE_LIST,
  type BodyweightLoadMode,
  type CableMuscleGroup,
  type ExerciseAnimationId,
  type MachineLoadType,
} from '@liftlog/exercise-animations'
import { EquipmentType, ExerciseItem } from './types'

export const DUMBBELL_WEIGHT_PRESETS: readonly number[] = ANIMATOR_DB_PRESETS

const formatMuscle = (muscle: CableMuscleGroup) => CABLE_MUSCLE_LABELS[muscle] ?? muscle

const formatMachineEquipment = (loadType: MachineLoadType): { label: string; type: EquipmentType } => {
  if (loadType === 'plate_loaded') return { label: 'Plate-Loaded Machine', type: 'machine' }
  if (loadType === 'barbell') return { label: 'Barbell', type: 'barbell' }
  return { label: 'Cable Stack Machine', type: 'cable' }
}

const formatBodyweightEquipment = (loadMode: BodyweightLoadMode): string => {
  if (loadMode === 'assisted') return 'Assisted Bodyweight'
  if (loadMode === 'weighted') return 'Weighted Bodyweight'
  return 'Bodyweight'
}

const buildCatalog = (): ExerciseItem[] => {
  const barbell: ExerciseItem[] = BARBELL_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    equipment: 'Barbell',
    equipmentType: 'barbell',
    category: exercise.category,
    instructions: [
      `${exercise.phaseLabels.bottom}: ${exercise.formCues.bottom}`,
      `${exercise.phaseLabels.top}: ${exercise.formCues.top}`,
      `Bar path: ${exercise.barPathSummary}`,
    ],
  }))

  const dumbbell: ExerciseItem[] = DUMBBELL_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    equipment: 'Dumbbell',
    equipmentType: 'dumbbell',
    category: exercise.category,
    instructions: [
      `${exercise.phaseLabels.bottom}: ${exercise.formCues.bottom}`,
      `${exercise.phaseLabels.top}: ${exercise.formCues.top}`,
      `Path: ${exercise.pathSummary}`,
    ],
  }))

  const cable: ExerciseItem[] = CABLE_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    equipment: 'Cable',
    equipmentType: 'cable',
    category: exercise.category,
    instructions: [
      `${exercise.phaseLabels.stretch}: ${exercise.formCues.stretch}`,
      `${exercise.phaseLabels.peak}: ${exercise.formCues.peak}`,
      `Pull path: ${exercise.pullPathSummary}`,
    ],
  }))

  const machine: ExerciseItem[] = MACHINE_EXERCISE_LIST.map((exercise) => {
    const eq = formatMachineEquipment(exercise.loadType)
    return {
      id: exercise.id,
      animationId: exercise.id,
      name: exercise.name,
      primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
      secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
      equipment: eq.label,
      equipmentType: eq.type,
      category: exercise.category,
      instructions: [
        `${exercise.phaseLabels.bottom}: ${exercise.formCues.bottom}`,
        `${exercise.phaseLabels.top}: ${exercise.formCues.top}`,
        `Path: ${exercise.pathSummary}`,
      ],
    }
  })

  const bodyweight: ExerciseItem[] = BODYWEIGHT_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    equipment: formatBodyweightEquipment(exercise.loadMode),
    equipmentType: 'bodyweight',
    category: exercise.category,
    instructions: [
      `${exercise.phaseLabels.bottom}: ${exercise.formCues.bottom}`,
      `${exercise.phaseLabels.top}: ${exercise.formCues.top}`,
      `Path: ${exercise.pathSummary}`,
    ],
  }))

  return [...barbell, ...dumbbell, ...cable, ...machine, ...bodyweight]
}

export const EXERCISE_CATALOG: ExerciseItem[] = buildCatalog()

const CATALOG_BY_ID = new Map(EXERCISE_CATALOG.map((item) => [item.id, item]))

const LEGACY_ID_MAP: Record<string, string> = {
  'bench-press': 'barbell_bench_press',
  'incline-dumbbell-press': 'incline_dumbbell_press',
  'shoulder-press': 'seated_dumbbell_shoulder_press',
  'seated-row': 'plate_loaded_row',
  'lat-pulldown': 'lat_pulldown',
  'back-squat': 'barbell_back_squat',
  'romanian-deadlift': 'barbell_deadlift',
  'leg-press': 'leg_extension',
  'bicep-curl': 'barbell_curl',
  'tricep-pushdown': 'cable_tricep_pushdown',
  dumbbell_bench_press: 'flat_dumbbell_press',
  dumbbell_shoulder_press: 'seated_dumbbell_shoulder_press',
  single_arm_dumbbell_row: 'single_arm_db_row',
}

export const getExerciseById = (id: string): ExerciseItem | undefined => {
  const mappedId = LEGACY_ID_MAP[id] ?? id
  return CATALOG_BY_ID.get(mappedId)
}

export const resolveExercise = (
  identity: { id: string; name?: string; primaryMuscle?: string; category?: string; equipmentType?: EquipmentType },
): ExerciseItem => {
  const exact = getExerciseById(identity.id)
  if (exact) return exact

  const normalized = (identity.name ?? '').toLowerCase().trim()
  const byName = EXERCISE_CATALOG.find((item) => item.name.toLowerCase() === normalized)
  if (byName) return byName

  return {
    id: identity.id,
    animationId: undefined as ExerciseAnimationId | undefined,
    name: identity.name ?? identity.id,
    primaryMuscle: identity.primaryMuscle ?? 'General',
    secondaryMuscles: [],
    equipment: identity.equipmentType === 'dumbbell' ? 'Dumbbell' : 'Barbell',
    equipmentType: identity.equipmentType ?? 'barbell',
    category: identity.category ?? 'Push',
    instructions: [],
  }
}
