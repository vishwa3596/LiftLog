import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import { EmailSyncModal } from './src/components/shared/EmailSyncModal'
import { ExerciseAnimationModal } from './src/components/shared/ExerciseAnimationModal'
import {
  ActiveWorkout,
  AppState,
  AppTab,
  CompletedSession,
  ExerciseItem,
  Goal,
  Routine,
} from './src/domain/types'
import {
  buildCompletedSession,
  createActiveWorkoutFromRoutine,
  createId,
} from './src/domain/workout'
import { GoalsView } from './src/features/goals/GoalsView'
import { HistoryView } from './src/features/history/HistoryView'
import { RoutineExerciseDetailScreen } from './src/features/routines/RoutineExerciseDetailScreen'
import { RoutinesView } from './src/features/routines/RoutinesView'
import { ActiveWorkoutView } from './src/features/workout/ActiveWorkoutView'
import { createInitialAppState, loadAppState, saveAppState } from './src/storage/appStorage'
import {
  deleteGoalFromCloud,
  deleteRoutineFromCloud,
  deleteSessionFromCloud,
  ensureCloudUser,
  pullCloudData,
  pushAllToCloud,
  pushGoalToCloud,
  pushRoutineToCloud,
  pushSessionsBatchToCloud,
  pushSessionToCloud,
} from './src/storage/supabaseSync'
import { colors, radii } from './src/theme/tokens'

const DOCK_TABS: Array<{ key: Exclude<AppTab, 'workout'>; label: string }> = [
  { key: 'routines', label: 'Routines' },
  { key: 'goals', label: 'Goals' },
  { key: 'history', label: 'History' },
]

const mergeById = <T extends { id: string }>(incoming: T[], existing: T[]): T[] => {
  const map = new Map<string, T>()
  for (const item of existing) map.set(item.id, item)
  for (const item of incoming) map.set(item.id, item)
  return Array.from(map.values())
}

