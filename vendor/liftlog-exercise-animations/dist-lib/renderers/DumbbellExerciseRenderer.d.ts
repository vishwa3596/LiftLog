import React from 'react';
import type { DumbbellExerciseConfig, DumbbellPhase } from '../data/dumbbellExercises';
export interface DumbbellExerciseRendererProps {
    exercise: DumbbellExerciseConfig;
    /** Weight per dumbbell in kg (2.5 kg increments; scales dumbbell size) */
    dumbbellKg: number;
    primaryColor: string;
    secondaryColor: string;
    strokeColor?: string;
    showPrimaryMuscle: boolean;
    showSecondaryMuscle: boolean;
    pulsePrimary: boolean;
    pulseSecondary: boolean;
    showPath?: boolean;
    isPlaying: boolean;
    phase: DumbbellPhase;
    className?: string;
}
export declare const DumbbellExerciseRenderer: React.FC<DumbbellExerciseRendererProps>;
