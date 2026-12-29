import { CompletedSession, Goal, Routine } from '../domain/types'
import { supabase } from './supabaseClient'

export type CloudUser = {
  id: string
  email: string
}

export const ensureCloudUser = async (rawEmail: string): Promise<CloudUser> => {
  if (!supabase) throw new Error('Supabase is not configured.')
  const email = rawEmail.trim().toLowerCase()
  if (!email || !email.includes('@')) {
    throw new Error('Please enter a valid email address.')
  }

  const { data, error } = await supabase
    .from('users')
    .upsert({ email }, { onConflict: 'email' })
    .select('id, email')
    .single()

  if (error || !data) {
    throw new Error(error?.message || 'Could not save user email in Supabase.')
  }

  return { id: data.id as string, email: data.email as string }
}

export const pullCloudData = async (
  userId: string,
): Promise<{ routines: Routine[]; goals: Goal[]; sessions: CompletedSession[] }> => {
  if (!supabase) throw new Error('Supabase is not configured.')

  const [routinesRes, goalsRes, historyRes] = await Promise.all([
    supabase
      .from('routines')
      .select('id, client_id, name, color, description, exercises')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false }),
    supabase
      .from('goals')
      .select('id, client_id, title, target_exercise_id, target_weight_kg, metric_mode, linked_exercises, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
    supabase
      .from('workout_history')
      .select('id, client_id, routine_name, routine_color, started_at, finished_at, duration_minutes, notes, exercises')
      .eq('user_id', userId)
      .order('started_at', { ascending: false }),
  ])

  if (routinesRes.error) throw new Error(routinesRes.error.message)
  if (goalsRes.error) throw new Error(goalsRes.error.message)
  if (historyRes.error) throw new Error(historyRes.error.message)

  const routines: Routine[] = (routinesRes.data ?? []).map((row) => ({
    id: (row.client_id as string) || (row.id as string),
    name: row.name as string,
    color: (row.color as string) || '#C8FF00',
    description: (row.description as string) || '',
    exercises: Array.isArray(row.exercises) ? row.exercises : [],
  }))

  const goals: Goal[] = (goalsRes.data ?? []).map((row) => ({
    id: (row.client_id as string) || (row.id as string),
    title: row.title as string,
    targetExerciseId: row.target_exercise_id as string,
    targetWeightKg: Number(row.target_weight_kg) || 100,
    metricMode: row.metric_mode === 'estimated_1rm' ? 'estimated_1rm' : 'max_weight',
    linkedExercises: Array.isArray(row.linked_exercises) ? row.linked_exercises : [],
    createdAt: (row.created_at as string) || new Date().toISOString(),
  }))

  const sessions: CompletedSession[] = (historyRes.data ?? []).map((row) => ({
    id: (row.client_id as string) || (row.id as string),
    routineId: 'cloud',
    routineName: row.routine_name as string,
    routineColor: (row.routine_color as string) || '#C8FF00',
    startedAt: row.started_at as string,
    finishedAt: row.finished_at as string,
    durationMinutes: Number(row.duration_minutes) || 1,
    notes: (row.notes as string) || '',
    exercises: Array.isArray(row.exercises) ? row.exercises : [],
  }))

  return { routines, goals, sessions }
}

export const pushRoutineToCloud = async (userId: string, routine: Routine) => {
  if (!supabase) return
  const { error } = await supabase.from('routines').upsert(
    {
      user_id: userId,
      client_id: routine.id,
      name: routine.name,
      color: routine.color,
      description: routine.description,
      exercises: routine.exercises,
    },
    { onConflict: 'user_id,client_id' },
  )
  if (error) throw new Error(error.message)
}

export const deleteRoutineFromCloud = async (userId: string, routineId: string) => {
  if (!supabase) return
  const { error } = await supabase
    .from('routines')
    .delete()
    .eq('user_id', userId)
    .eq('client_id', routineId)
  if (error) throw new Error(error.message)
}

export const pushGoalToCloud = async (userId: string, goal: Goal) => {
  if (!supabase) return
  const { error } = await supabase.from('goals').upsert(
    {
      user_id: userId,
      client_id: goal.id,
      title: goal.title,
      target_exercise_id: goal.targetExerciseId,
      target_weight_kg: goal.targetWeightKg,
      metric_mode: goal.metricMode,
      linked_exercises: goal.linkedExercises,
    },
    { onConflict: 'user_id,client_id' },
  )
  if (error) throw new Error(error.message)
}

export const deleteGoalFromCloud = async (userId: string, goalId: string) => {
  if (!supabase) return
  const { error } = await supabase
    .from('goals')
    .delete()
    .eq('user_id', userId)
    .eq('client_id', goalId)
  if (error) throw new Error(error.message)
}

export const pushSessionToCloud = async (userId: string, session: CompletedSession) => {
  if (!supabase) return
  const { error } = await supabase.from('workout_history').upsert(
    {
      user_id: userId,
      client_id: session.id,
      routine_name: session.routineName,
      routine_color: session.routineColor || '#C8FF00',
      started_at: session.startedAt,
      finished_at: session.finishedAt,
      duration_minutes: Math.max(1, Math.round(session.durationMinutes || 1)),
      notes: session.notes || '',
      exercises: session.exercises,
    },
    { onConflict: 'user_id,client_id' },
  )
  if (error) throw new Error(error.message)
}

export const pushSessionsBatchToCloud = async (userId: string, sessions: CompletedSession[]) => {
  if (!supabase || sessions.length === 0) return
  const rows = sessions.map((session) => ({
    user_id: userId,
    client_id: session.id,
    routine_name: session.routineName,
    routine_color: session.routineColor || '#C8FF00',
    started_at: session.startedAt,
    finished_at: session.finishedAt,
    duration_minutes: Math.max(1, Math.round(session.durationMinutes || 1)),
    notes: session.notes || '',
    exercises: session.exercises,
  }))

  // Chunk into batches of 50 to keep payloads crisp
  for (let i = 0; i < rows.length; i += 50) {
    const chunk = rows.slice(i, i + 50)
    const { error } = await supabase
      .from('workout_history')
      .upsert(chunk, { onConflict: 'user_id,client_id' })
    if (error) throw new Error(error.message)
  }
}

export const deleteSessionFromCloud = async (userId: string, sessionId: string) => {
  if (!supabase) return
  const { error } = await supabase
    .from('workout_history')
    .delete()
    .eq('user_id', userId)
    .eq('client_id', sessionId)
  if (error) throw new Error(error.message)
}

export const pushAllToCloud = async (
  userId: string,
  payload: { routines: Routine[]; goals: Goal[]; sessions: CompletedSession[] },
) => {
  await Promise.all([
    ...payload.routines.map((r) => pushRoutineToCloud(userId, r)),
    ...payload.goals.map((g) => pushGoalToCloud(userId, g)),
    pushSessionsBatchToCloud(userId, payload.sessions),
  ])
}
