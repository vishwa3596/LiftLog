import { Pressable, Text, TextInput, View } from 'react-native'
import { appStyles } from '../styles/appStyles'
import { SwipeRevealDelete } from './SwipeRevealDelete'

type DeletableRowProps = {
  onDelete: () => void
  deletable?: boolean
}

type PlannedSetRowProps = DeletableRowProps & {
  variant: 'planned'
  index: number
  weight: string
  reps: string
  repMode: 'reps' | 'range'
  minimumReps: string
  maximumReps: string
  onWeightChange: (value: string) => void
  onRepsChange: (value: string) => void
  onRangeChange: (field: 'minimum' | 'maximum', value: string) => void
}

type LoggedSetRowProps = DeletableRowProps & {
  variant: 'active' | 'history'
  index: number
  previous: string
  weight: string
  weightPlaceholder?: string
  reps: string
  repTarget: string
  completed?: boolean
  onWeightChange: (value: string) => void
  onRepsChange: (value: string) => void
  onToggleComplete?: () => void
}

type SetEntryRowProps = PlannedSetRowProps | LoggedSetRowProps

export function SetEntryRow(props: SetEntryRowProps) {
  if (props.variant === 'planned') {
    const row = (
      <View style={appStyles.routineSetEditRow}>
        <Text style={appStyles.routineSetIndex}>{props.index + 1}</Text>
        <TextInput
          value={props.weight}
          onChangeText={props.onWeightChange}
          keyboardType="decimal-pad"
          style={[appStyles.input, appStyles.routineSetWeightInput]}
          accessibilityLabel={`Set ${props.index + 1} weight in kilograms`}
        />
        {props.repMode === 'reps' ? (
          <TextInput
            value={props.reps}
            onChangeText={props.onRepsChange}
            keyboardType="number-pad"
            style={[appStyles.input, appStyles.routineRepsSingleInput]}
            accessibilityLabel={`Set ${props.index + 1} reps`}
          />
        ) : (
          <View style={appStyles.routineRepRangeFields}>
            <TextInput
              value={props.minimumReps}
              onChangeText={(value) => props.onRangeChange('minimum', value)}
              keyboardType="number-pad"
              style={[appStyles.input, appStyles.routineSetRangeInput]}
              accessibilityLabel={`Set ${props.index + 1} minimum reps`}
            />
            <Text style={appStyles.routineRepRangeDivider}>to</Text>
            <TextInput
              value={props.maximumReps}
              onChangeText={(value) => props.onRangeChange('maximum', value)}
              keyboardType="number-pad"
              style={[appStyles.input, appStyles.routineSetRangeInput]}
              accessibilityLabel={`Set ${props.index + 1} maximum reps`}
            />
          </View>
        )}
      </View>
    )
    return props.deletable === false
      ? row
      : <SwipeRevealDelete onDelete={props.onDelete}>{row}</SwipeRevealDelete>
  }

  const row = (
    <View style={props.variant === 'history' ? appStyles.historyEditSetRow : appStyles.workoutSetRow}>
      <Text numberOfLines={1} style={appStyles.previousText} accessibilityLabel={`Set ${props.index + 1} previous weight and reps`}>
        {props.previous}
      </Text>
      <TextInput
        value={props.weight}
        onChangeText={props.onWeightChange}
        keyboardType="decimal-pad"
        placeholder={props.weightPlaceholder ?? '0'}
        placeholderTextColor="#98A39C"
        style={[appStyles.input, props.variant === 'history' ? appStyles.historyEditSetWeight : appStyles.workoutSetInput]}
        accessibilityLabel={`Set ${props.index + 1} actual weight`}
      />
      <TextInput
        value={props.reps}
        onChangeText={props.onRepsChange}
        keyboardType="number-pad"
        placeholder={props.variant === 'active' ? props.repTarget : ''}
        placeholderTextColor="#82958B"
        style={[appStyles.input, props.variant === 'history' ? appStyles.historyEditSetReps : appStyles.workoutRepsInput]}
        accessibilityLabel={`Set ${props.index + 1} actual reps`}
      />
      {props.variant === 'active' ? (
        <Pressable
          onPress={props.onToggleComplete}
          style={[appStyles.checkButton, props.completed && appStyles.checkButtonActive]}
          accessibilityLabel={props.completed ? 'Unlog set' : 'Log set'}
        >
          <Text style={[appStyles.checkButtonText, props.completed && appStyles.checkButtonTextActive]}>
            {props.completed ? '✓' : '○'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  )
  return props.deletable === false
    ? row
    : <SwipeRevealDelete onDelete={props.onDelete}>{row}</SwipeRevealDelete>
}
