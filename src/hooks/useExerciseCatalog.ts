import { useEffect, useRef, useState } from 'react'
import {
  ExerciseCatalogCache,
  fetchExerciseCatalog,
  mergeExerciseCatalog,
  readExerciseCatalogCache,
  saveExerciseCatalogCache,
} from '../lib/exerciseCatalog'
import { ExerciseLibraryItem } from '../types'

export function useExerciseCatalog() {
  const [exercises, setExercises] = useState<ExerciseLibraryItem[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [isCatalogReady, setIsCatalogReady] = useState(false)
  const [error, setError] = useState('')
  const exercisesRef = useRef<ExerciseLibraryItem[]>([])
  const hasMoreRef = useRef(true)
  const loadingRef = useRef(false)

  const loadAll = async () => {
    if (loadingRef.current || !hasMoreRef.current) return
    loadingRef.current = true
    setIsLoading(true)
    setError('')
    try {
      const fetchedExercises = await fetchExerciseCatalog()
      if (fetchedExercises.length === 0) throw new Error('Exercise catalog was empty.')
      const nextExercises = mergeExerciseCatalog(exercisesRef.current, fetchedExercises)
      const cache: ExerciseCatalogCache = { exercises: nextExercises, updatedAt: new Date().toISOString() }
      exercisesRef.current = nextExercises
      setExercises(nextExercises)
      await saveExerciseCatalogCache(cache)
      hasMoreRef.current = false
      setHasMore(false)
      setIsCatalogReady(true)
    } catch {
      setError('Could not refresh the exercise library. Check your connection and try again.')
      setIsCatalogReady(true)
    } finally {
      loadingRef.current = false
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isMounted = true
    void readExerciseCatalogCache().then((cache) => {
      if (!isMounted) return
      if (cache) {
        const cachedExercises = cache.exercises
        exercisesRef.current = cachedExercises
        hasMoreRef.current = true
        setExercises(cachedExercises)
        setHasMore(true)
        setIsCatalogReady(true)
      }
      void loadAll()
    })
    return () => { isMounted = false }
  }, [])

  return { exercises, hasMore, isLoading, isCatalogReady, error, loadAll }
}
