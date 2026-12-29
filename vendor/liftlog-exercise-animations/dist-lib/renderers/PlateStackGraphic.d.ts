import React from 'react';
import type { PlateSpec } from '../data/barbellExercises';
/** Map plate weight (kg) including microplates (2.5, 1.25, 1, 0.5 kg) to radius */
export declare function plateRadius(kg: number): number;
export interface PlateStackGraphicProps {
    plates: PlateSpec[];
    scale?: number;
}
/**
 * Matte outline-only calibrated plate stack with crisp dark separators
 * and dynamic sleeve compression so large multi-plate loads stay compact.
 */
export declare const PlateStackGraphic: React.FC<PlateStackGraphicProps>;
