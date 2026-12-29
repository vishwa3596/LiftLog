import type { AnimationPhase, PlatePresetId } from './barbellExercises';
import type { CableMuscleGroup } from './cableExercises';
export type MachineExerciseId = 'plate_loaded_chest_press' | 'plate_loaded_row' | 'plate_loaded_shoulder_press' | 'lat_pulldown' | 'leg_extension' | 'leg_curl' | 'barbell_hip_thrust' | 'plate_loaded_hip_thrust';
export type MachineCategory = 'Plate-Loaded' | 'Cable Stack' | 'Glutes';
export type MachineLoadType = 'plate_loaded' | 'iron_stack' | 'barbell';
export interface MachineExerciseConfig {
    id: MachineExerciseId;
    name: string;
    shortName: string;
    category: MachineCategory;
    loadType: MachineLoadType;
    primaryMuscles: CableMuscleGroup[];
    secondaryMuscles: CableMuscleGroup[];
    defaultPlatePreset: PlatePresetId;
    defaultStackPlates: number;
    colorOverrides: {
        primary: string;
        secondary: string;
        stroke: string;
    };
    phaseLabels: {
        bottom: string;
        top: string;
    };
    formCues: {
        bottom: string;
        top: string;
    };
    pathSummary: string;
}
export declare const MACHINE_EXERCISES: Record<MachineExerciseId, MachineExerciseConfig>;
export declare const MACHINE_EXERCISE_LIST: MachineExerciseConfig[];
export declare const MACHINE_CATEGORIES: Array<'All' | MachineCategory>;
export type MachinePhase = AnimationPhase;
