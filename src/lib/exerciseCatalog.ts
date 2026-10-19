import AsyncStorage from '@react-native-async-storage/async-storage'
import { ExerciseLibraryItem } from '../types'

const CATALOG_URL = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json'
const IMAGE_BASE_URL = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'
const CACHE_KEY = 'liftlog-exercise-catalog-v3'

type FreeExerciseDbItem = {
  id: string
  name: string
  equipment: string | null
  primaryMuscles: string[]
  secondaryMuscles: string[]
  instructions: string[]
  category: string
  images: string[]
}

export type ExerciseCatalogCache = {
  exercises: ExerciseLibraryItem[]
  updatedAt: string
}

const titleCase = (value: string) => value.replace(/\b\w/g, (letter) => letter.toUpperCase())

const fromDatasetItem = (item: FreeExerciseDbItem): ExerciseLibraryItem => {
  const primaryMuscles = item.primaryMuscles ?? []
  const bodyParts = primaryMuscles
  return {
    id: item.id,
    name: titleCase(item.name),
    primaryMuscle: titleCase(primaryMuscles[0] ?? 'General'),
    equipment: item.equipment ? titleCase(item.equipment) : 'Not specified',
    category: titleCase(item.category || 'Other'),
    imageUrl: item.images?.[0] ? `${IMAGE_BASE_URL}${item.images[0]}` : undefined,
    targetMuscles: primaryMuscles,
    secondaryMuscles: item.secondaryMuscles ?? [],
    bodyParts,
    instructions: item.instructions ?? [],
  }
}

export const mergeExerciseCatalog = (
  current: ExerciseLibraryItem[],
  incoming: ExerciseLibraryItem[],
) => {
  const merged = [...current]
  const indexById = new Map(merged.map((exercise, index) => [exercise.id, index]))

  for (const exercise of incoming) {
    const existingIndex = indexById.get(exercise.id)
    if (existingIndex === undefined) {
      indexById.set(exercise.id, merged.length)
      merged.push(exercise)
    } else {
      merged[existingIndex] = { ...merged[existingIndex], ...exercise }
    }
  }

  return merged
}

const normalizeExerciseName = (name: string) => name
  .toLowerCase()
  .replace(/dumbell/g, 'dumbbell')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim()

const hasDetails = (exercise: ExerciseLibraryItem) => Boolean(
  exercise.imageUrl || exercise.instructions?.length || exercise.targetMuscles?.length,
)

export const resolveExerciseDetails = (
  exercises: ExerciseLibraryItem[],
  identity: Pick<ExerciseLibraryItem, 'id' | 'name' | 'primaryMuscle' | 'category'>,
): ExerciseLibraryItem => {
  const normalizedName = normalizeExerciseName(identity.name)
  const exactId = exercises.find((exercise) => exercise.id === identity.id)
  const exactName = exercises.find((exercise) => normalizeExerciseName(exercise.name) === normalizedName)
  let match = [exactId, exactName].find((exercise) => exercise && hasDetails(exercise))

  if (!match) {
    const source = exactId ?? exactName
    const sourceEquipment = new Set(normalizeExerciseName(source?.equipment ?? '').split(' ').filter(Boolean))
    const sourceWords = new Set(normalizedName.split(' ').filter(Boolean))
    let bestScore = 0.45

    for (const exercise of exercises) {
      if (!hasDetails(exercise)) continue
      const words = new Set(normalizeExerciseName(exercise.name).split(' ').filter(Boolean))
      const overlap = [...sourceWords].filter((word) => words.has(word)).length
      const union = new Set([...sourceWords, ...words]).size
      let score = union ? overlap / union : 0
      const candidateEquipment = normalizeExerciseName(exercise.equipment)
      if ([...sourceEquipment].some((word) => candidateEquipment.includes(word))) score += 0.15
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

export const fetchExerciseCatalog = async (): Promise<ExerciseLibraryItem[]> => {
  const response = await fetch(CATALOG_URL)
  if (!response.ok) throw new Error(`Exercise catalog request failed (${response.status}).`)

  const payload = await response.json() as FreeExerciseDbItem[]
  if (!Array.isArray(payload)) throw new Error('Exercise catalog returned an unexpected response.')
  return payload.map(fromDatasetItem).filter((exercise) => exercise.id && exercise.name)
}

export const readExerciseCatalogCache = async (): Promise<ExerciseCatalogCache | null> => {
  try {
    const value = await AsyncStorage.getItem(CACHE_KEY)
    if (!value) return null
    const parsed = JSON.parse(value) as ExerciseCatalogCache
    if (!Array.isArray(parsed.exercises) || typeof parsed.updatedAt !== 'string') return null
    return parsed
  } catch {
    return null
  }
}

export const saveExerciseCatalogCache = async (cache: ExerciseCatalogCache) => {
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cache))
}
