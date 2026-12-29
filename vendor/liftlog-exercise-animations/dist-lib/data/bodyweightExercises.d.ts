import type { AnimationPhase, PlateSpec } from './barbellExercises';
import type { CableMuscleGroup } from './cableExercises';
export type BodyweightExerciseId = 'bodyweight_pullup' | 'assisted_pullup' | 'weighted_pullup' | 'bodyweight_dip' | 'assisted_dip' | 'weighted_dip';
export type BodyweightCategory = 'Pull-Up' | 'Dip';
export type BodyweightLoadMode = 'bodyweight' | 'assisted' | 'weighted';
export interface AssistanceBandSpec {
    kg: number;
    color: string;
    label: string;
    thickness: number;
}
export declare const ASSISTANCE_BAND_OPTIONS: AssistanceBandSpec[];
export declare const BAND_BY_KG: Record<number, AssistanceBandSpec>;
export interface BodyweightExerciseConfig {
    id: BodyweightExerciseId;
    name: string;
    shortName: string;
    category: BodyweightCategory;
    loadMode: BodyweightLoadMode;
    primaryMuscles: CableMuscleGroup[];
    secondaryMuscles: CableMuscleGroup[];
    defaultAddedPlates: PlateSpec[];
    defaultAssistanceBands: number[];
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
export declare const BODYWEIGHT_EXERCISES: Record<BodyweightExerciseId, BodyweightExerciseConfig>;
export declare const BODYWEIGHT_EXERCISE_LIST: BodyweightExerciseConfig[];
export declare const BODYWEIGHT_CATEGORIES: Array<'All' | BodyweightCategory>;
export type BodyweightPhase = AnimationPhase;
