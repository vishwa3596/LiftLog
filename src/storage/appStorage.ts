import AsyncStorage from '@react-native-async-storage/async-storage'
import { AppState } from '../domain/types'

const storageKeyForUser = (userId: string) => `liftlog-pwa-user-${userId}-v1`

export const createFreshAppState = (userEmail?: string, cloudUserId?: string): AppState => ({
  selectedTab: 'routines',
  userEmail,
  cloudUserId,
  routines: [],
  activeWorkout: null,
  sessions: [],
  goals: [],
})

export const loadUserAppState = async (
  userId: string,
  userEmail: string,
): Promise<AppState> => {
  try {
    const raw = await AsyncStorage.getItem(storageKeyForUser(userId))
    if (!raw) return createFreshAppState(userEmail, userId)
    const parsed = JSON.parse(raw) as Partial<AppState>
    if (!parsed || !Array.isArray(parsed.routines) || !Array.isArray(parsed.sessions)) {
      return createFreshAppState(userEmail, userId)
    }
    return {
      selectedTab:
        parsed.selectedTab === 'workout' ||
        parsed.selectedTab === 'routines' ||
        parsed.selectedTab === 'goals' ||
        parsed.selectedTab === 'history'
          ? parsed.selectedTab
          : 'routines',
      userEmail,
      cloudUserId: userId,
      routines: parsed.routines,
      activeWorkout: parsed.activeWorkout ?? null,
      sessions: parsed.sessions,
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
    }
  } catch {
    return createFreshAppState(userEmail, userId)
  }
}

export const saveUserAppState = async (userId: string, state: AppState) => {
  try {
    await AsyncStorage.setItem(storageKeyForUser(userId), JSON.stringify(state))
  } catch {
    // Ignore local storage quota errors gracefully
  }
}
