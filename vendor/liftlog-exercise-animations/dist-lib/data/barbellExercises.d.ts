export type BarbellExerciseId = 'barbell_bench_press' | 'incline_bench_press' | 'close_grip_bench' | 'overhead_press' | 'barbell_back_squat' | 'barbell_deadlift' | 'barbell_row' | 'barbell_curl';
export type ExerciseCategory = 'Push' | 'Pull' | 'Legs' | 'Arms';
export type AnimationPhase = 'auto' | 'bottom' | 'top';
export type MuscleGroup = 'pectorals' | 'upper_pectorals' | 'anterior_delts' | 'triceps' | 'quads' | 'glutes' | 'hamstrings' | 'lower_back' | 'lats' | 'upper_back' | 'biceps' | 'forearms' | 'core';
export interface PlateSpec {
    kg: number;
    color: string;
}
export type PlatePresetId = 'ipf_40' | 'ipf_60' | 'ipf_100' | 'ipf_108_5' | 'ipf_140' | 'ipf_200' | 'custom_emerald';
export interface PlatePreset {
    id: PlatePresetId;
    name: string;
    barbellTotalLabel: string;
    plates: PlateSpec[];
}
export interface BarbellExerciseConfig {
    id: BarbellExerciseId;
    name: string;
    shortName: string;
    category: ExerciseCategory;
    primaryMuscles: MuscleGroup[];
    secondaryMuscles: MuscleGroup[];
    platePreset: PlatePresetId;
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
    barPathSummary: string;
}
export declare const IPF_PLATE_COLORS: Record<number, string>;
export declare const PLATE_PRESETS: Record<PlatePresetId, PlatePreset>;
export declare const MUSCLE_LABELS: Record<MuscleGroup, string>;
export declare const BARBELL_EXERCISES: Record<BarbellExerciseId, BarbellExerciseConfig>;
export declare const AVAILABLE_PLATE_WEIGHTS: readonly [25, 20, 15, 10, 5, 2.5, 1.25, 1, 0.5];
export interface PlateCalculationResult {
    plates: PlateSpec[];
    actualTotalKg: number;
    perSideKg: number;
    isExact: boolean;
    requestedTotalKg: number;
}
/**
 * Finds the exact minimum-plate combination per side (using 0.25 kg integer units)
 * for `[25, 20, 15, 10, 5, 2.5, 1.25, 1, 0.5]` kg plates.
 * If the requested weight isn't symmetrically loadable (e.g. 25.75 kg),
 * returns `isExact: false` and snaps to the nearest achievable weight.
 */
export declare function calculatePlatesForWeight(targetTotalKg: number, barKg?: number): PlateCalculationResult;
export declare const BARBELL_EXERCISE_LIST: BarbellExerciseConfig[];
export declare const PLATE_PRESET_LIST: PlatePreset[];
export declare const EXERCISE_CATEGORIES: Array<'All' | ExerciseCategory>;
