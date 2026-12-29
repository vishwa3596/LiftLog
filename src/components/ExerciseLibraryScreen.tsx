import { useState } from 'react'
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native'
import { ExerciseLibraryItem, ExercisePlan, RoutineSetTemplate } from '../types'
import { appStyles } from '../styles/appStyles'
import { ExerciseSetPlanEditor } from './ExerciseSetPlanEditor'
import { ExerciseDetailsModal } from './ExerciseDetailsModal'
import { createId } from '../lib/workout'

type ExerciseLibraryScreenProps = {
  title?: string
  exercises: ExerciseLibraryItem[]
  configureExercise: boolean
  initialExercise?: ExerciseLibraryItem | null
  initialSets?: RoutineSetTemplate[]
  initialRepMode?: 'reps' | 'range'
  actionLabel?: string
  hasMore?: boolean
  isLoading?: boolean
  isCatalogReady?: boolean
  catalogError?: string
  onLoadMore?: () => void
  onBack: () => void
  onSelect: (
    exercise: ExerciseLibraryItem,
    plan?: ExercisePlan,
    sets?: RoutineSetTemplate[],
    repMode?: 'reps' | 'range',
  ) => void
}

export function ExerciseLibraryScreen({
  title = 'Add exercise',
  exercises,
  configureExercise,
  initialExercise = null,
  initialSets,
  initialRepMode = 'range',
  actionLabel,
  hasMore = false,
  isLoading = false,
  isCatalogReady = true,
  catalogError = '',
  onLoadMore,
  onBack,
  onSelect,
}: ExerciseLibraryScreenProps) {
  const [query, setQuery] = useState('')
  const [selectedExercise, setSelectedExercise] = useState<ExerciseLibraryItem | null>(initialExercise)
  const [sets, setSets] = useState<RoutineSetTemplate[]>(initialSets?.map((set) => ({ ...set })) ?? [])
  const [repMode, setRepMode] = useState<'reps' | 'range'>(initialRepMode)
  const [detailsExercise, setDetailsExercise] = useState<ExerciseLibraryItem | null>(null)
  const normalizedQuery = query.trim().toLowerCase()
  const filteredExercises = exercises.filter((exercise) =>
    `${exercise.name} ${exercise.primaryMuscle} ${exercise.category} ${exercise.equipment}`
      .toLowerCase()
      .includes(normalizedQuery),
  )

  return (
    <View style={appStyles.libraryScreen}>
      <Pressable onPress={selectedExercise ? () => setSelectedExercise(null) : onBack} style={appStyles.detailBackButton}>
        <Text style={appStyles.detailBackText}>‹  {selectedExercise ? 'Choose exercise' : 'Back to workout'}</Text>
      </Pressable>
      {selectedExercise ? (
        <Pressable onPress={() => setDetailsExercise(selectedExercise)} accessibilityRole="button">
          <Text style={appStyles.libraryScreenTitle}>{selectedExercise.name}  ⓘ</Text>
        </Pressable>
      ) : <Text style={appStyles.libraryScreenTitle}>{title}</Text>}
      <Text style={appStyles.sectionSubtitle}>
        {selectedExercise ? 'Set your starting plan.' : 'Search by name, muscle, or equipment.'}
      </Text>

      {selectedExercise ? (
        <View style={appStyles.libraryPlanCard}>
          <ExerciseSetPlanEditor sets={sets} repMode={repMode} onChange={(nextSets, mode) => { setSets(nextSets); setRepMode(mode) }} />
          <Pressable onPress={() => onSelect(selectedExercise, undefined, sets, repMode)} style={appStyles.primaryButton}>
            <Text style={appStyles.primaryButtonText}>{actionLabel ?? (configureExercise ? 'Add exercise' : 'Replace exercise')}</Text>
          </Pressable>
          <Pressable onPress={() => setSelectedExercise(null)} style={appStyles.secondaryButton}>
            <Text style={appStyles.secondaryButtonText}>Choose another</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search exercise library"
            placeholderTextColor="#98A39C"
            style={appStyles.input}
            autoCorrect={false}
          />
          {!isCatalogReady ? (
            <View style={appStyles.catalogSyncPanel}>
              <Text style={appStyles.catalogSyncTitle}>Preparing exercise library</Text>
              <Text style={appStyles.sectionSubtitle}>
                {isLoading ? `Loading exercises${exercises.length ? ` · ${exercises.length} cached` : ''}…` : 'Getting your exercise list ready…'}
              </Text>
            </View>
          ) : <ScrollView
            style={appStyles.libraryResults}
            keyboardShouldPersistTaps="handled"
          >
            {filteredExercises.map((exercise) => (
              <View key={exercise.id} style={appStyles.libraryScreenRow}>
                <Pressable
                  onPress={() => setDetailsExercise(exercise)}
                  style={appStyles.routineHeaderTextGroup}
                  accessibilityRole="button"
                >
                  <Text style={appStyles.libraryTitle}>{exercise.name}</Text>
                  <Text style={appStyles.libraryMeta}>{exercise.primaryMuscle} · {exercise.equipment}</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    if (!configureExercise) {
                      onSelect(exercise)
                      return
                    }
                    setSelectedExercise(exercise)
                    if (initialSets?.length) {
                      setRepMode(initialRepMode)
                      setSets(initialSets.map((set) => ({ ...set })))
                    } else {
                      setRepMode('range')
                      setSets([{
                        id: createId('routine-set'),
                        targetWeight: 0,
                        targetReps: 10,
                        targetRepRange: '8-10',
                      }])
                    }
                  }}
                  style={appStyles.librarySelectButton}
                  accessibilityRole="button"
                >
                  <Text style={appStyles.libraryAdd}>{configureExercise ? 'Set up' : 'Select'}</Text>
                </Pressable>
              </View>
            ))}
            {filteredExercises.length === 0 ? (
              <View style={appStyles.catalogMoreArea}>
                <Text style={appStyles.emptyStateText}>{hasMore ? 'No match in the available exercises.' : 'No exercises found.'}</Text>
              </View>
            ) : null}
            {catalogError ? (
              <View style={appStyles.catalogMoreArea}>
                <Text style={appStyles.catalogStatus}>
                  {catalogError}{exercises.length ? ' Showing saved exercises for now.' : ' No saved exercise catalog is available yet.'}
                </Text>
                {hasMore ? <Pressable onPress={onLoadMore} style={appStyles.secondaryButton}><Text style={appStyles.secondaryButtonText}>Retry full library sync</Text></Pressable> : null}
              </View>
            ) : null}
            <Text style={appStyles.exerciseDetailsAttribution}>Animated exercises by LiftLog Animator</Text>
          </ScrollView>}
        </>
      )}
      <ExerciseDetailsModal exercise={detailsExercise} onClose={() => setDetailsExercise(null)} />
    </View>
  )
}
