import { EXERCISE_CATALOG } from './catalog'
import { CompletedExercise, CompletedSession, EquipmentType } from './types'

const parseCsvRows = (csvText: string): string[][] => {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  const text = csvText.replace(/^\uFEFF/, '')

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    const next = text[i + 1]

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"'
        i += 1
      } else if (char === '"') {
        inQuotes = false
      } else {
        field += char
      }
      continue
    }

    if (char === '"') {
      inQuotes = true
    } else if (char === ',') {
      row.push(field.trim())
      field = ''
    } else if (char === '\r' && next === '\n') {
      row.push(field.trim())
      if (row.some((cell) => cell.length > 0)) rows.push(row)
      row = []
      field = ''
      i += 1
    } else if (char === '\n' || char === '\r') {
      row.push(field.trim())
      if (row.some((cell) => cell.length > 0)) rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim())
    if (row.some((cell) => cell.length > 0)) rows.push(row)
  }

  return rows
}

const parseHevyTimestamp = (raw: string): Date | null => {
  if (!raw) return null
  const direct = new Date(raw)
  if (!Number.isNaN(direct.getTime())) return direct

  // Hevy format: "28 Dec 2026, 18:20"
  const cleaned = raw.replace(/,/g, '')
  const fallback = new Date(cleaned)
  if (!Number.isNaN(fallback.getTime())) return fallback

  return null
}

const detectEquipmentFromName = (name: string): EquipmentType => {
  const lower = name.toLowerCase()
  if (lower.includes('dumbbell') || lower.includes('(db)') || lower.includes(' db ')) return 'dumbbell'
  if (lower.includes('cable') || lower.includes('pulldown') || lower.includes('pushdown')) return 'cable'
  if (lower.includes('machine') || lower.includes('leg extension') || lower.includes('leg curl') || lower.includes('smith')) return 'machine'
  if (lower.includes('pull up') || lower.includes('pull-up') || lower.includes('dip') || lower.includes('bodyweight')) return 'bodyweight'
  return 'barbell'
}

const normalizeTokens = (value: string) =>
  value
    .toLowerCase()
    .replace(/dumbbells?/g, 'dumbbell')
    .replace(/triceps/g, 'tricep')
    .replace(/biceps/g, 'bicep')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const HEVY_ALIAS_MAP: Record<string, string> = {
  'bench press barbell': 'barbell_bench_press',
  'incline bench press barbell': 'incline_bench_press',
  'close grip bench press barbell': 'close_grip_bench',
  'overhead press barbell': 'overhead_press',
  'squat barbell': 'barbell_back_squat',
  'deadlift barbell': 'barbell_deadlift',
  'bent over row barbell': 'barbell_row',
  'bicep curl barbell': 'barbell_curl',
  'bench press dumbbell': 'flat_dumbbell_press',
  'incline bench press dumbbell': 'incline_dumbbell_press',
  'shoulder press dumbbell': 'seated_dumbbell_shoulder_press',
  'seated shoulder press dumbbell': 'seated_dumbbell_shoulder_press',
  'lateral raise dumbbell': 'dumbbell_lateral_raise',
  'bicep curl dumbbell': 'dumbbell_bicep_curl',
  'hammer curl dumbbell': 'dumbbell_hammer_curl',
  'incline curl dumbbell': 'incline_dumbbell_curl',
  'tricep extension dumbbell': 'overhead_db_tricep_ext',
  'tricep kickback dumbbell': 'dumbbell_tricep_kickback',
  'bent over one arm row dumbbell': 'single_arm_db_row',
  'dumbbell row': 'single_arm_db_row',
  'chest fly cable': 'cable_chest_fly',
  'tricep pushdown': 'cable_tricep_pushdown',
  'tricep pushdown cable': 'cable_tricep_pushdown',
  'tricep rope pushdown': 'cable_tricep_pushdown',
  'face pull': 'cable_face_pull',
  'face pull cable': 'cable_face_pull',
  'lat pulldown cable': 'lat_pulldown',
  'lat pulldown': 'lat_pulldown',
  'leg extension machine': 'leg_extension',
  'leg extension': 'leg_extension',
  'lying leg curl machine': 'leg_curl',
  'seated leg curl machine': 'leg_curl',
  'hip thrust barbell': 'barbell_hip_thrust',
  'pull up': 'bodyweight_pullup',
  'pull up assisted': 'assisted_pullup',
  'pull up weighted': 'weighted_pullup',
  'chest dip': 'bodyweight_dip',
  'chest dip assisted': 'assisted_dip',
  'chest dip weighted': 'weighted_dip',
}

const matchCatalogExercise = (exerciseTitle: string) => {
  const normalized = normalizeTokens(exerciseTitle)
  const aliasId = HEVY_ALIAS_MAP[normalized]
  if (aliasId) {
    const found = EXERCISE_CATALOG.find((e) => e.id === aliasId)
    if (found) return found
  }

  const exact = EXERCISE_CATALOG.find((e) => normalizeTokens(e.name) === normalized)
  if (exact) return exact

  const sourceWords = new Set(normalized.split(' ').filter(Boolean))
  let bestMatch = null
  let bestScore = 0.55

  for (const item of EXERCISE_CATALOG) {
    const words = new Set(normalizeTokens(item.name).split(' ').filter(Boolean))
    const overlap = [...sourceWords].filter((w) => words.has(w)).length
    const union = new Set([...sourceWords, ...words]).size
    const score = union > 0 ? overlap / union : 0
    if (score > bestScore) {
      bestScore = score
      bestMatch = item
    }
  }

  return bestMatch
}

