import { CompletedSession, Goal, GoalExerciseRole, GoalMetricMode } from './types'
import { calculateE1RM, formatShortDate } from './workout'

export type TrendPoint = {
  dateIso: string
  label: string
  value: number
  bestWeight: number
  bestReps: number
}

export type LinkedExerciseTrend = {
  exerciseId: string
  role: GoalExerciseRole
  points: TrendPoint[]
  latestValue: number
  bestValue: number
  delta: number
}

export type GoalProgressSummary = {
  goal: Goal
  currentBest: number
  latestValue: number
  remainingKg: number
  progressPercent: number
  deltaSinceStart: number
  targetPoints: TrendPoint[]
  primaryTrends: LinkedExerciseTrend[]
  accessoryTrends: LinkedExerciseTrend[]
}

export const getExerciseTrend = (
  sessions: CompletedSession[],
  exerciseId: string,
  metricMode: GoalMetricMode,
): TrendPoint[] => {
  const chronological = [...sessions].sort(
    (a, b) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime(),
  )

  const points: TrendPoint[] = []

  for (const session of chronological) {
    const matchingExercises = session.exercises.filter((ex) => ex.exerciseId === exerciseId)
    if (!matchingExercises.length) continue

    let bestMetric = 0
    let bestWeight = 0
    let bestReps = 0

    for (const ex of matchingExercises) {
      for (const set of ex.sets) {
        if (set.weight <= 0 && set.reps <= 0) continue
        const metric =
          metricMode === 'estimated_1rm' ? calculateE1RM(set.weight, set.reps) : set.weight
        if (metric > bestMetric) {
          bestMetric = metric
          bestWeight = set.weight
          bestReps = set.reps
        }
      }
    }

    if (bestMetric > 0) {
      points.push({
        dateIso: session.startedAt,
        label: formatShortDate(session.startedAt),
        value: Math.round(bestMetric * 10) / 10,
        bestWeight,
        bestReps,
      })
    }
  }

  return points
}

export type ExerciseHistoryEntry = {
  sessionId: string
  routineName: string
  dateIso: string
  dateLabel: string
  topWeight: number
  bestRepsAtTop: number
  sets: Array<{ id: string; weight: number; reps: number }>
  isPrSession: boolean
}

export type ExerciseHistorySummary = {
  prWeight: number | null
  prReps: number
  entries: ExerciseHistoryEntry[]
}

export const getExerciseHistorySummary = (
  sessions: CompletedSession[],
  exerciseId: string,
): ExerciseHistorySummary => {
  const newestFirst = [...sessions].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
  )

  const rawEntries: Array<Omit<ExerciseHistoryEntry, 'isPrSession'>> = []
  let prWeight = 0
  let prReps = 0

  for (const session of newestFirst) {
    const matching = session.exercises.filter((ex) => ex.exerciseId === exerciseId)
    if (!matching.length) continue
    const sets = matching.flatMap((ex) =>
      ex.sets.map((s) => ({ id: s.id, weight: s.weight, reps: s.reps })),
    )
    if (!sets.length) continue

    let sessionTopWeight = 0
    let sessionBestReps = 0
    for (const s of sets) {
      if (s.weight > sessionTopWeight || (s.weight === sessionTopWeight && s.reps > sessionBestReps)) {
        sessionTopWeight = s.weight
        sessionBestReps = s.reps
      }
      if (s.weight > prWeight || (s.weight === prWeight && s.reps > prReps)) {
        prWeight = s.weight
        prReps = s.reps
      }
    }

    rawEntries.push({
      sessionId: session.id,
      routineName: session.routineName,
      dateIso: session.startedAt,
      dateLabel: formatShortDate(session.startedAt),
      topWeight: sessionTopWeight,
      bestRepsAtTop: sessionBestReps,
      sets,
    })
  }

  return {
    prWeight: prWeight > 0 ? prWeight : null,
    prReps,
    entries: rawEntries.map((entry) => ({
      ...entry,
      isPrSession: prWeight > 0 && entry.topWeight === prWeight,
    })),
  }
}

export type SessionPrBadge = {
  exerciseId: string
  exerciseName: string
  kind: 'weight' | 'volume' | 'reps'
  label: string
}

/**
 * Walks sessions chronologically (oldest -> newest) and detects per-session PRs:
 * - Highest weight moved for an exercise
 * - Highest total volume (sum of weight * reps) for an exercise
 * - Highest reps performed for an exercise
 */
