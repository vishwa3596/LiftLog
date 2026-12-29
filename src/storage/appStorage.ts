import AsyncStorage from '@react-native-async-storage/async-storage'
import { AppState, CompletedSession, Goal, Routine } from '../domain/types'

const STORAGE_KEY = 'liftlog-pwa-state-v2'

const daysAgoIso = (daysAgo: number, hour = 18, minute = 0) => {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

export const createInitialAppState = (): AppState => {
  const routines: Routine[] = [
    {
      id: 'routine-push-power',
      name: 'Push Strength',
      color: '#38BDF8',
      description: 'Bench progression with dumbbell incline and cable chest & tricep accessories.',
      exercises: [
        {
          id: 're-bench',
          exerciseId: 'barbell_bench_press',
          name: 'Barbell Bench Press',
          primaryMuscle: 'Pectorals',
          category: 'Push',
          equipmentType: 'barbell',
          repMode: 'reps',
          sets: [
            { id: 'rs-b1', targetWeight: 80, targetReps: 5 },
            { id: 'rs-b2', targetWeight: 82.5, targetReps: 5 },
            { id: 'rs-b3', targetWeight: 85, targetReps: 5 },
          ],
        },
        {
          id: 're-inc-db',
          exerciseId: 'incline_dumbbell_press',
          name: 'Incline Dumbbell Press',
          primaryMuscle: 'Upper Pecs',
          category: 'Push',
          equipmentType: 'dumbbell',
          repMode: 'range',
          sets: [
            { id: 'rs-i1', targetWeight: 17.5, targetReps: 10, targetRepRange: '8-10' },
            { id: 'rs-i2', targetWeight: 17.5, targetReps: 10, targetRepRange: '8-10' },
            { id: 'rs-i3', targetWeight: 20, targetReps: 8, targetRepRange: '8-10' },
          ],
        },
        {
          id: 're-fly',
          exerciseId: 'cable_chest_fly',
          name: 'Standing Cable Chest Fly',
          primaryMuscle: 'Pectorals',
          category: 'Chest',
          equipmentType: 'cable',
          repMode: 'range',
          sets: [
            { id: 'rs-f1', targetWeight: 15, targetReps: 12, targetRepRange: '12-15' },
            { id: 'rs-f2', targetWeight: 15, targetReps: 12, targetRepRange: '12-15' },
          ],
        },
        {
          id: 're-tri',
          exerciseId: 'cable_tricep_pushdown',
          name: 'Cable Tricep Pushdown',
          primaryMuscle: 'Triceps',
          category: 'Triceps',
          equipmentType: 'cable',
          repMode: 'range',
          sets: [
            { id: 'rs-t1', targetWeight: 25, targetReps: 12, targetRepRange: '10-12' },
            { id: 'rs-t2', targetWeight: 27.5, targetReps: 10, targetRepRange: '10-12' },
          ],
        },
      ],
    },
    {
      id: 'routine-pull-hypertrophy',
      name: 'Pull & Back',
      color: '#10B981',
      description: 'Vertical and horizontal pulls with bicep finish.',
      exercises: [
        {
          id: 're-lat',
          exerciseId: 'lat_pulldown',
          name: 'Cable Lat Pulldown',
          primaryMuscle: 'Lats',
          category: 'Cable Stack',
          equipmentType: 'cable',
          repMode: 'range',
          sets: [
            { id: 'rs-l1', targetWeight: 55, targetReps: 10, targetRepRange: '8-12' },
            { id: 'rs-l2', targetWeight: 60, targetReps: 10, targetRepRange: '8-12' },
            { id: 'rs-l3', targetWeight: 60, targetReps: 8, targetRepRange: '8-12' },
          ],
        },
        {
          id: 're-db-row',
          exerciseId: 'single_arm_db_row',
          name: 'Single-Arm Dumbbell Row',
          primaryMuscle: 'Lats',
          category: 'Pull',
          equipmentType: 'dumbbell',
          repMode: 'range',
          sets: [
            { id: 'rs-dr1', targetWeight: 22.5, targetReps: 10, targetRepRange: '8-12' },
            { id: 'rs-dr2', targetWeight: 25, targetReps: 10, targetRepRange: '8-12' },
          ],
        },
        {
          id: 're-curl',
          exerciseId: 'dumbbell_bicep_curl',
          name: 'Dumbbell Bicep Curl',
          primaryMuscle: 'Biceps',
          category: 'Arms',
          equipmentType: 'dumbbell',
          repMode: 'range',
          sets: [
            { id: 'rs-c1', targetWeight: 12.5, targetReps: 12, targetRepRange: '10-12' },
            { id: 'rs-c2', targetWeight: 12.5, targetReps: 10, targetRepRange: '10-12' },
          ],
        },
      ],
    },
  ]

  const sessions: CompletedSession[] = [
    {
      id: 'seed-session-1',
      routineId: 'routine-push-power',
      routineName: 'Push Strength',
      routineColor: '#38BDF8',
      startedAt: daysAgoIso(21, 18, 10),
      finishedAt: daysAgoIso(21, 19, 2),
      durationMinutes: 52,
      notes: 'Solid baseline session.',
      exercises: [
        {
          id: 'se-1-bench',
          exerciseId: 'barbell_bench_press',
          name: 'Barbell Bench Press',
          primaryMuscle: 'Pectorals',
          category: 'Push',
          equipmentType: 'barbell',
          sets: [
            { id: 'ss-1-1', weight: 75, reps: 5, completed: true },
            { id: 'ss-1-2', weight: 77.5, reps: 5, completed: true },
            { id: 'ss-1-3', weight: 77.5, reps: 5, completed: true },
          ],
        },
        {
          id: 'se-1-inc',
          exerciseId: 'incline_dumbbell_press',
          name: 'Incline Dumbbell Press',
          primaryMuscle: 'Upper Pecs',
          category: 'Push',
          equipmentType: 'dumbbell',
          sets: [
            { id: 'ss-1-4', weight: 15, reps: 10, completed: true },
            { id: 'ss-1-5', weight: 17.5, reps: 8, completed: true },
          ],
        },
        {
          id: 'se-1-tri',
          exerciseId: 'cable_tricep_pushdown',
          name: 'Cable Tricep Pushdown',
          primaryMuscle: 'Triceps',
          category: 'Triceps',
          equipmentType: 'cable',
          sets: [
            { id: 'ss-1-6', weight: 22.5, reps: 12, completed: true },
            { id: 'ss-1-7', weight: 25, reps: 10, completed: true },
          ],
        },
      ],
    },
    {
      id: 'seed-session-2',
      routineId: 'routine-push-power',
      routineName: 'Push Strength',
      routineColor: '#38BDF8',
      startedAt: daysAgoIso(12, 17, 45),
      finishedAt: daysAgoIso(12, 18, 41),
      durationMinutes: 56,
      notes: 'Bar speed felt strong on top set.',
      exercises: [
        {
          id: 'se-2-bench',
          exerciseId: 'barbell_bench_press',
          name: 'Barbell Bench Press',
          primaryMuscle: 'Pectorals',
          category: 'Push',
          equipmentType: 'barbell',
          sets: [
            { id: 'ss-2-1', weight: 77.5, reps: 5, completed: true },
            { id: 'ss-2-2', weight: 80, reps: 5, completed: true },
            { id: 'ss-2-3', weight: 82.5, reps: 4, completed: true },
          ],
        },
        {
          id: 'se-2-inc',
          exerciseId: 'incline_dumbbell_press',
          name: 'Incline Dumbbell Press',
          primaryMuscle: 'Upper Pecs',
          category: 'Push',
          equipmentType: 'dumbbell',
          sets: [
            { id: 'ss-2-4', weight: 17.5, reps: 10, completed: true },
            { id: 'ss-2-5', weight: 17.5, reps: 10, completed: true },
          ],
        },
        {
          id: 'se-2-tri',
          exerciseId: 'cable_tricep_pushdown',
          name: 'Cable Tricep Pushdown',
          primaryMuscle: 'Triceps',
          category: 'Triceps',
          equipmentType: 'cable',
          sets: [
            { id: 'ss-2-6', weight: 25, reps: 12, completed: true },
            { id: 'ss-2-7', weight: 27.5, reps: 10, completed: true },
          ],
        },
      ],
    },
    {
      id: 'seed-session-3',
      routineId: 'routine-push-power',
      routineName: 'Push Strength',
      routineColor: '#38BDF8',
      startedAt: daysAgoIso(4, 18, 20),
      finishedAt: daysAgoIso(4, 19, 15),
      durationMinutes: 55,
      notes: 'New top set PR on bench!',
      exercises: [
        {
          id: 'se-3-bench',
          exerciseId: 'barbell_bench_press',
          name: 'Barbell Bench Press',
          primaryMuscle: 'Pectorals',
          category: 'Push',
          equipmentType: 'barbell',
          sets: [
            { id: 'ss-3-1', weight: 80, reps: 5, completed: true },
            { id: 'ss-3-2', weight: 82.5, reps: 5, completed: true },
            { id: 'ss-3-3', weight: 85, reps: 5, completed: true },
          ],
        },
        {
          id: 'se-3-inc',
          exerciseId: 'incline_dumbbell_press',
          name: 'Incline Dumbbell Press',
          primaryMuscle: 'Upper Pecs',
          category: 'Push',
          equipmentType: 'dumbbell',
          sets: [
            { id: 'ss-3-4', weight: 17.5, reps: 10, completed: true },
            { id: 'ss-3-5', weight: 20, reps: 9, completed: true },
          ],
        },
        {
          id: 'se-3-tri',
          exerciseId: 'cable_tricep_pushdown',
          name: 'Cable Tricep Pushdown',
          primaryMuscle: 'Triceps',
          category: 'Triceps',
          equipmentType: 'cable',
          sets: [
            { id: 'ss-3-6', weight: 27.5, reps: 12, completed: true },
            { id: 'ss-3-7', weight: 30, reps: 10, completed: true },
          ],
        },
      ],
    },
  ]

  const goals: Goal[] = [
    {
      id: 'goal-bench-100',
      title: '100 kg Bench Press',
      targetExerciseId: 'barbell_bench_press',
      targetWeightKg: 100,
      metricMode: 'max_weight',
      linkedExercises: [
        { exerciseId: 'barbell_bench_press', role: 'primary' },
        { exerciseId: 'incline_dumbbell_press', role: 'primary' },
        { exerciseId: 'cable_tricep_pushdown', role: 'accessory' },
        { exerciseId: 'cable_chest_fly', role: 'accessory' },
      ],
      createdAt: daysAgoIso(25),
    },
  ]

  return {
    selectedTab: 'routines',
    routines,
    activeWorkout: null,
    sessions,
    goals,
  }
}

export const loadAppState = async (): Promise<AppState> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialAppState()
    const parsed = JSON.parse(raw) as Partial<AppState>
    if (!parsed || !Array.isArray(parsed.routines) || !Array.isArray(parsed.sessions)) {
      return createInitialAppState()
    }
    const fallback = createInitialAppState()
    return {
      selectedTab:
        parsed.selectedTab === 'workout' ||
        parsed.selectedTab === 'routines' ||
        parsed.selectedTab === 'goals' ||
        parsed.selectedTab === 'history'
          ? parsed.selectedTab
          : 'routines',
      userEmail: typeof parsed.userEmail === 'string' ? parsed.userEmail : undefined,
      cloudUserId: typeof parsed.cloudUserId === 'string' ? parsed.cloudUserId : undefined,
      routines: parsed.routines,
      activeWorkout: parsed.activeWorkout ?? null,
      sessions: parsed.sessions,
      goals: Array.isArray(parsed.goals) ? parsed.goals : fallback.goals,
    }
  } catch {
    return createInitialAppState()
  }
}

export const saveAppState = async (state: AppState) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota errors gracefully; storage adapter can be swapped for IndexedDB later
  }
}
