import { ANIMATOR_EXERCISE_CATALOG } from '../lib/exerciseCatalog'

export function useExerciseCatalog() {
  return {
    exercises: ANIMATOR_EXERCISE_CATALOG,
    hasMore: false,
    isLoading: false,
    isCatalogReady: true,
    error: '',
    loadAll: async () => {},
  }
}