export const computeSessionPrMap = (
  sessions: CompletedSession[],
): Map<string, SessionPrBadge[]> => {
  const chronological = [...sessions].sort(
    (a, b) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime(),
  )

  const bestWeightByEx = new Map<string, number>()
  const bestVolumeByEx = new Map<string, number>()
  const bestRepsByEx = new Map<string, number>()
  const prMap = new Map<string, SessionPrBadge[]>()

  for (const session of chronological) {
    const badges: SessionPrBadge[] = []

    for (const ex of session.exercises) {
      if (!ex.sets.length) continue
      const maxWeight = ex.sets.reduce((m, s) => Math.max(m, s.weight), 0)
      const totalVolume = ex.sets.reduce((sum, s) => sum + s.weight * s.reps, 0)
      const maxReps = ex.sets.reduce((m, s) => Math.max(m, s.reps), 0)

      const prevWeight = bestWeightByEx.get(ex.exerciseId)
      const prevVolume = bestVolumeByEx.get(ex.exerciseId)
      const prevReps = bestRepsByEx.get(ex.exerciseId)

      const shortName = ex.name
        .replace(/^Barbell\s+/i, '')
        .replace(/^Standing\s+/i, '')
        .replace(/^Dumbbell\s+/i, 'DB ')
        .replace(/^Incline\s+Dumbbell\s+/i, 'Incline DB ')

      // Record PRs (if this beats a previous session, or is the first logged top weight > 0)
      if (maxWeight > 0 && (prevWeight === undefined || maxWeight > prevWeight)) {
        if (prevWeight !== undefined) {
          badges.push({
            exerciseId: ex.exerciseId,
            exerciseName: ex.name,
            kind: 'weight',
            label: `${shortName} ${Number.isInteger(maxWeight) ? maxWeight : Number(maxWeight.toFixed(1))} kg`,
          })
        }
        bestWeightByEx.set(ex.exerciseId, maxWeight)
      } else if (totalVolume > 0 && prevVolume !== undefined && totalVolume > prevVolume) {
        badges.push({
          exerciseId: ex.exerciseId,
          exerciseName: ex.name,
          kind: 'volume',
          label: `${shortName} Vol PR`,
        })
      } else if (maxReps > 0 && prevReps !== undefined && maxReps > prevReps) {
        badges.push({
          exerciseId: ex.exerciseId,
          exerciseName: ex.name,
          kind: 'reps',
          label: `${shortName} ${maxReps} reps PR`,
        })
      }

      if (prevVolume === undefined || totalVolume > prevVolume) {
        bestVolumeByEx.set(ex.exerciseId, totalVolume)
      }
      if (prevReps === undefined || maxReps > prevReps) {
        bestRepsByEx.set(ex.exerciseId, maxReps)
      }
    }

    prMap.set(session.id, badges)
  }

  return prMap
}

export const computeGoalProgress = (
  goal: Goal,
  sessions: CompletedSession[],
): GoalProgressSummary => {
  const targetPoints = getExerciseTrend(sessions, goal.targetExerciseId, goal.metricMode)
  const currentBest = targetPoints.reduce((max, point) => Math.max(max, point.value), 0)
  const latestValue = targetPoints.length ? targetPoints[targetPoints.length - 1].value : 0
  const firstValue = targetPoints.length ? targetPoints[0].value : 0
  const deltaSinceStart = Math.round((latestValue - firstValue) * 10) / 10
  const remainingKg = Math.max(0, Math.round((goal.targetWeightKg - currentBest) * 10) / 10)
  const progressPercent =
    goal.targetWeightKg > 0 ? Math.min(100, Math.round((currentBest / goal.targetWeightKg) * 100)) : 0

  const buildLinked = (role: GoalExerciseRole): LinkedExerciseTrend[] =>
    goal.linkedExercises
      .filter((link) => link.role === role)
      .map((link) => {
        const points = getExerciseTrend(sessions, link.exerciseId, goal.metricMode)
        const latest = points.length ? points[points.length - 1].value : 0
        const first = points.length ? points[0].value : 0
        const best = points.reduce((max, p) => Math.max(max, p.value), 0)
        return {
          exerciseId: link.exerciseId,
          role,
          points,
          latestValue: latest,
          bestValue: best,
          delta: Math.round((latest - first) * 10) / 10,
        }
      })

  return {
    goal,
    currentBest,
    latestValue,
    remainingKg,
    progressPercent,
    deltaSinceStart,
    targetPoints,
    primaryTrends: buildLinked('primary'),
    accessoryTrends: buildLinked('accessory'),
  }
}
