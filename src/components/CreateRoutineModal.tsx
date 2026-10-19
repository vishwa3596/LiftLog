import { useEffect, useState } from 'react'
import { Image, Modal, Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native'
import { ExerciseMenuModal } from './ExerciseMenuModal'
import { ExerciseLibraryScreen } from './ExerciseLibraryScreen'
import { ExerciseSetPlanEditor } from './ExerciseSetPlanEditor'
import { ExerciseLibraryItem, PlannedExercise, Routine, RoutineSetTemplate } from '../types'
import { createId, getRepRange } from '../lib/workout'
import { appStyles } from '../styles/appStyles'

type BuilderStep = 'name' | 'builder' | 'library'

type CreateRoutineModalProps = {
  visible: boolean
  initialRoutine?: Routine | null
  exercises: ExerciseLibraryItem[]
  hasMoreExercises?: boolean
  isLoadingExercises?: boolean
  isExerciseCatalogReady?: boolean
  exerciseCatalogError?: string
  onLoadMoreExercises?: () => void
  onClose: () => void
  onShowExerciseDetails: (exerciseId: string, name: string, primaryMuscle: string, category: string) => void
  onSave: (name: string, exercises: PlannedExercise[], routineId?: string) => void
}

const createDefaultSets = (): RoutineSetTemplate[] => [{
  id: createId('routine-set'),
  targetWeight: 0,
  targetReps: 10,
  targetRepRange: '8-10',
}]

export function CreateRoutineModal({
  visible,
  initialRoutine = null,
  exercises,
  hasMoreExercises = false,
  isLoadingExercises = false,
  isExerciseCatalogReady = true,
  exerciseCatalogError = '',
  onLoadMoreExercises,
  onClose,
  onShowExerciseDetails,
  onSave,
}: CreateRoutineModalProps) {
  const [step, setStep] = useState<BuilderStep>('name')
  const [name, setName] = useState('')
  const [plannedExercises, setPlannedExercises] = useState<PlannedExercise[]>([])
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [replacingIndex, setReplacingIndex] = useState<number | null>(null)
  const [menuIndex, setMenuIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!visible) return
    setStep('name')
    setName(initialRoutine?.name ?? '')
    setExpandedIndex(null)
    setReplacingIndex(null)
    setMenuIndex(null)
    setPlannedExercises(initialRoutine ? initialRoutine.exercises.map((entry) => {
      const libraryItem = exercises.find((item) => item.id === entry.exerciseId) ?? {
        id: entry.exerciseId,
        name: entry.name,
        primaryMuscle: entry.primaryMuscle,
        equipment: '',
        category: entry.category,
      }
      const firstSet = entry.targetSets[0]
      const repRange = firstSet?.targetRepRange ?? entry.targetRepRange ?? getRepRange(firstSet?.targetReps ?? 8)
      return {
        exercise: libraryItem,
        plan: {
          setCount: String(entry.targetSets.length),
          repRange,
          weight: String(firstSet?.targetWeight ?? 0),
        },
        targetSets: entry.targetSets.map((set) => ({ ...set })),
        targetRepMode: entry.targetRepMode ?? (repRange.includes('-') ? 'range' : 'reps'),
      }
    }) : [])
  }, [visible, initialRoutine?.id])

  const openLibrary = (replaceIndex: number | null = null) => {
    setReplacingIndex(replaceIndex)
    setStep('library')
  }

  const handleBuilderBack = () => {
    if (!initialRoutine && plannedExercises.length === 0) {
      onClose()
      return
    }
    setStep('name')
  }

  const selectExercise = (exercise: ExerciseLibraryItem) => {
    const addedIndex = plannedExercises.length
    setPlannedExercises((current) => {
      if (replacingIndex !== null) {
        return current.map((planned, index) => index === replacingIndex
          ? { ...planned, exercise }
          : planned)
      }
      return [...current, {
        exercise,
        plan: { setCount: '1', repRange: '8-10', weight: '0' },
        targetSets: createDefaultSets(),
        targetRepMode: 'range',
      }]
    })
    setExpandedIndex(replacingIndex ?? addedIndex)
    setReplacingIndex(null)
    setStep('builder')
  }

  const updateSets = (index: number, sets: RoutineSetTemplate[], repMode: 'reps' | 'range') => {
    const firstSet = sets[0]
    const repRange = repMode === 'reps'
      ? String(firstSet?.targetReps ?? 10)
      : firstSet?.targetRepRange ?? '8-10'
    setPlannedExercises((current) => current.map((item, itemIndex) => itemIndex === index ? {
      ...item,
      plan: { setCount: String(sets.length), repRange, weight: String(firstSet?.targetWeight ?? 0) },
      targetSets: sets,
      targetRepMode: repMode,
    } : item))
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <SafeAreaView style={step === 'name' ? appStyles.routineNameModalBackdrop : appStyles.routineBuilderScreen}>
        {step === 'name' ? (
          <>
            <Pressable style={appStyles.sheetDismissArea} onPress={onClose} />
            <View style={appStyles.routineBuilderNameStep}>
              <Text style={appStyles.sectionTitle}>{initialRoutine ? 'Edit workout' : 'Add workout'}</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Workout name"
                placeholderTextColor="#98A39C"
                style={appStyles.input}
                autoFocus
                returnKeyType="next"
                onSubmitEditing={() => name.trim() && setStep('builder')}
              />
              <View style={appStyles.buttonRow}>
                <Pressable onPress={onClose} style={[appStyles.secondaryButton, appStyles.homeActionButton]}>
                  <Text style={appStyles.secondaryButtonText}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={() => setStep('builder')}
                  disabled={!name.trim()}
                  style={[appStyles.primaryButton, appStyles.homeActionButton, !name.trim() && appStyles.primaryButtonDisabled]}
                >
                  <Text style={appStyles.primaryButtonText}>Next</Text>
                </Pressable>
              </View>
            </View>
          </>
        ) : null}

        {step === 'builder' ? (
          <View style={appStyles.routineBuilderContent}>
            <View style={appStyles.routineBuilderHeader}>
              <Pressable onPress={handleBuilderBack} style={appStyles.detailBackButton}>
                <Text style={appStyles.detailBackText}>‹  Workout name</Text>
              </Pressable>
              <Text style={appStyles.sectionTitle}>{name}</Text>
            </View>
            <ScrollView style={appStyles.routineBuilderList} keyboardShouldPersistTaps="handled">
              {plannedExercises.map((item, index) => (
                <View key={`${item.exercise.id}-${index}`} style={appStyles.routineBuilderExercise}>
                  <View style={appStyles.routineBuilderExerciseHeader}>
                    <Pressable
                      onPress={() => onShowExerciseDetails(item.exercise.id, item.exercise.name, item.exercise.primaryMuscle, item.exercise.category)}
                      style={[appStyles.routineBuilderExerciseCopy, appStyles.routineBuilderExerciseInfo]}
                      accessibilityRole="button"
                      accessibilityLabel={`Details for ${item.exercise.name}`}
                    >
                      {item.exercise.imageUrl ? (
                        <Image
                          source={{ uri: item.exercise.imageUrl }}
                          style={appStyles.routineBuilderExerciseThumbnail}
                          resizeMode="cover"
                          accessibilityLabel={`${item.exercise.name} exercise demonstration`}
                        />
                      ) : (
                        <View style={[appStyles.routineBuilderExerciseThumbnail, appStyles.routineBuilderExerciseThumbnailFallback]}>
                          <Text style={appStyles.routineBuilderExerciseThumbnailLetter}>{item.exercise.name.charAt(0).toUpperCase()}</Text>
                        </View>
                      )}
                      <View style={appStyles.routineBuilderExerciseText}>
                        <Text style={appStyles.exerciseTitle}>{item.exercise.name}</Text>
                        <Text style={appStyles.exerciseMeta}>
                          {item.targetSets?.length ?? 0} sets · {item.targetRepMode === 'reps' ? 'reps' : 'rep range'}
                        </Text>
                      </View>
                    </Pressable>
                    <Pressable
                      onPress={() => setExpandedIndex(expandedIndex === index ? null : index)}
                      style={appStyles.moreButton}
                      accessibilityLabel={`${expandedIndex === index ? 'Hide' : 'Edit'} sets for ${item.exercise.name}`}
                      accessibilityState={{ expanded: expandedIndex === index }}
                    >
                      <Text style={appStyles.routineChevron}>{expandedIndex === index ? '⌄' : '›'}</Text>
                    </Pressable>
                    <Pressable onPress={() => setMenuIndex(index)} style={appStyles.moreButton} accessibilityLabel={`Options for ${item.exercise.name}`}>
                      <Text style={appStyles.moreButtonText}>···</Text>
                    </Pressable>
                  </View>
                  {expandedIndex === index ? (
                    <View style={appStyles.routineBuilderInlineEditor}>
                      <ExerciseSetPlanEditor
                        sets={item.targetSets ?? []}
                        repMode={item.targetRepMode ?? 'range'}
                        onChange={(sets, mode) => updateSets(index, sets, mode)}
                      />
                    </View>
                  ) : null}
                </View>
              ))}
              <Pressable onPress={() => openLibrary()} style={appStyles.secondaryButton}>
                <Text style={appStyles.secondaryButtonText}>+ Add exercise</Text>
              </Pressable>
            </ScrollView>
            <Pressable
              onPress={() => onSave(name.trim(), plannedExercises, initialRoutine?.id)}
              disabled={plannedExercises.length === 0}
              style={[appStyles.primaryButton, plannedExercises.length === 0 && appStyles.primaryButtonDisabled]}
            >
              <Text style={appStyles.primaryButtonText}>Save workout</Text>
            </Pressable>
          </View>
        ) : null}

        {step === 'library' ? (
          <ExerciseLibraryScreen
            title={replacingIndex !== null ? 'Replace exercise' : 'Add exercise'}
            exercises={exercises}
            configureExercise={false}
            hasMore={hasMoreExercises}
            isLoading={isLoadingExercises}
            isCatalogReady={isExerciseCatalogReady}
            catalogError={exerciseCatalogError}
            onLoadMore={onLoadMoreExercises}
            onBack={() => {
              setReplacingIndex(null)
              setStep('builder')
            }}
            onSelect={selectExercise}
          />
        ) : null}

        <ExerciseMenuModal
          visible={menuIndex !== null && step === 'builder'}
          exerciseName={menuIndex === null ? '' : plannedExercises[menuIndex]?.exercise.name ?? ''}
          onClose={() => setMenuIndex(null)}
          onReplace={() => {
            if (menuIndex !== null) openLibrary(menuIndex)
            setMenuIndex(null)
          }}
          onDelete={() => {
            if (menuIndex !== null) setPlannedExercises((current) => current.filter((_, index) => index !== menuIndex))
            setMenuIndex(null)
          }}
        />
      </SafeAreaView>
    </Modal>
  )
}
