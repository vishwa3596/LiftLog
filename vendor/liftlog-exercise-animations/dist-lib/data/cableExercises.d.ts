import type { AnimationPhase, MuscleGroup } from './barbellExercises';
export type CableExerciseId = 'cable_chest_fly' | 'cable_low_to_high_fly' | 'cable_tricep_pushdown' | 'cable_overhead_tricep_ext' | 'cable_bicep_curl' | 'cable_bayesian_curl' | 'cable_face_pull' | 'cable_rear_delt_fly';
export type CableCategory = 'Chest' | 'Triceps' | 'Biceps' | 'Rear Delts';
export type CableMuscleGroup = MuscleGroup | 'rear_delts';
export type StackZone = 'green' | 'yellow' | 'red';
export interface CableExerciseConfig {
    id: CableExerciseId;
    name: string;
    shortName: string;
    category: CableCategory;
    primaryMuscles: CableMuscleGroup[];
    secondaryMuscles: CableMuscleGroup[];
    /** Number of iron stack plates selected (1..12, each plate = 5 kg) */
    defaultStackPlates: number;
    pulleyHeight: 'high' | 'mid' | 'low';
    colorOverrides: {
        primary: string;
        secondary: string;
        stroke: string;
    };
    phaseLabels: {
        stretch: string;
        peak: string;
    };
    formCues: {
        stretch: string;
        peak: string;
    };
    pullPathSummary: string;
}
export declare const TOTAL_STACK_PLATES = 15;
export declare const MAX_STACK_KG = 100;
export declare const KG_PER_STACK_PLATE: number;
export declare function getStackPlateZone(plateNumber: number): StackZone;
export declare function weightToStackPlates(weightKg: number): number;
export declare const STACK_ZONE_COLORS: Record<StackZone, {
    stroke: string;
    label: string;
    range: string;
}>;
export declare const CABLE_MUSCLE_LABELS: Record<CableMuscleGroup, string>;
export declare const CABLE_EXERCISES: Record<CableExerciseId, CableExerciseConfig>;
export declare const CABLE_EXERCISE_LIST: CableExerciseConfig[];
export declare const CABLE_CATEGORIES: Array<'All' | CableCategory>;
export type CablePhase = AnimationPhase;
