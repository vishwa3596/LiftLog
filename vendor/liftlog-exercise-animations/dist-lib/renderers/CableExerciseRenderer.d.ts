import React from 'react';
import { type CableExerciseConfig, type CablePhase } from '../data/cableExercises';
export interface CableExerciseRendererProps {
    exercise: CableExerciseConfig;
    /** Exact user-entered stack weight in kg (e.g. 42.5) */
    stackWeightKg: number;
    /** Optional add-on micro-plate sitting on top of the stack (e.g. 1.25 or 2.5 kg) */
    addonPlateKg?: number;
    primaryColor: string;
    secondaryColor: string;
    strokeColor?: string;
    showPrimaryMuscle: boolean;
    showSecondaryMuscle: boolean;
    pulsePrimary: boolean;
    pulseSecondary: boolean;
    showPullPath?: boolean;
    isPlaying: boolean;
    phase: CablePhase;
    className?: string;
}
export declare const CableExerciseRenderer: React.FC<CableExerciseRendererProps>;
