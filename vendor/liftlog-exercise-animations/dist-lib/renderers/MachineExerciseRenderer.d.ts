import React from 'react';
import type { PlateSpec } from '../data/barbellExercises';
import type { MachineExerciseConfig, MachinePhase } from '../data/machineExercises';
export interface MachineExerciseRendererProps {
    exercise: MachineExerciseConfig;
    plates: PlateSpec[];
    stackWeightKg: number;
    addonPlateKg?: number;
    primaryColor: string;
    secondaryColor: string;
    strokeColor?: string;
    showPrimaryMuscle: boolean;
    showSecondaryMuscle: boolean;
    pulsePrimary: boolean;
    pulseSecondary: boolean;
    showPath?: boolean;
    isPlaying: boolean;
    phase: MachinePhase;
    className?: string;
}
export declare const MachineExerciseRenderer: React.FC<MachineExerciseRendererProps>;
