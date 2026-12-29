import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Modal, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'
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
import { AuthScreen } from './src/features/auth/AuthScreen'
import { GoalsView } from './src/features/goals/GoalsView'
import { HistoryView } from './src/features/history/HistoryView'
import { RoutineExerciseDetailScreen } from './src/features/routines/RoutineExerciseDetailScreen'
import { RoutinesView } from './src/features/routines/RoutinesView'
import { ActiveWorkoutView } from './src/features/workout/ActiveWorkoutView'
import {
  createFreshAppState,
  loadUserAppState,
  saveUserAppState,
} from './src/storage/appStorage'
import { supabase } from './src/storage/supabaseClient'
import {
  AuthUserProfile,
  deleteGoalFromCloud,
  deleteRoutineFromCloud,
  deleteSessionFromCloud,
  ensureAuthenticatedUserRow,
  pullCloudData,
  pushGoalToCloud,
  pushRoutineToCloud,
  pushSessionsBatchToCloud,
  pushSessionToCloud,
  signOutUser,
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

const sortSessionsNewestFirst = (sessions: CompletedSession[]) =>
  [...sessions].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
  )

export default function App() {
  const [authReady, setAuthReady] = useState(false)
  const [authUser, setAuthUser] = useState<AuthUserProfile | null>(null)
  const [state, setState] = useState<AppState>(() => createFreshAppState())
  const [hydratedUserId, setHydratedUserId] = useState<string | null>(null)
  const [previewExercise, setPreviewExercise] = useState<ExerciseItem | null>(null)
  const [routineDetailExercise, setRoutineDetailExercise] = useState<ExerciseItem | null>(null)
  const [accountModalOpen, setAccountModalOpen] = useState(false)

  // 1. Listen to Supabase Auth session (Google OAuth)
  useEffect(() => {
    if (!supabase) {
      setAuthReady(true)
      return
    }
    let active = true

    const applySessionUser = (user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> } | null) => {
      if (!active) return
      if (user && user.email) {
        setAuthUser({
          id: user.id,
          email: user.email.toLowerCase(),
          displayName:
            typeof user.user_metadata?.full_name === 'string'
              ? user.user_metadata.full_name
              : undefined,
        })
      } else {
        setAuthUser(null)
        setHydratedUserId(null)
        setState(createFreshAppState())
      }
      setAuthReady(true)
    }

    void supabase.auth.getSession().then(({ data }) => {
      applySessionUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      applySessionUser(session?.user ?? null)
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  // 2. When authenticated, ensure user row in public.users and load fresh/cloud data for this email
  useEffect(() => {
    if (!authUser) return
    let active = true

    const bootstrapUser = async () => {
      const local = await loadUserAppState(authUser.id, authUser.email)
      if (!active) return
      setState(local)
      setHydratedUserId(authUser.id)

      try {
        await ensureAuthenticatedUserRow(authUser)
        const cloud = await pullCloudData(authUser.id)
        if (!active) return
        setState((prev) => ({
          ...prev,
          userEmail: authUser.email,
          cloudUserId: authUser.id,
          routines: mergeById(cloud.routines, prev.routines),
          goals: mergeById(cloud.goals, prev.goals),
          sessions: sortSessionsNewestFirst(mergeById(cloud.sessions, prev.sessions)),
        }))
      } catch {
        // Offline-first: keep local state if network unavailable
      }
    }

    void bootstrapUser()
    return () => {
      active = false
    }
  }, [authUser?.id, authUser?.email])

  // 3. Persist per-user local cache on state changes
  useEffect(() => {
    if (!authUser || hydratedUserId !== authUser.id) return
    void saveUserAppState(authUser.id, state)
  }, [state, authUser?.id, hydratedUserId])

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
      sessions:
        completed.exercises.length > 0
          ? sortSessionsNewestFirst([completed, ...prev.sessions])
          : prev.sessions,
      selectedTab: 'history',
    }))
    if (authUser && completed.exercises.length > 0) {
      void pushSessionToCloud(authUser.id, completed).catch(() => {})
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
    if (authUser) {
      void pushRoutineToCloud(authUser.id, routine).catch(() => {})
    }
  }

  const handleDeleteRoutine = (routineId: string) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.filter((r) => r.id !== routineId),
    }))
    if (authUser) {
      void deleteRoutineFromCloud(authUser.id, routineId).catch(() => {})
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
    if (authUser) {
      void pushGoalToCloud(authUser.id, goal).catch(() => {})
    }
  }

  const handleDeleteGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }))
    if (authUser) {
      void deleteGoalFromCloud(authUser.id, goalId).catch(() => {})
    }
  }

  const handleUpdateSession = (updated: CompletedSession) => {
    setState((prev) => ({
      ...prev,
      sessions: sortSessionsNewestFirst(
        prev.sessions.map((s) => (s.id === updated.id ? updated : s)),
      ),
    }))
    if (authUser) {
      void pushSessionToCloud(authUser.id, updated).catch(() => {})
    }
  }

  const handleDeleteSession = (sessionId: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((s) => s.id !== sessionId),
    }))
    if (authUser) {
      void deleteSessionFromCloud(authUser.id, sessionId).catch(() => {})
    }
  }

  const handleImportSessions = (imported: CompletedSession[]) => {
    setState((prev) => ({
      ...prev,
      sessions: sortSessionsNewestFirst(mergeById(imported, prev.sessions)),
    }))
    if (authUser && imported.length > 0) {
      void pushSessionsBatchToCloud(authUser.id, imported).catch(() => {})
    }
  }

  if (!authReady) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    )
  }

  if (!authUser) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <AuthScreen />
      </SafeAreaView>
    )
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
              userEmail={authUser.email}
              onOpenSync={() => setAccountModalOpen(true)}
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

      {/* Signed-in Account Modal */}
      <Modal
        visible={accountModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAccountModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.modalDismiss} onPress={() => setAccountModalOpen(false)} />
          <View style={styles.accountCard}>
            <Text style={styles.accountEyebrow}>SIGNED IN WITH GOOGLE</Text>
            <Text style={styles.accountEmail}>{authUser.email}</Text>
            <Text style={styles.accountMeta}>
              Splits, goals, and workout history sync automatically to Supabase.
            </Text>
            <Pressable
              onPress={() => {
                setAccountModalOpen(false)
                void signOutUser()
              }}
              style={styles.signOutBtn}
              accessibilityRole="button"
            >
              <Text style={styles.signOutText}>Sign Out</Text>
            </Pressable>
            <Pressable
              onPress={() => setAccountModalOpen(false)}
              style={styles.cancelBtn}
              accessibilityRole="button"
            >
              <Text style={styles.cancelText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: colors.bg,
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shell: {
    flex: 1,
    width: '100%',
    height: '100%',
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
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 4,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalDismiss: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  accountCard: {
    width: '100%',
    maxWidth: 380,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 10,
  },
  accountEyebrow: {
    color: colors.success,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  accountEmail: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  accountMeta: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  signOutBtn: {
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: radii.md,
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    alignItems: 'center',
  },
  signOutText: { color: colors.danger, fontSize: 13, fontWeight: '800' },
  cancelBtn: { paddingVertical: 8, alignItems: 'center' },
  cancelText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
})
