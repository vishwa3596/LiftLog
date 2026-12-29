import React from 'react';
import { type AnimationPhase, type BarbellExerciseId, type PlateSpec } from '../data/barbellExercises';
import { type BodyweightExerciseId } from '../data/bodyweightExercises';
import { type CableExerciseId } from '../data/cableExercises';
import { type DumbbellExerciseId } from '../data/dumbbellExercises';
import { type MachineExerciseId } from '../data/machineExercises';
import './styles.css';
export type ExerciseAnimationId = BarbellExerciseId | CableExerciseId | MachineExerciseId | DumbbellExerciseId | BodyweightExerciseId;
export interface ExerciseAnimationProps {
    /** Exercise identifier from BARBELL_EXERCISES, CABLE_EXERCISES, or MACHINE_EXERCISES */
    exerciseId: ExerciseAnimationId;
    /** Total load in kg (auto-solves plates for barbell/plate-loaded, or maps onto slim iron stack) */
    weightKg?: number;
    /** Override bar weight in kg for barbell/plate-loaded lifts (defaults to 20 for barbell, 0 for plate-loaded) */
    barWeightKg?: number;
    /** Explicit per-side plate stack override (bypasses auto-calculation from weightKg) */
    plates?: PlateSpec[];
    /** Optional add-on micro-plate sitting on top of the iron stack (e.g. 1.25 or 2.5 kg) */
    addonPlateKg?: number;
    /** Stacked resistance bands (kg array, e.g. [25, 10]) for assisted pull-ups & dips */
    assistanceBands?: number[];
    /** Override primary muscle highlight color */
    primaryColor?: string;
    /** Override secondary muscle highlight color */
    secondaryColor?: string;
    /** Override minimalist lifter & equipment outline stroke color */
    strokeColor?: string;
    showPrimaryMuscle?: boolean;
    showSecondaryMuscle?: boolean;
    pulsePrimary?: boolean;
    pulseSecondary?: boolean;
    showPath?: boolean;
    isPlaying?: boolean;
    phase?: AnimationPhase;
    className?: string;
}
export declare const ExerciseAnimation: React.FC<ExerciseAnimationProps>;
