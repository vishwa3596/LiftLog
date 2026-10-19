import { Text, TextInput, View } from 'react-native'
import { ExercisePlan } from '../types'
import { appStyles } from '../styles/appStyles'

type ExercisePlanFieldsProps = {
  plan: ExercisePlan
  onChange: (plan: ExercisePlan) => void
}

export const defaultExercisePlan = (): ExercisePlan => ({
  setCount: '1',
  repRange: '8-10',
  weight: '0',
})

export function ExercisePlanFields({ plan, onChange }: ExercisePlanFieldsProps) {
  const update = (field: keyof ExercisePlan, value: string) => onChange({ ...plan, [field]: value })

  return (
    <View style={appStyles.exercisePlanFields}>
      <View style={appStyles.exercisePlanGrid}>
        <View style={appStyles.exercisePlanField}>
          <Text style={appStyles.exercisePlanLabel}>Sets</Text>
          <TextInput
            value={plan.setCount}
            onChangeText={(value) => update('setCount', value.replace(/[^0-9]/g, ''))}
            keyboardType="number-pad"
            style={appStyles.exercisePlanInput}
            accessibilityLabel="Number of sets"
          />
        </View>
        <View style={appStyles.exercisePlanField}>
          <Text style={appStyles.exercisePlanLabel}>Starting weight · kg</Text>
          <TextInput
            value={plan.weight}
            onChangeText={(value) => update('weight', value.replace(/[^0-9.]/g, ''))}
            keyboardType="decimal-pad"
            style={appStyles.exercisePlanInput}
            accessibilityLabel="Starting weight in kilograms"
          />
        </View>
      </View>
      <View style={appStyles.exercisePlanField}>
        <Text style={appStyles.exercisePlanLabel}>Target rep range</Text>
        <TextInput
          value={plan.repRange}
          onChangeText={(value) => update('repRange', value.replace(/[^0-9-]/g, ''))}
          keyboardType="numbers-and-punctuation"
          placeholder="8-10"
          style={appStyles.exercisePlanInputWide}
          accessibilityLabel="Target rep range"
        />
      </View>
    </View>
  )
}
