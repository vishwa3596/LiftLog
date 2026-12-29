import React from 'react';
import type { PlateSpec } from '../data/barbellExercises';
import { type BodyweightExerciseConfig, type BodyweightPhase } from '../data/bodyweightExercises';
export interface BodyweightExerciseRendererProps {
    exercise: BodyweightExerciseConfig;
    /** Added dip-belt plates for weighted_pullup / weighted_dip */
    addedPlates: PlateSpec[];
    /** Stacked resistance bands (kg values, e.g. [25, 10]) for assisted_pullup / assisted_dip */
    assistanceBands: number[];
    primaryColor: string;
    secondaryColor: string;
    strokeColor?: string;
    showPrimaryMuscle: boolean;
    showSecondaryMuscle: boolean;
    pulsePrimary: boolean;
    pulseSecondary: boolean;
    showPath?: boolean;
    isPlaying: boolean;
    phase: BodyweightPhase;
    className?: string;
}
export declare const BodyweightExerciseRenderer: React.FC<BodyweightExerciseRendererProps>;
