import { ActiveWorkoutSet } from '../types'
import { SetEntryRow } from './SetEntryRow'

type WorkoutSetRowProps = {
  set: ActiveWorkoutSet
  index: number
  repMode: 'reps' | 'range'
  onChange: (field: 'actualWeight' | 'actualReps', value: string) => void
  onToggleComplete: () => void
  onDeleteSet: () => void
}

export function WorkoutSetRow({ set, index, repMode, onChange, onToggleComplete, onDeleteSet }: WorkoutSetRowProps) {
  const repTarget = repMode === 'range'
    ? set.targetRepRange ?? `${Math.max(1, set.targetReps - 2)}-${set.targetReps}`
    : String(set.targetReps)

  return (
    <SetEntryRow
      variant="active"
      onDelete={onDeleteSet}
      index={index}
      previous={set.previousLabel}
      weight={set.actualWeight}
      weightPlaceholder={String(set.targetWeight || 0)}
      reps={set.actualReps}
      repTarget={repTarget}
      completed={set.completed}
      onWeightChange={(value) => onChange('actualWeight', value)}
      onRepsChange={(value) => onChange('actualReps', value)}
      onToggleComplete={onToggleComplete}
    />
  )
}
