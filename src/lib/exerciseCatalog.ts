import {
  BARBELL_EXERCISE_LIST,
  CABLE_EXERCISE_LIST,
  CABLE_MUSCLE_LABELS,
  MACHINE_EXERCISE_LIST,
  type CableMuscleGroup,
  type ExerciseAnimationId,
  type MachineLoadType,
} from '@liftlog/exercise-animations'
import { ExerciseLibraryItem } from '../types'

const formatMuscle = (muscle: CableMuscleGroup) => CABLE_MUSCLE_LABELS[muscle] ?? muscle

const formatMachineEquipment = (loadType: MachineLoadType) => {
  if (loadType === 'plate_loaded') return 'Plate-Loaded Machine'
  if (loadType === 'barbell') return 'Barbell'
  return 'Cable Stack Machine'
}

const buildAnimatorExerciseCatalog = (): ExerciseLibraryItem[] => {
  const barbellItems: ExerciseLibraryItem[] = BARBELL_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    equipment: 'Barbell',
    category: exercise.category,
    targetMuscles: exercise.primaryMuscles.map(formatMuscle),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    bodyParts: [exercise.category],
    instructions: [
      `${exercise.phaseLabels.bottom}: ${exercise.formCues.bottom}`,
      `${exercise.phaseLabels.top}: ${exercise.formCues.top}`,
      `Bar path: ${exercise.barPathSummary}`,
    ],
  }))

  const cableItems: ExerciseLibraryItem[] = CABLE_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    equipment: 'Cable',
    category: exercise.category,
    targetMuscles: exercise.primaryMuscles.map(formatMuscle),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    bodyParts: [exercise.category],
    instructions: [
      `${exercise.phaseLabels.stretch}: ${exercise.formCues.stretch}`,
      `${exercise.phaseLabels.peak}: ${exercise.formCues.peak}`,
      `Pull path: ${exercise.pullPathSummary}`,
    ],
  }))

  const machineItems: ExerciseLibraryItem[] = MACHINE_EXERCISE_LIST.map((exercise) => ({
    id: exercise.id,
    animationId: exercise.id,
    name: exercise.name,
    primaryMuscle: formatMuscle(exercise.primaryMuscles[0]),
    equipment: formatMachineEquipment(exercise.loadType),
    category: exercise.category,
    targetMuscles: exercise.primaryMuscles.map(formatMuscle),
    secondaryMuscles: exercise.secondaryMuscles.map(formatMuscle),
    bodyParts: [exercise.category],
    instructions: [
      `${exercise.phaseLabels.bottom}: ${exercise.formCues.bottom}`,
      `${exercise.phaseLabels.top}: ${exercise.formCues.top}`,
      `Path: ${exercise.pathSummary}`,
    ],
  }))

  return [...barbellItems, ...cableItems, ...machineItems]
}

export const ANIMATOR_EXERCISE_CATALOG: ExerciseLibraryItem[] = buildAnimatorExerciseCatalog()

const LEGACY_ID_TO_ANIMATION: Record<string, ExerciseAnimationId> = {
  'bench-press': 'barbell_bench_press',
  'incline-dumbbell-press': 'incline_bench_press',
  'shoulder-press': 'overhead_press',
  'seated-row': 'plate_loaded_row',
  'lat-pulldown': 'lat_pulldown',
  'back-squat': 'barbell_back_squat',
  'romanian-deadlift': 'barbell_deadlift',
  'leg-press': 'leg_extension',
  'bicep-curl': 'barbell_curl',
  'tricep-pushdown': 'cable_tricep_pushdown',
}

const normalizeExerciseName = (name: string) =>
  name
    .toLowerCase()
    .replace(/dumbell/g, 'dumbbell')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const hasDetails = (exercise: ExerciseLibraryItem) =>
  Boolean(exercise.animationId || exercise.imageUrl || exercise.instructions?.length || exercise.targetMuscles?.length)

export const resolveExerciseDetails = (
  exercises: ExerciseLibraryItem[],
  identity: Pick<ExerciseLibraryItem, 'id' | 'name' | 'primaryMuscle' | 'category'>,
): ExerciseLibraryItem => {
  const normalizedName = normalizeExerciseName(identity.name)
  const legacyMappedId = LEGACY_ID_TO_ANIMATION[identity.id]
  const exactId = exercises.find((exercise) => exercise.id === identity.id || (legacyMappedId && exercise.id === legacyMappedId))
  const exactName = exercises.find((exercise) => normalizeExerciseName(exercise.name) === normalizedName)
  let match = [exactId, exactName].find((exercise) => exercise && hasDetails(exercise))

  if (!match) {
    const sourceWords = new Set(normalizedName.split(' ').filter(Boolean))
    let bestScore = 0.35

    for (const exercise of exercises) {
      if (!hasDetails(exercise)) continue
      const words = new Set(normalizeExerciseName(exercise.name).split(' ').filter(Boolean))
      const overlap = [...sourceWords].filter((word) => words.has(word)).length
      const union = new Set([...sourceWords, ...words]).size
      const score = union ? overlap / union : 0
      if (score > bestScore) {
        bestScore = score
        match = exercise
      }
    }
  }

  return {
    ...(match ?? exactId ?? exactName),
    id: identity.id,
    name: identity.name,
    primaryMuscle: match?.primaryMuscle || identity.primaryMuscle,
    category: match?.category || identity.category,
    equipment: match?.equipment || exactId?.equipment || exactName?.equipment || 'Not specified',
  }
}
