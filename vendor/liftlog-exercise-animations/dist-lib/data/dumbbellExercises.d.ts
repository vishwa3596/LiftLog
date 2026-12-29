import type { AnimationPhase } from './barbellExercises';
import type { CableMuscleGroup } from './cableExercises';
export type DumbbellExerciseId = 'seated_dumbbell_shoulder_press' | 'incline_dumbbell_press' | 'flat_dumbbell_press' | 'dumbbell_lateral_raise' | 'dumbbell_bicep_curl' | 'dumbbell_hammer_curl' | 'incline_dumbbell_curl' | 'overhead_db_tricep_ext' | 'dumbbell_tricep_kickback' | 'single_arm_db_row';
export type DumbbellCategory = 'Shoulders' | 'Chest' | 'Biceps' | 'Triceps' | 'Back';
export interface DumbbellExerciseConfig {
    id: DumbbellExerciseId;
    name: string;
    shortName: string;
    category: DumbbellCategory;
    primaryMuscles: CableMuscleGroup[];
    secondaryMuscles: CableMuscleGroup[];
    /** Weight per dumbbell in kg (2.5 kg increments) */
    defaultDumbbellKg: number;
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
/** Strict 2.5 kg gym dumbbell increments (2.5 kg to 40 kg per hand) */
export declare const DUMBBELL_WEIGHT_PRESETS: readonly [2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40];
export declare const DUMBBELL_EXERCISES: Record<DumbbellExerciseId, DumbbellExerciseConfig>;
export declare const DUMBBELL_EXERCISE_LIST: DumbbellExerciseConfig[];
export declare const DUMBBELL_CATEGORIES: Array<'All' | DumbbellCategory>;
export type DumbbellPhase = AnimationPhase;