export default function App() {
  const [state, setState] = useState<AppState>(() => createInitialAppState())
  const [hydrated, setHydrated] = useState(false)
  const [previewExercise, setPreviewExercise] = useState<ExerciseItem | null>(null)
  const [routineDetailExercise, setRoutineDetailExercise] = useState<ExerciseItem | null>(null)
  const [syncModalOpen, setSyncModalOpen] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncStatus, setSyncStatus] = useState('')

  useEffect(() => {
    let active = true
    void loadAppState().then((loaded) => {
      if (!active) return
      setState(loaded)
      setHydrated(true)

      if (loaded.cloudUserId) {
        void pullCloudData(loaded.cloudUserId)
          .then((cloud) => {
            if (!active) return
            setState((prev) => ({
              ...prev,
              routines: mergeById(cloud.routines, prev.routines),
              goals: mergeById(cloud.goals, prev.goals),
              sessions: mergeById(cloud.sessions, prev.sessions),
            }))
          })
          .catch(() => {})
      }
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    void saveAppState(state)
  }, [state, hydrated])

  const handleConnectEmail = async (email: string) => {
    setIsSyncing(true)
    setSyncStatus('')
    try {
      const user = await ensureCloudUser(email)
      const cloud = await pullCloudData(user.id)

      const mergedRoutines = mergeById(cloud.routines, state.routines)
      const mergedGoals = mergeById(cloud.goals, state.goals)
      const mergedSessions = mergeById(cloud.sessions, state.sessions)

      await pushAllToCloud(user.id, {
        routines: mergedRoutines,
        goals: mergedGoals,
        sessions: mergedSessions,
      })

      setState((prev) => ({
        ...prev,
        userEmail: user.email,
        cloudUserId: user.id,
        routines: mergedRoutines,
        goals: mergedGoals,
        sessions: mergedSessions,
      }))
      setSyncStatus(`Synced as ${user.email}`)
    } finally {
      setIsSyncing(false)
    }
  }

  const handleStartRoutine = (routine: Routine) => {
    const activeWorkout = createActiveWorkoutFromRoutine(routine, state.sessions)
    setRoutineDetailExercise(null)
    setState((prev) => ({
      ...prev,
      activeWorkout,
      selectedTab: 'workout',
    }))
  }

  const handleStartBlankWorkout = () => {
    const blank: ActiveWorkout = {
      id: createId('workout'),
      routineId: 'custom',
      routineName: 'Quick Workout',
      routineColor: colors.primary,
      startedAt: new Date().toISOString(),
      notes: '',
      exercises: [],
    }
    setRoutineDetailExercise(null)
    setState((prev) => ({
      ...prev,
      activeWorkout: blank,
      selectedTab: 'workout',
    }))
  }

  const handleFinishWorkout = () => {
    if (!state.activeWorkout) return
    const completed = buildCompletedSession(state.activeWorkout)
    setState((prev) => ({
      ...prev,
      activeWorkout: null,
      sessions: completed.exercises.length > 0 ? [completed, ...prev.sessions] : prev.sessions,
      selectedTab: 'history',
    }))
    if (state.cloudUserId && completed.exercises.length > 0) {
      void pushSessionToCloud(state.cloudUserId, completed).catch(() => {})
    }
  }

  const handleSaveRoutine = (routine: Routine) => {
    setState((prev) => {
      const exists = prev.routines.some((r) => r.id === routine.id)
      return {
        ...prev,
        routines: exists
          ? prev.routines.map((r) => (r.id === routine.id ? routine : r))
          : [routine, ...prev.routines],
      }
    })
    if (state.cloudUserId) {
      void pushRoutineToCloud(state.cloudUserId, routine).catch(() => {})
    }
  }

  const handleDeleteRoutine = (routineId: string) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.filter((r) => r.id !== routineId),
    }))
    if (state.cloudUserId) {
      void deleteRoutineFromCloud(state.cloudUserId, routineId).catch(() => {})
    }
  }

  const handleSaveGoal = (goal: Goal) => {
    setState((prev) => {
      const exists = prev.goals.some((g) => g.id === goal.id)
      return {
        ...prev,
        goals: exists
          ? prev.goals.map((g) => (g.id === goal.id ? goal : g))
          : [goal, ...prev.goals],
      }
    })
    if (state.cloudUserId) {
      void pushGoalToCloud(state.cloudUserId, goal).catch(() => {})
    }
  }

  const handleDeleteGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }))
    if (state.cloudUserId) {
      void deleteGoalFromCloud(state.cloudUserId, goalId).catch(() => {})
    }
  }

  const handleUpdateSession = (updated: CompletedSession) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === updated.id ? updated : s)),
    }))
    if (state.cloudUserId) {
      void pushSessionToCloud(state.cloudUserId, updated).catch(() => {})
    }
  }

  const handleDeleteSession = (sessionId: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((s) => s.id !== sessionId),
    }))
    if (state.cloudUserId) {
      void deleteSessionFromCloud(state.cloudUserId, sessionId).catch(() => {})
    }
  }

  const handleImportSessions = (imported: CompletedSession[]) => {
    setState((prev) => ({
      ...prev,
      sessions: mergeById(imported, prev.sessions),
    }))
    if (state.cloudUserId && imported.length > 0) {
      void pushSessionsBatchToCloud(state.cloudUserId, imported).catch(() => {})
    }
  }

  const isTrainingFullScreen = state.selectedTab === 'workout' && state.activeWorkout !== null

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.shell}>
        <View style={styles.content}>
          {isTrainingFullScreen ? (
            <ActiveWorkoutView
              workout={state.activeWorkout}
              routines={state.routines}
              sessions={state.sessions}
              onStartRoutine={handleStartRoutine}
              onStartBlank={handleStartBlankWorkout}
              onUpdateWorkout={(next) => setState((prev) => ({ ...prev, activeWorkout: next }))}
              onFinishWorkout={handleFinishWorkout}
              onDiscardWorkout={() =>
                setState((prev) => ({ ...prev, activeWorkout: null, selectedTab: 'routines' }))
              }
              onMinimize={() => setState((prev) => ({ ...prev, selectedTab: 'routines' }))}
              onPreviewExercise={setPreviewExercise}
            />
          ) : state.selectedTab === 'goals' ? (
            <GoalsView
              goals={state.goals}
              sessions={state.sessions}
              onSaveGoal={handleSaveGoal}
              onDeleteGoal={handleDeleteGoal}
              onPreviewExercise={setPreviewExercise}
            />
          ) : state.selectedTab === 'history' ? (
            <HistoryView
              sessions={state.sessions}
              onUpdateSession={handleUpdateSession}
              onDeleteSession={handleDeleteSession}
              onImportSessions={handleImportSessions}
              onPreviewExercise={setPreviewExercise}
            />
          ) : routineDetailExercise ? (
            <RoutineExerciseDetailScreen
              exercise={routineDetailExercise}
              sessions={state.sessions}
              onBack={() => setRoutineDetailExercise(null)}
            />
          ) : (
            <RoutinesView
              routines={state.routines}
              sessions={state.sessions}
              hasActiveWorkout={state.activeWorkout !== null}
              userEmail={state.userEmail}
              onOpenSync={() => setSyncModalOpen(true)}
              onStartRoutine={handleStartRoutine}
              onSaveRoutine={handleSaveRoutine}
              onDeleteRoutine={handleDeleteRoutine}
              onPreviewExercise={setRoutineDetailExercise}
            />
          )}
        </View>

        {/* Contextual Floating Live Workout Bar (when minimized) */}
        {!isTrainingFullScreen && state.activeWorkout ? (
          <View style={styles.liveBarWrap}>
            <Pressable
              onPress={() => setState((prev) => ({ ...prev, selectedTab: 'workout' }))}
              style={styles.liveBar}
              accessibilityRole="button"
            >
              <View style={styles.liveBarLeft}>
                <View style={styles.liveDot} />
                <Text style={styles.liveBarLabel} numberOfLines={1}>
                  LIVE · {state.activeWorkout.routineName}
                </Text>
              </View>
              <Text style={styles.liveBarResume}>Resume →</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Scalable 3-Tab Floating Pill Dock (Routines · Goals · History) */}
        {!isTrainingFullScreen ? (
          <View style={styles.dockWrap}>
            <View style={styles.dock}>
              {DOCK_TABS.map((tab) => {
                const active =
                  state.selectedTab === tab.key ||
                  (state.selectedTab === 'workout' && tab.key === 'routines')
                return (
                  <Pressable
                    key={tab.key}
                    onPress={() => {
                      setRoutineDetailExercise(null)
                      setState((prev) => ({ ...prev, selectedTab: tab.key }))
                    }}
                    style={[styles.dockBtn, active && styles.dockBtnActive]}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: active }}
                  >
                    <Text style={[styles.dockText, active && styles.dockTextActive]}>
                      {tab.label}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
          </View>
        ) : null}
      </View>

      <ExerciseAnimationModal
        exercise={previewExercise}
        sessions={state.sessions}
        onClose={() => setPreviewExercise(null)}
      />

      <EmailSyncModal
        visible={syncModalOpen}
        currentEmail={state.userEmail}
        isSyncing={isSyncing}
        syncStatus={syncStatus}
        onClose={() => setSyncModalOpen(false)}
        onConnectEmail={handleConnectEmail}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
  },
  liveBarWrap: {
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  liveBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: radii.lg,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.successBorder,
  },
  liveBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  liveBarLabel: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '800',
  },
  liveBarResume: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
  },
  dockWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 14,
  },
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 5,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dockBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockBtnActive: {
    backgroundColor: colors.primary,
  },
  dockText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  dockTextActive: {
    color: colors.primaryText,
    fontWeight: '800',
  },
})
