import { useEffect, useState } from 'react'
import { Image, Modal, Platform, Pressable, ScrollView, Text, View } from 'react-native'
import { ExerciseAnimation } from '@liftlog/exercise-animations'
import { ExerciseLibraryItem } from '../types'
import { appStyles } from '../styles/appStyles'

type ExerciseDetailsModalProps = {
  exercise: ExerciseLibraryItem | null
  onClose: () => void
}

type DetailsTab = 'muscles' | 'instructions'

const pretty = (values: string[] | undefined, fallback: string) =>
  values?.length ? values.map((value) => value.replace(/\b\w/g, (letter) => letter.toUpperCase())).join(', ') : fallback

export function ExerciseDetailsModal({ exercise, onClose }: ExerciseDetailsModalProps) {
  const [tab, setTab] = useState<DetailsTab>('muscles')
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (exercise) {
      setTab('muscles')
      setIsPlaying(true)
    }
  }, [exercise?.id])

  if (!exercise) return null

  const targets = pretty(exercise.targetMuscles, exercise.primaryMuscle)
  const bodyParts = pretty(exercise.bodyParts, exercise.category)
  const equipment = exercise.equipment || 'Not specified'
  const showWebAnimation = Platform.OS === 'web' && Boolean(exercise.animationId)

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={appStyles.exerciseDetailsBackdrop}>
        <Pressable style={appStyles.sheetDismissArea} onPress={onClose} accessibilityLabel="Close exercise details" />
        <View style={appStyles.exerciseDetailsCard}>
          <View style={appStyles.exerciseDetailsHeader}>
            <View style={appStyles.routineHeaderTextGroup}>
              <Text style={appStyles.sectionTitle}>{exercise.name}</Text>
              <Text style={appStyles.sectionSubtitle}>{exercise.category} · {exercise.equipment}</Text>
            </View>
            <Pressable onPress={onClose} style={appStyles.exerciseDetailsClose} accessibilityLabel="Close">
              <Text style={appStyles.exerciseDetailsCloseText}>×</Text>
            </Pressable>
          </View>

          {showWebAnimation && exercise.animationId ? (
            <View style={appStyles.exerciseAnimationStage}>
              <ExerciseAnimation
                exerciseId={exercise.animationId}
                isPlaying={isPlaying}
                className="liftlog-anim-stage"
              />
              <Pressable
                onPress={() => setIsPlaying((playing) => !playing)}
                style={appStyles.exerciseAnimationToggle}
                accessibilityRole="button"
                accessibilityLabel={isPlaying ? 'Pause animation' : 'Play animation'}
              >
                <Text style={appStyles.exerciseAnimationToggleText}>
                  {isPlaying ? 'Pause' : 'Play'}
                </Text>
              </Pressable>
            </View>
          ) : exercise.imageUrl ? (
            <Image source={{ uri: exercise.imageUrl }} style={appStyles.exerciseDetailsImage} resizeMode="contain" />
          ) : null}

          <View style={appStyles.exerciseDetailsTabs}>
            <Pressable
              onPress={() => setTab('muscles')}
              style={[appStyles.exerciseDetailsTab, tab === 'muscles' && appStyles.exerciseDetailsTabActive]}
            >
              <Text style={[appStyles.exerciseDetailsTabText, tab === 'muscles' && appStyles.exerciseDetailsTabTextActive]}>Muscle groups</Text>
            </Pressable>
            <Pressable
              onPress={() => setTab('instructions')}
              style={[appStyles.exerciseDetailsTab, tab === 'instructions' && appStyles.exerciseDetailsTabActive]}
            >
              <Text style={[appStyles.exerciseDetailsTabText, tab === 'instructions' && appStyles.exerciseDetailsTabTextActive]}>How to do</Text>
            </Pressable>
          </View>

          <ScrollView style={appStyles.exerciseDetailsContent} contentContainerStyle={appStyles.exerciseDetailsContentInner}>
            {tab === 'muscles' ? (
              <>
                <View style={appStyles.exerciseDetailsSection}>
                  <Text style={appStyles.exerciseDetailsLabel}>Target muscle groups</Text>
                  <Text style={appStyles.exerciseDetailsBody}>{targets}</Text>
                </View>
                {exercise.secondaryMuscles?.length ? (
                  <View style={appStyles.exerciseDetailsSection}>
                    <Text style={appStyles.exerciseDetailsLabel}>Secondary muscles</Text>
                    <Text style={appStyles.exerciseDetailsBody}>{pretty(exercise.secondaryMuscles, '')}</Text>
                  </View>
                ) : null}
                <View style={appStyles.exerciseDetailsSection}>
                  <Text style={appStyles.exerciseDetailsLabel}>Body part</Text>
                  <Text style={appStyles.exerciseDetailsBody}>{bodyParts}</Text>
                </View>
                <View style={appStyles.exerciseDetailsSection}>
                  <Text style={appStyles.exerciseDetailsLabel}>Equipment</Text>
                  <Text style={appStyles.exerciseDetailsBody}>{equipment}</Text>
                </View>
              </>
            ) : exercise.instructions?.length ? (
              <View style={appStyles.exerciseDetailsSection}>
                {exercise.instructions.map((instruction, index) => (
                  <View key={`${exercise.id}-instruction-${index}`} style={appStyles.exerciseInstructionRow}>
                    <View style={appStyles.exerciseInstructionNumber}>
                      <Text style={appStyles.exerciseInstructionNumberText}>{index + 1}</Text>
                    </View>
                    <Text style={appStyles.exerciseDetailsBody}>
                      {instruction.replace(/^Step:\s*\d+\s*/i, '')}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={appStyles.exerciseDetailsBody}>Instructions are not available for this exercise.</Text>
            )}
            <Text style={appStyles.exerciseDetailsAttribution}>Animated exercises by LiftLog Animator</Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  )
}