export type CsvImportResult = {
  sessions: CompletedSession[]
  totalExercises: number
  totalSets: number
  skippedRows: number
}

export const parseHevyCsv = (csvText: string): CsvImportResult => {
  const rows = parseCsvRows(csvText)
  if (rows.length < 2) {
    throw new Error('CSV appears empty. Make sure it includes a header row and workout rows.')
  }

  const headers = rows[0].map((h) => h.toLowerCase().trim())
  const col = (names: string[]) => {
    for (const name of names) {
      const idx = headers.indexOf(name)
      if (idx !== -1) return idx
    }
    return -1
  }

  const idxTitle = col(['title', 'workout_title', 'workout', 'routine'])
  const idxStart = col(['start_time', 'date', 'started_at'])
  const idxEnd = col(['end_time', 'finished_at'])
  const idxDesc = col(['description', 'notes', 'workout_notes'])
  const idxExercise = col(['exercise_title', 'exercise', 'exercise_name'])
  const idxWeightKg = col(['weight_kgs', 'weight_kg', 'weight'])
  const idxWeightLbs = col(['weight_lbs'])
  const idxReps = col(['reps', 'rep_count'])

  if (idxExercise === -1 || idxStart === -1) {
    throw new Error(
      'Unrecognized CSV format. Expected Hevy columns like "title", "start_time", "exercise_title", "weight_kgs", and "reps".',
    )
  }

  const sessionMap = new Map<
    string,
    {
      id: string
      title: string
      startedAt: string
      finishedAt: string
      durationMinutes: number
      notes: string
      exercises: Map<string, CompletedExercise>
    }
  >()

  let skippedRows = 0
  let totalSets = 0

  for (let i = 1; i < rows.length; i += 1) {
    const r = rows[i]
    const exerciseTitle = r[idxExercise] ?? ''
    const startRaw = r[idxStart] ?? ''
    const startDate = parseHevyTimestamp(startRaw)

    if (!exerciseTitle || !startDate) {
      skippedRows += 1
      continue
    }

    const title = (idxTitle !== -1 ? r[idxTitle] : '') || 'Imported Workout'
    const endDate = idxEnd !== -1 ? parseHevyTimestamp(r[idxEnd] ?? '') : null
    const startedAt = startDate.toISOString()
    const finishedAt = endDate ? endDate.toISOString() : new Date(startDate.getTime() + 45 * 60_000).toISOString()
    const durationMinutes = Math.max(
      1,
      Math.round((new Date(finishedAt).getTime() - startDate.getTime()) / 60_000),
    )

    const sessionKey = `${startedAt}__${title.toLowerCase()}`
    let bucket = sessionMap.get(sessionKey)
    if (!bucket) {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)
      bucket = {
        id: `hevy-${startDate.getTime()}-${slug}`,
        title,
        startedAt,
        finishedAt,
        durationMinutes,
        notes: idxDesc !== -1 ? r[idxDesc] ?? '' : '',
        exercises: new Map(),
      }
      sessionMap.set(sessionKey, bucket)
    }

    const kgRaw = idxWeightKg !== -1 ? Number(r[idxWeightKg]) : NaN
    const lbsRaw = idxWeightLbs !== -1 ? Number(r[idxWeightLbs]) : NaN
    const weight = Number.isFinite(kgRaw) && kgRaw >= 0
      ? Math.round(kgRaw * 100) / 100
      : Number.isFinite(lbsRaw) && lbsRaw > 0
        ? Math.round(lbsRaw * 0.45359237 * 10) / 10
        : 0

    const repsRaw = idxReps !== -1 ? Number(r[idxReps]) : 0
    const reps = Number.isFinite(repsRaw) && repsRaw >= 0 ? Math.round(repsRaw) : 0

    const matched = matchCatalogExercise(exerciseTitle)
    const exId = matched?.id ?? exerciseTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_')
    let exEntry = bucket.exercises.get(exerciseTitle)
    if (!exEntry) {
      exEntry = {
        id: `${bucket.id}-ex-${bucket.exercises.size + 1}`,
        exerciseId: exId,
        name: matched?.name ?? exerciseTitle,
        primaryMuscle: matched?.primaryMuscle ?? 'General',
        category: matched?.category ?? 'Push',
        equipmentType: matched?.equipmentType ?? detectEquipmentFromName(exerciseTitle),
        sets: [],
      }
      bucket.exercises.set(exerciseTitle, exEntry)
    }

    exEntry.sets.push({
      id: `${exEntry.id}-s-${exEntry.sets.length + 1}`,
      weight,
      reps,
      completed: true,
    })
    totalSets += 1
  }

  const sessions: CompletedSession[] = Array.from(sessionMap.values())
    .map((b) => ({
      id: b.id,
      routineId: 'hevy-import',
      routineName: b.title,
      routineColor: '#C8FF00',
      startedAt: b.startedAt,
      finishedAt: b.finishedAt,
      durationMinutes: b.durationMinutes,
      notes: b.notes,
      exercises: Array.from(b.exercises.values()),
    }))
    .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())

  const totalExercises = sessions.reduce((sum, s) => sum + s.exercises.length, 0)

  if (sessions.length === 0) {
    throw new Error('No valid workouts were found in this CSV file.')
  }

  return { sessions, totalExercises, totalSets, skippedRows }
}
