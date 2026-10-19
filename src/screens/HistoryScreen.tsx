import { useState } from 'react'
import { Alert, Pressable, Text, View } from 'react-native'
import * as Clipboard from 'expo-clipboard'
import { HistoryActionsModal } from '../components/HistoryActionsModal'
import { formatMinutes, formatVolumeKg, getSessionVolumeKg } from '../lib/workout'
import { appStyles } from '../styles/appStyles'
import { CompletedSession } from '../types'

type HistoryScreenProps = {
  sessions: CompletedSession[]
  onDeleteSession: (sessionId: string) => void
  onEditSession: (session: CompletedSession) => void
  onShowExerciseDetails: (exerciseId: string, name: string, primaryMuscle: string, category: string) => void
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
})

export function HistoryScreen({ sessions, onDeleteSession, onEditSession, onShowExerciseDetails }: HistoryScreenProps) {
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null)
  const [actionsSession, setActionsSession] = useState<CompletedSession | null>(null)

  const getSessionText = (session: CompletedSession) => {
    const lines = [
      session.routineName,
      dateFormatter.format(new Date(session.finishedAt)),
      timeFormatter.format(new Date(session.finishedAt)),
      formatMinutes(session.durationMinutes),
      '',
      ...session.exercises.flatMap((exercise) => [
        exercise.name,
        ...exercise.sets.filter((set) => set.completed).map((set, index) =>
          `${index + 1}. ${set.actualWeight} kg × ${set.actualReps} reps`,
        ),
        '',
      ]),
    ]
    if (session.notes) lines.push(`Note: ${session.notes}`)
    return lines.join('\n')
  }

  const copySession = async (session: CompletedSession) => {
    try {
      await Clipboard.setStringAsync(getSessionText(session))
      Alert.alert('Workout copied', 'Workout details are on your clipboard.')
    } catch {
      Alert.alert('Copy failed', 'Could not copy this workout to the clipboard.')
    }
  }

  return (
    <View style={appStyles.sectionStack}>
      <View>
        <Text style={appStyles.sectionTitle}>Workout history</Text>
        <Text style={appStyles.sectionSubtitle}>Every workout you finish stays on this phone.</Text>
      </View>

      {sessions.length === 0 ? (
        <View style={appStyles.card}>
          <Text style={appStyles.emptyStateText}>Your completed workouts will appear here.</Text>
        </View>
      ) : (
        sessions.map((session) => {
          const completedSets = session.exercises.reduce(
            (total, exercise) => total + exercise.sets.filter((set) => set.completed).length,
            0,
          )
          const volumeKg = getSessionVolumeKg(session)

          const isExpanded = expandedSessionId === session.id

          return (
            <View key={session.id} style={appStyles.historyCard}>
              <View style={appStyles.historyCardHeaderRow}>
                <Pressable
                  onPress={() => setExpandedSessionId(isExpanded ? null : session.id)}
                  style={[appStyles.historyHeading, appStyles.historyHeadingExpanded]}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isExpanded }}
                >
                  <View style={appStyles.routineHeaderTextGroup}>
                    <View style={appStyles.historyWorkoutNameTime}>
                      <Text style={appStyles.exerciseTitle}>{session.routineName}</Text>
                      <Text style={appStyles.historyTime}>{timeFormatter.format(new Date(session.finishedAt))}</Text>
                    </View>
                    <Text style={appStyles.exerciseMeta}>{dateFormatter.format(new Date(session.finishedAt))}</Text>
                  </View>
                  <View style={appStyles.historyRowRight}>
                    <Text style={appStyles.historyDuration}>{formatMinutes(session.durationMinutes)}</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => setActionsSession(session)}
                  style={appStyles.moreButton}
                  accessibilityLabel={`Options for ${session.routineName}`}
                >
                  <Text style={appStyles.moreButtonText}>···</Text>
                </Pressable>
              </View>
              {isExpanded ? (
                <>
                  <Text style={appStyles.historySummary}>
                    {session.exercises.length} exercises · {completedSets} sets · {formatVolumeKg(volumeKg)}
                  </Text>
                  {session.exercises.map((exercise) => (
                    <View key={exercise.id} style={appStyles.historyExercise}>
                      <Pressable onPress={() => onShowExerciseDetails(exercise.exerciseId, exercise.name, exercise.primaryMuscle, exercise.category)}>
                        <Text style={appStyles.historyExerciseName}>{exercise.name}</Text>
                      </Pressable>
                      <Text style={appStyles.exerciseMeta}>
                        {exercise.sets
                          .filter((set) => set.completed)
                          .map((set) => `${set.actualWeight} kg x ${set.actualReps}`)
                          .join('  ·  ') || 'No sets logged'}
                      </Text>
                    </View>
                  ))}
                  {session.notes ? <Text style={appStyles.historyNotes}>{session.notes}</Text> : null}
                </>
              ) : null}
            </View>
          )
        })
      )}
      <HistoryActionsModal
        visible={actionsSession !== null}
        workoutName={actionsSession?.routineName ?? ''}
        onClose={() => setActionsSession(null)}
        onEdit={() => {
          const session = actionsSession
          setActionsSession(null)
          if (session) onEditSession(session)
        }}
        onCopy={() => {
          const session = actionsSession
          setActionsSession(null)
          if (session) void copySession(session)
        }}
        onDelete={() => {
          const session = actionsSession
          setActionsSession(null)
          if (!session) return
          Alert.alert('Delete workout?', 'This removes it from history and recalculates previous set values.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete workout', style: 'destructive', onPress: () => {
              onDeleteSession(session.id)
              setExpandedSessionId(null)
            } },
          ])
        }}
      />
    </View>
  )
}
