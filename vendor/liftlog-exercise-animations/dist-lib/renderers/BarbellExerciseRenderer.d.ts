import React from 'react';
import type { AnimationPhase, BarbellExerciseConfig, PlateSpec } from '../data/barbellExercises';
export interface BarbellExerciseRendererProps {
    exercise: BarbellExerciseConfig;
    plates: PlateSpec[];
    primaryColor: string;
    secondaryColor: string;
    strokeColor?: string;
    showPrimaryMuscle: boolean;
    showSecondaryMuscle: boolean;
    pulsePrimary: boolean;
    pulseSecondary: boolean;
    showBarPath?: boolean;
    isPlaying: boolean;
    phase: AnimationPhase;
    className?: string;
}
export declare const BarbellExerciseRenderer: React.FC<BarbellExerciseRendererProps>;
