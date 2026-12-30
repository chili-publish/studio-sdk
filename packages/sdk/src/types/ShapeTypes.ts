import { ColorUsage } from './ColorStyleTypes';

export enum ShapeType {
    ellipse = 'ellipse',
    rectangle = 'rectangle',
    polygon = 'polygon',
    custom = 'custom',
}

export interface ShapeProperties {
    enableFill?: boolean;
    fillColor?: ColorUsage;
    fillOverprint?: boolean;
    enableStroke?: boolean;
    strokeColor?: ColorUsage;
    strokeOverprint?: boolean;
    strokeWeight?: number;
    /**
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeLineStyle?: StrokeLineStyle;
    /**
     * Where the stroke lies relative to the path. Default `center`.
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeAlignment?: StrokeAlignment;
    /**
     * How two segments of the stroke are joined at a corner. Default `miter`.
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeJoin?: StrokeLineJoin;
    /**
     * How far a `miter` join may reach, in stroke weights, before it is drawn as a bevel: 1 to 500. Default `32`.
     * A value outside 1..500 is refused with error code 403212.
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeMiterLimit?: number;
    allCornersSame?: boolean;
}

export interface ShapeContainerProperties {
    enableStroke: boolean;
    strokeColor: ColorUsage;
    strokeWeight: number;
    /**
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeLineStyle?: StrokeLineStyle;
    /**
     * Where the stroke lies relative to the path. Default `center`.
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeAlignment?: StrokeAlignment;
    /**
     * How two segments of the stroke are joined at a corner. Default `miter`.
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeJoin?: StrokeLineJoin;
    /**
     * How far a `miter` join may reach, in stroke weights, before it is drawn as a bevel: 1 to 500. Default `32`.
     * A value outside 1..500 is refused with error code 403212.
     * @experimental This property is experimental and may be changed in the future.
     */
    strokeMiterLimit?: number;
    allCornersSame: boolean;
}

/**
 * The cap of each dash of a stroke line style pattern.
 * @experimental This type is experimental and may be changed in the future.
 */
export enum StrokeLineCap {
    butt = 'butt',
    round = 'round',
    square = 'square',
}

/**
 * Where a stroke line style pattern starts.
 * - `fit`: every corner gets the middle of the first dash, the gaps between two corners flex.
 * - `exact`: the pattern runs from the start of the path, corners fall where they fall.
 * @experimental This type is experimental and may be changed in the future.
 */
export enum StrokeCorners {
    fit = 'fit',
    exact = 'exact',
}

/**
 * Where the stroke lies relative to the path. Applies to every stroke, solid included.
 * @experimental This type is experimental and may be changed in the future.
 */
export enum StrokeAlignment {
    inside = 'inside',
    center = 'center',
    outside = 'outside',
}

/**
 * How two segments of the stroke are joined at a corner. Applies to every stroke, solid included.
 * @experimental This type is experimental and may be changed in the future.
 */
export enum StrokeLineJoin {
    miter = 'miter',
    round = 'round',
    bevel = 'bevel',
}

/**
 * One dash and the gap after it, in stroke weights.
 * @experimental This type is experimental and may be changed in the future.
 */
export interface StrokeDashPair {
    dash: number;
    gap: number;
}

/**
 * The line style of a stroke: its dash pattern, the cap of the dashes and where the pattern starts.
 * Alignment, join and miter limit are separate stroke properties (`strokeAlignment`, `strokeJoin`, `strokeMiterLimit`).
 *
 * The style stores values only, never the name of a preset. A frame always reports every value.
 * An update changes the values it sends only: a missing value keeps the one of the frame, so
 * `{ cap: StrokeLineCap.round }` keeps the pattern and the corners, and `{ pattern: [] }` makes the
 * stroke solid. The style the update gives the frame is checked as a whole: a `butt` cap sent alone
 * on a pattern of dots is refused (403211).
 *
 * - `pattern`: 0 to 3 dash/gap pairs, in stroke weights. Lengths are finite and >= 0, a dash is 0 (a dot)
 *   or at least 1, and a pair is not 0/0. With a `butt` cap at least one dash is not 0, since a dash of 0
 *   with a `butt` cap draws nothing.
 *   An empty pattern is a solid stroke. Default `[]`.
 *   The cap adds to the dash and the gap is not shortened, a dash of 0 with a round or square cap is a dot.
 * - `cap`: default `butt`. Used by the pattern only.
 * - `corners`: default `fit`. Used by the pattern only.
 *
 * Examples: dashed `{ pattern: [{ dash: 4, gap: 3 }], cap: StrokeLineCap.butt }`,
 * dotted `{ pattern: [{ dash: 0, gap: 2 }], cap: StrokeLineCap.round }`.
 * @experimental This type is experimental and may be changed in the future.
 */
export interface StrokeLineStyle {
    pattern?: StrokeDashPair[];
    cap?: StrokeLineCap;
    corners?: StrokeCorners;
}

export interface CornerRadiusUpdateModel {
    radiusAll?: number;
    topLeft?: number;
    bottomLeft?: number;
    topRight?: number;
    bottomRight?: number;
    allCornersSame?: boolean;
}

export interface CornerRadiusNone {
    type: string;
}

export interface CornerRadiusAll {
    type: string;
    radius: number;
}

export interface CornerRadiusOnly {
    type: string;
    topLeft: number;
    bottomLeft: number;
    topRight: number;
    bottomRight: number;
}

export enum CornerRadiusType {
    all = 'all',
    only = 'only',
    none = 'none',
}

export type CornerRadius = CornerRadiusNone | CornerRadiusAll | CornerRadiusOnly;

export type ShapeFrameRectSource = {
    type: ShapeType.rectangle;
    cornerRadius?: CornerRadius;
};

export type ShapeFrameEllipseSource = {
    type: ShapeType.ellipse;
};

export type ShapeFramePolygonSource = {
    type: ShapeType.polygon;
    sides?: number;
    cornerRadius?: CornerRadius;
};

export type ShapeFrameCustomSource = {
    type: ShapeType.custom;
    /**
     * The shape path is in relative coordinates to the frame,
     * with the top left corner of the frame being (0, 0) and the
     * bottom right corner being (1, 1). The path should be a valid SVG path string.
     */
    path: string;
};

export type ShapeFrameSource =
    ShapeFrameRectSource | ShapeFrameEllipseSource | ShapeFramePolygonSource | ShapeFrameCustomSource;
