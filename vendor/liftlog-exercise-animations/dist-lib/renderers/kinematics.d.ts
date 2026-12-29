export interface Point {
    x: number;
    y: number;
}
export declare function lerp(a: number, b: number, t: number): number;
export declare function lerpPoint(a: Point, b: Point, t: number): Point;
export declare function quadBezier(p0: Point, p1: Point, p2: Point, u: number): Point;
/**
 * Exact CSS/Rive-compatible cubic-bezier easing evaluator (Newton-Raphson).
 */
export declare function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number;
/**
 * Smooth rep-cycle envelope returning t in [0, 1]:
 * 0 = top / lockout / start, 1 = bottom / stretch / peak depending on lift.
 */
export declare function repCycleProgress(cyclePos: number): number;
/**
 * Solve 2-bone planar IK for jointA -> midJoint -> jointB.
 */
export declare function solveTwoBoneIK(origin: Point, target: Point, lenA: number, lenB: number, bendDirection?: 1 | -1): {
    mid: Point;
    end: Point;
};
/**
 * Build a smooth anatomical muscle belly SVG path offset to one side of a limb segment (a -> b).
 * `side` = +1 or -1 picks which side of the bone the muscle sits on.
 */
export declare function buildLimbMusclePath(a: Point, b: Point, side: 1 | -1, thickness: number, startFrac?: number, endFrac?: number, baseOffset?: number): string;
/** Build a smooth rotated oval path centered at (cx, cy) */
export declare function buildOvalPath(cx: number, cy: number, rx: number, ry: number, angleRad?: number): string;
