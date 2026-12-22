import { ColorUsage, ColorUsageUpdate } from './ColorStyleTypes';
import { VerticalAlign } from './FrameTypes';

export enum FontWeights {
    BOLD = 'Bold',
    ITALIC = 'Italic',
    REGULAR = 'Regular',
}
export enum Alignment {
    LEFT = 'left',
    CENTER = 'center',
    RIGHT = 'right',
    JUSTIFY = 'justify',
}

export enum TextPosition {
    TOP = 'top',
    CENTER = 'center',
    BOTTOM = 'bottom',
}
export enum Case {
    TO_LOWER_CASE = 'lowercase',
    TO_UPPER_CASE = 'uppercase',
    NORMAL = 'normal',
}
export enum Scripting {
    SUPERSCRIPT = 'superscript',
    SUBSCRIPT = 'subscript',
    NORMAL = 'normal',
}

export type DisplayColor = ColorUsage & {
    isApplied: boolean;
};
export interface TextProperties {
    fontKey?: string;
    fontStyle?: FontWeights;
    fontSize?: number;
    textAlign?: Alignment;
    verticalAlign?: VerticalAlign;
    underline?: boolean;
    lineThrough?: boolean;
    letterSpacing?: string;
    trackingRight?: string;
    lineHeight?: number;
    SUB_SUPER_SCRIPT?: Scripting;
    typographicCase?: Case;
    color?: DisplayColor;
    [key: string]: number | string | Record<string, unknown> | null | boolean | undefined;
}

export interface TextStyle {
    paragraph?: string;
    character?: string;
    [key: string]: number | string | Record<string, unknown> | null | boolean | undefined;
}

/**
 * The {@link SelectedTextStyles} that hold a color.
 */
type ColorTextStyles = SelectedTextStyles.COLOR | SelectedTextStyles.STROKE_COLOR | SelectedTextStyles.BACKGROUND_COLOR;

/**
 * The {@link SelectedTextStyles} the engine ignores in a text selection update.
 */
type UnsupportedTextStyles =
    | SelectedTextStyles.FONT_STYLE
    | SelectedTextStyles.LETTER_SPACING
    | SelectedTextStyles.VERTICAL_ALIGN
    | SelectedTextStyles.FILL_COLOR
    | SelectedTextStyles.DROP_SHADOW_COLOR
    | SelectedTextStyles.BLEND_MODE
    | SelectedTextStyles.OPACITY;

/**
 * The text style properties to update, keyed by the values of {@link SelectedTextStyles}
 * (the property names the engine applies, e.g. `fontSize`), not by its member names (`FONT_SIZE`).
 * The values the engine ignores, such as `opacity` and `letterSpacing`, are left out.
 *
 * The color properties (`color`, `strokeColor` and `backgroundColor`) take a {@link ColorUsageUpdate}.
 *
 * @example
 * ```ts
 * await sdk.textSelection.set({ [SelectedTextStyles.FONT_SIZE]: { value: 72 } });
 * await sdk.textSelection.set({ fontSize: { value: 72 } });
 * await sdk.textSelection.set({ color: { value: { type: ColorUsageType.brandKit, id: colorId } } });
 * ```
 */
export type TextStyleUpdateType = {
    [key in Exclude<SelectedTextStyles, UnsupportedTextStyles>]?: {
        value: key extends ColorTextStyles ? ColorUsageUpdate : number | string | boolean;
    };
};

export interface AppearanceProperties {
    blendMode?: string;
    opacity?: string;
    useFill?: boolean;
    useStroke?: boolean;
    useBackground?: boolean;
    useDropShadow?: boolean;
    fillColor?: string;
    strokeColor?: string;
    backgroundColor?: string;
    dropShadowColor?: string;
}

export interface SelectedTextStyle {
    paragraphStyleId?: string;
    characterStyleId?: string;
    fontKey?: string;
    fontSize?: number;
    typographicCase?: Case;
    kerningOn?: boolean;
    subSuperScript?: Scripting;
    trackingLeft?: number;
    trackingRight?: number;
    paragraphIndentStart?: string;
    paragraphIndentEnd?: string;
    paragraphSpaceBefore?: string;
    paragraphSpaceAfter?: string;
    textIndent?: string;
    alignToBaseLine?: boolean;
    baselineShiftValue?: string;
    lineHeight?: number;
    verticalAlign?: VerticalAlign;
    copyfittingScale?: number;
    textAlign?: HorizontalAlign;
    textAlignLast?: HorizontalAlign;
    fillOverprint?: boolean;
    strokeOverprint?: boolean;
    color?: DisplayColor;
    strokeColor?: DisplayColor;
    backgroundColor?: DisplayColor;
    fillColorApplied?: boolean;
    strokeColorApplied?: boolean;
    backgroundColorApplied?: boolean;
    strokeWidth?: number;
    underline?: boolean;
    lineThrough?: boolean;
    hasLocalFormatting: boolean;
    markedListType?: MarkedListType;
    markedListGroup?: string;
    markedListLevel?: number;
}

export enum HorizontalAlign {
    left = 'left',
    center = 'center',
    right = 'right',
    justify = 'justify',
}

export enum MarkedListType {
    none = 'none',
    bullet = 'bullet',
    number = 'number',
}

export enum SelectedTextStyleSections {
    STYLE = 'textStyle',
    PROPERTIES = 'textProperties',
    APPEARANCE = 'appearance',
}

export enum SelectedTextStyles {
    PARAGRAPH = 'paragraphStyleId',
    CHARACTER = 'characterStyleId',
    FONT_FAMILY = 'fontKey',
    FONT_STYLE = 'fontStyle',
    FONT_SIZE = 'fontSize',
    LETTER_SPACING = 'letterSpacing',
    LINE_HEIGHT = 'lineHeight',
    TEXT_ALIGN = 'textAlign',
    TEXT_ALIGN_LAST = 'textAlignLast',
    VERTICAL_ALIGN = 'verticalAlign',
    TYPOGRAPHIC_CASE = 'typographicCase',
    SUB_SUPER_SCRIPT = 'subSuperScript',
    UNDERLINE = 'underline',
    LINE_THROUGH = 'lineThrough',
    FILL_COLOR = 'fillColor',
    COLOR = 'color',
    FILL_COLOR_APPLIED = 'fillColorApplied',
    STROKE_COLOR = 'strokeColor',
    STROKE_COLOR_APPLIED = 'strokeColorApplied',
    BACKGROUND_COLOR = 'backgroundColor',
    BACKGROUND_COLOR_APPLIED = 'backgroundColorApplied',
    DROP_SHADOW_COLOR = 'dropShadowColor',
    BLEND_MODE = 'blendMode',
    OPACITY = 'opacity',
    TRACKING_RIGHT = 'trackingRight',
    BASELINE_SHIFT = 'baselineShiftValue',
    STROKE_WIDTH = 'strokeWidth',
    MARKED_LIST_TYPE = 'markedListType',
    MARKED_LIST_GROUP = 'markedListGroup',
    MARKED_LIST_LEVEL = 'markedListLevel',
}

export interface UpdateStyleType {
    path: { value: number | string | Record<string, unknown> | null | boolean | undefined };
}
