import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSeedState } from '../data/seed'
import { AppState } from '../types'

const STORAGE_KEY = 'liftlog-native-state-v1'
export const MAX_STORAGE_BYTES = 100 * 1024 * 1024

const getUtf8ByteLength = (value: string) => {
  let byteLength = 0
  for (const character of value) {
    const codePoint = character.codePointAt(0) ?? 0
    byteLength += codePoint <= 0x7f ? 1 : codePoint <= 0x7ff ? 2 : codePoint <= 0xffff ? 3 : 4
  }
  return byteLength
}

const isValidState = (value: unknown): value is AppState =>
  Boolean(
    value &&
      typeof value === 'object' &&
      Array.isArray((value as AppState).routines) &&
      Array.isArray((value as AppState).sessions),
  )

export const loadAppState = async (): Promise<AppState> => {
  try {
    const rawState = await AsyncStorage.getItem(STORAGE_KEY)
    if (!rawState) {
      return createSeedState()
    }

    const parsedState = JSON.parse(rawState) as unknown
    if (!isValidState(parsedState)) return createSeedState()

    return {
      ...parsedState,
      selectedTab: parsedState.selectedTab === 'history' ? 'history' : 'workout',
      selectedRoutineId:
        typeof parsedState.selectedRoutineId === 'string' ? parsedState.selectedRoutineId : '',
    }
  } catch {
    return createSeedState()
  }
}

export const saveAppState = async (state: AppState) => {
  const serializedState = JSON.stringify(state)
  const sizeInBytes = getUtf8ByteLength(serializedState)

  if (sizeInBytes > MAX_STORAGE_BYTES) {
    throw new Error('Workout data reached the 100 MB on-device storage limit.')
  }

  await AsyncStorage.setItem(STORAGE_KEY, serializedState)
}
