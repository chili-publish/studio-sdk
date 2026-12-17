// FramePropertiesDto
import { BarcodeCharacterSet, BarcodeErrorCorrectionLevel, BarcodeType, QuietZone } from './BarcodeTypes';
import { ColorUsage } from './ColorStyleTypes';
import { HasOverrideState, Id, PropertyState } from './CommonTypes';
import { GradientUsage } from './GradientStyleTypes';
import { ComponentGridSettings } from '../types/ComponentGridTypes';
import {
    CornerRadiusAll,
    CornerRadiusNone,
    CornerRadiusOnly,
    ShapeFrameSource,
    ShapeType,
    ShapeContainerProperties,
    StrokeLineStyle,
} from './ShapeTypes';

export type FrameLayoutType = {
    id: Id;
    layoutId: Id;
    horizontal: FrameAnchor;
    vertical: FrameAnchor;
    x: PropertyState<number>;
    y: PropertyState<number>;
    width: PropertyState<number>;
    height: PropertyState<number>;
    rotationDegrees: PropertyState<number>;
    scaleX: PropertyState<number>;
    scaleY: PropertyState<number>;
    isVisible: PropertyState<boolean>;
    fitMode: PropertyState<FitMode>;
    fitModePosition: PropertyState<FitModePosition>;
    smartCropSettings: PropertyState<SmartCropSettings>;
    hasImageCrop: PropertyState<boolean>;
    hasFrameSubjectArea: PropertyState<boolean>;
    minCopyfitting: PropertyState<number>;
    maxCopyfitting: PropertyState<number>;
    enableCopyfitting: PropertyState<boolean>;
    autoGrow: AutoGrowSettings;
    isShowingCustomCroppedAsset: boolean;
    customCroppedAssetCount: number;
    subjectId: PropertyState<Id | null>;
    componentGridSettings: PropertyState<ComponentGridSettings>;
    componentFit: PropertyState<ComponentFitEnum>;
} | null;

//Frame.image
export type FrameType = {
    id: Id;
    name: string;
    type: FrameTypeEnum;
    // `imageUrl` is not generic: should be removed from model
    imageUrl: string;
    blendMode: string;
    opacity: number;
};

export type Frame = TextFrame | ImageFrame | ShapeFrame | BarcodeFrame | ComponentFrame | ComponentGridFrame;

/**
 * A point relative to the image (`0` to `1` on both axes).
 */
export type SmartCropPoint = {
    x: number;
    y: number;
};

/**
 * A rectangle relative to the image (`0` to `1` on both axes).
 */
export type SmartCropArea = {
    x: number;
    y: number;
    width: number;
    height: number;
};

export type SmartCropSubjectType = {
    subjectTypeId: string;
    name?: string;
    manualCropMetadata?: SmartCropData;
};

/**
 * The smart crop analysis of an image frame's asset.
 */
export type SmartCropData = {
    pointOfInterest: SmartCropPoint;
    subjectArea: SmartCropArea;
    subjectTypes?: SmartCropSubjectType[];
};

export type ImageFrameVariableSource = {
    type: ImageSourceTypeEnum.variable;
    id: Id;
    /** Sent by the engine when the asset has smart crop data. */
    smartCropData?: SmartCropData;
};

/**
 * @deprecated Setting an image from a plain url should no longer be used. Use `ImageFrameConnectorSource` or
 * `ImageFrameBrandkitMediaSource` instead.
 */
export type ImageFrameUrlSource = {
    type: ImageSourceTypeEnum.url;
    url: string;
    /** Sent by the engine when the asset has smart crop data. */
    smartCropData?: SmartCropData;
};

export type ImageFrameConnectorSource = {
    type: ImageSourceTypeEnum.connector;
    assetId: Id;
    id: Id;
    /** Sent by the engine when the asset has smart crop data. */
    smartCropData?: SmartCropData;
};

export type ImageFrameBrandkitMediaSource = {
    type: ImageSourceTypeEnum.brandKitMedia;
    name: string;
    /** Sent by the engine when the asset has smart crop data. */
    smartCropData?: SmartCropData;
};

export type ImageFrameSource =
    ImageFrameConnectorSource | ImageFrameVariableSource | ImageFrameUrlSource | ImageFrameBrandkitMediaSource;

// used by new getter methods
export type ImageFrame = {
    id: Id;
    name: string;
    opacity: number;
    type: FrameTypeEnum.image;
    src?: ImageFrameSource;
    blendMode: BlendMode;
    dropShadowSettings?: DropShadowSettings;
    container: {
        source: ShapeFrameSource;
        properties: ShapeContainerProperties;
    };
};

export type ShapeFrame = {
    id: Id;
    name: string;
    opacity: number;
    type: FrameTypeEnum.shape;
    blendMode: BlendMode;
    shapeProperties: {
        enableFill: boolean;
        fillColor: ColorUsage;
        enableStroke: boolean;
        strokeWeight: number;
        strokeColor: ColorUsage;
        /**
         * @experimental This property is experimental and may be changed in the future.
         */
        strokeLineStyle?: StrokeLineStyle;
        allCornersSame: boolean;
        fillOverprint: boolean;
        strokeOverprint: boolean;
    };
    src: {
        type: ShapeType;
        // present for `rectangle` and `polygon`, absent for `ellipse` and `custom`
        cornerRadius?: CornerRadiusNone | CornerRadiusAll | CornerRadiusOnly;
        // present for `polygon` only
        sides?: number;
        // present for `custom` only; an SVG-style path string (`M`/`L`/`C`/`Z` commands only)
        // in coordinates relative to the frame (`0` to `1`), not absolute units
        path?: string;
    };
    dropShadowSettings?: DropShadowSettings;
    gradient?: GradientUsage;
};

export enum TextFlowItemType {
    paragraph = 'paragraph',
    span = 'span',
    text = 'text',
    variable = 'variable',
}

/**
 * Starts a paragraph. `style` holds the paragraph's local formatting in the document format.
 */
export type ParagraphTextFlowItem = {
    type: TextFlowItemType.paragraph;
    paragraphStyleId?: Id;
    style?: Record<string, unknown>;
};

/**
 * Starts a span. `style` holds the span's local formatting in the document format.
 */
export type SpanTextFlowItem = {
    type: TextFlowItemType.span;
    characterStyleId?: Id;
    style?: Record<string, unknown>;
};

export type TextTextFlowItem = {
    type: TextFlowItemType.text;
    text: string;
};

export type VariableTextFlowItem = {
    type: TextFlowItemType.variable;
    id: Id;
};

/**
 * One item of the `textContent` of a `Next.TextFrame`, in document order.
 */
export type TextFlowItem = ParagraphTextFlowItem | SpanTextFlowItem | TextTextFlowItem | VariableTextFlowItem;

export type TextFrame = {
    id: Id;
    name: string;
    opacity: number;
    type: FrameTypeEnum.text;
    textContent: string;
    paddingLeft: number;
    paddingTop: number;
    paddingRight: number;
    paddingBottom: number;
    numberOfColumns: number;
    columnGap: number;
    textDirection: TextDirection;
    flowDirection: FlowDirection;
    verticalAlign: VerticalAlign;
    textStroke: boolean;
    textStrokeWeight: number;
    textStrokeColor: number;
    hasClippingPath: boolean;
    blendMode: BlendMode;
    dropShadowSettings?: DropShadowSettings;
    hasVariable?: boolean;
};

export type BarcodeFrame = {
    id: Id;
    name: string;
    opacity: number;
    type: FrameTypeEnum.barcode;
    blendMode: BlendMode;
    barcodeProperties: {
        enableBars: boolean;
        enableBackground: boolean;
        backgroundColor: ColorUsage;
        enableBarColor: boolean;
        barColor: ColorUsage;
        enableText: boolean;
        barHeight: number;
        magnification: number;
        quietZone: QuietZone;
        errorCorrectionLevel?: BarcodeErrorCorrectionLevel;
        characterSet?: BarcodeCharacterSet;
        drawStartStopChars: boolean;
        barcodeOverprint: boolean;
        backgroundOverprint: boolean;
    };
    src?: BarcodeSource;
    barcodeType: BarcodeType;
    dropShadowSettings?: DropShadowSettings;
};

export type BarcodeSource = BarcodeVariableSource | BarcodeTextSource;

export type BarcodeVariableSource = {
    type: BarcodeSourceTypeEnum.variable;
    id: Id;
};

export type BarcodeTextSource = {
    type: BarcodeSourceTypeEnum.text;
    text: string;
};

export type ComponentFrame = {
    id: Id;
    name: string;
    opacity: number;
    type: FrameTypeEnum.component;
    blendMode: BlendMode;
    src: ComponentFrameSource;
    variableMappings: VariableMapping[];

    /**
     * @deprecated Use `componentFit` on frame properties instead. This property is deprecated and will be removed in a future version.
     * How the component fits within the frame.
     */
    fitMode: ComponentFitEnum;
};

export type ComponentGridFrame = {
    id: Id;
    name: string;
    opacity: number;
    type: FrameTypeEnum.componentGrid;
    blendMode: BlendMode;
    dataSourceVariableId?: Id | null;
    src?: ComponentFrameSource | null;
    variableMappings: GridVariableMapping;
};

export type GridVariableMapping = {
    mappings: Record<string, VariableMapping[] | null>;
};

export type ComponentSource = ConnectorComponentSource;

export type ConnectorComponentSource = {
    type: ComponentSourceTypeEnum.connector;
    id: Id;
    assetId: Id | null;
};

/**
 * A component source as the frame getters answer it: the source and the version of the component.
 */
export type ComponentFrameSource = ComponentSource & {
    version?: string;
};

export type VariableMapping = {
    source: Id;
    target: Id;
    sourceField?: string;
};

export enum ComponentFitEnum {
    /**
     * The component resizes to fit the frame size.
     */
    resize = 'resize',

    /**
     * The component scales to fit the frame size while maintaining its aspect ratio.
     */
    scale = 'scale',

    /**
     * The component first scales to fit the frame size while maintaining its aspect ratio,
     * then resizes to fill the remaining space.
     */
    scaleAndResize = 'scaleAndResize',
}

export type CropSettings = {
    left: number;
    top: number;
    width: number;
    height: number;
    rotationDegrees: number;
    type: 'default';
};

export type NoCropSettings = {
    type: 'noCrop';
};

export type AutoGrowSettings = {
    enabled: PropertyState<boolean>;
    minWidth: PropertyState<number>;
    maxWidth: PropertyState<number>;
    minHeight: PropertyState<number>;
    maxHeight: PropertyState<number>;
    directions: PropertyState<Array<AutoGrowDirection>>;
};

export interface AutoGrowDeltaUpdate {
    enabled?: {
        value: boolean;
    };
    minWidth?: {
        value: string | null;
    };
    maxWidth?: {
        value: string | null;
    };
    minHeight?: {
        value: string | null;
    };
    maxHeight?: {
        value: string | null;
    };
    directions?: {
        value: Array<AutoGrowDirection>;
    };
}

export type DropShadowSettings = {
    enabled: boolean;
    distance: number;
    angleDegrees: number;
    blurRadius: number;
    color: ColorUsage;
    angleType?: AngleType;
};

export enum AngleType {
    local = 'local',
}

export interface ShadowSettingsDeltaUpdate {
    distance?: {
        value: string;
    };
    angleDegrees?: {
        value: number;
    };
    blurRadius?: {
        value: number;
    };
    enabled?: {
        value: boolean;
    };
    color?: {
        value: ColorUsage;
    };
}

export enum AutoGrowDirection {
    top = 'top',
    bottom = 'bottom',
    left = 'left',
    right = 'right',
}

export enum ImageSourceTypeEnum {
    /**
     * @deprecated Setting an image from a plain url should no longer be used. Use `connector` or `brandKitMedia` instead.
     */
    url = 'url',
    variable = 'variable',
    connector = 'connector',
    brandKitMedia = 'brandKitMedia',
}

export enum ComponentSourceTypeEnum {
    connector = 'connector',
}

export enum FrameTypeEnum {
    text = 'text',
    image = 'image',
    shape = 'shape',
    barcode = 'barcode',
    component = 'component',
    componentGrid = 'componentGrid',
}

export enum BarcodeSourceTypeEnum {
    variable = 'variable',
    text = 'text',
}

export enum TextDirection {
    leftToRight = 'leftToRight',
    rightToLeft = 'rightToLeft',
    auto = 'auto',
    /** @deprecated Never sent by the engine; use `auto`. */
    weak = 'weak',
}

export enum FlowDirection {
    horizontal = 'horizontal',
    vertical = 'vertical',
    onPath = 'onPath',
}

export enum VerticalAlign {
    top = 'top',
    bottom = 'bottom',
    middle = 'middle',
    justify = 'justify',
}

export enum BlendMode {
    normal = 'normal',
    /** Only sent for frames of older stored documents. */
    srcOver = 'srcOver',
    screen = 'screen',
    overlay = 'overlay',
    darken = 'darken',
    lighten = 'lighten',
    colorDodge = 'colorDodge',
    colorBurn = 'colorBurn',
    hardLight = 'hardLight',
    softLight = 'softLight',
    difference = 'difference',
    exclusion = 'exclusion',
    multiply = 'multiply',
    hue = 'hue',
    saturation = 'saturation',
    color = 'color',
    luminosity = 'luminosity',
}

export enum FitMode {
    fill = 'fill',
    fit = 'fit',
    smartCrop = 'smartCrop',
    manualCrop = 'manualCrop',
}

export enum FitModePosition {
    topLeft = 'topLeft',
    topCenter = 'topCenter',
    topRight = 'topRight',
    centerLeft = 'centerLeft',
    center = 'center',
    centerRight = 'centerRight',
    bottomLeft = 'bottomLeft',
    bottomCenter = 'bottomCenter',
    bottomRight = 'bottomRight',
}

export enum UpdateZIndexMethod {
    bringToFront = 'bringToFront',
    sendToBack = 'sendToBack',
    bringForward = 'bringForward',
    sendBackward = 'sendBackward',
}

export enum FrameAnchorType {
    relative = 'relative',
    start = 'start',
    end = 'end',
    startAndEnd = 'startAndEnd',
    center = 'center',
}

export enum AnchorTargetType {
    page = 'page',
    frame = 'frame',
}

export enum AnchorTargetEdgeType {
    start = 'start',
    end = 'end',
    center = 'center',
}

export class PageAnchorTarget {
    type = AnchorTargetType.page;
}

export class FrameAnchorTarget {
    frameId: Id;
    edge: AnchorTargetEdgeType;
    type = AnchorTargetType.frame;

    constructor(id: Id, edge: AnchorTargetEdgeType) {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        ((this.frameId = id), (this.edge = edge));
    }
}

export type AnchorTarget = PageAnchorTarget | FrameAnchorTarget;

export type RelativeFrameAnchor = {
    start: PropertyState<number>;
    end: PropertyState<number>;
    target: AnchorTarget;
    type: FrameAnchorType.relative;
} & HasOverrideState;

export type StartFrameAnchor = {
    offset: PropertyState<number>;
    target: AnchorTarget;
    type: FrameAnchorType.start;
} & HasOverrideState;

export type EndFrameAnchor = {
    offset: PropertyState<number>;
    target: AnchorTarget;
    type: FrameAnchorType.end;
} & HasOverrideState;

export type StartAndEndFrameAnchor = {
    start: PropertyState<number>;
    startTarget: AnchorTarget;
    end: PropertyState<number>;
    endTarget: AnchorTarget;
    type: FrameAnchorType.startAndEnd;
} & HasOverrideState;

export type CenterFrameAnchor = {
    offset: PropertyState<number>;
    target: AnchorTarget;
    type: FrameAnchorType.center;
} & HasOverrideState;

export type FrameAnchor =
    RelativeFrameAnchor | StartFrameAnchor | EndFrameAnchor | StartAndEndFrameAnchor | CenterFrameAnchor;

export type FrameAnchorProperties = {
    horizontal: boolean;
    type: FrameAnchorType;
    target: AnchorTarget;
    endTarget?: AnchorTarget | null;
};

export type AnchorConfiguration = {
    allowedTypes: Set<FrameAnchorType>;
    allowedFrameIds: Set<Id>;
};

export type FrameConfiguration = {
    horizontal: AnchorConfiguration;
    vertical: AnchorConfiguration;
};

export enum CropType {
    frameCrop = 'frameCrop',
    assetCrop = 'assetCrop',
}

/**
 * Image-specific editing constraints.
 */
export type ImageFrameConstraints = {
    cropAllowed: PropertyState<boolean>;
};

/**
 * Text-specific editing constraints.
 */
export type TextFrameConstraints = {
    editingAllowed: PropertyState<boolean>;
    paragraphStyles: PropertyState<IdSetManagedConstraint>;
    characterStyles: PropertyState<IdSetManagedConstraint>;
    colors: PropertyState<IdSetManagedConstraint>;
    fontSizes: PropertyState<FontSizeRangeManagedConstraint>;
};

export interface ManagedConstraint {
    allowed: boolean;
}

/**
 * A managed constraint represented by a set of allowed Id identifiers.
 *
 * Example: used to allow only a specific set of paragraph or character styles.
 * - `allowed`: If true, only the provided `ids` may be used.
 * - `ids`: The set of allowed Id values.
 */
export interface IdSetManagedConstraint extends ManagedConstraint {
    allowed: boolean;
    ids: Id[];
}

/**
 * A managed constraint that restricts allowed font sizes to a continuous range.
 *
 * - `allowed`: If true, restricts allowed font sizes to [min, max] (inclusive).
 * - `min`: The minimum allowed font size (nullable).
 * - `max`: The maximum allowed font size (nullable).
 */
export interface FontSizeRangeManagedConstraint extends ManagedConstraint {
    allowed: boolean;
    min: number | null;
    max: number | null;
}

/**
 * Frame editing constraints with optional frame-type-specific sub-properties.
 */
export type FrameConstraints = {
    selectionAllowed: PropertyState<boolean>;
    horizontalMovementAllowed: PropertyState<boolean>;
    verticalMovementAllowed: PropertyState<boolean>;
    rotationAllowed: PropertyState<boolean>;
    resizeAllowed: PropertyState<boolean>;
    proportionLocked: PropertyState<boolean>;
    /** Image-specific constraints. */
    image?: ImageFrameConstraints;
    /** Text-specific constraints. */
    text?: TextFrameConstraints;
};

/**
 * Image-specific constraints delta update.
 */
export interface ImageFrameConstraintsDeltaUpdate {
    cropAllowed?: {
        value: boolean;
    };
}

/**
 * Text-specific constraints delta update.
 */
export interface TextFrameConstraintsDeltaUpdate {
    editingAllowed?: {
        value: boolean;
    };
    paragraphStyles?: {
        value: IdSetManagedConstraint;
    };
    characterStyles?: {
        value: IdSetManagedConstraint;
    };
    colors?: {
        value: IdSetManagedConstraint;
    };
    fontSizes?: {
        value: FontSizeRangeManagedConstraint;
    };
}

/**
 * Frame constraints delta update with optional frame-type-specific sub-properties.
 */
export interface FrameConstraintsDeltaUpdate {
    selectionAllowed?: {
        value: boolean;
    };
    horizontalMovementAllowed?: {
        value: boolean;
    };
    verticalMovementAllowed?: {
        value: boolean;
    };
    rotationAllowed?: {
        value: boolean;
    };
    resizeAllowed?: {
        value: boolean;
    };
    proportionLocked?: {
        value: boolean;
    };
    /** Image-specific constraints update. */
    image?: ImageFrameConstraintsDeltaUpdate;
    /** Text-specific constraints update. */
    text?: TextFrameConstraintsDeltaUpdate;
}

export type SmartCropSettings = SmartCropSettingsV1 | SmartCropSettingsV2;

export type SmartCropSettingsV1 = {
    version: SmartCropVersion.v1;
};

export type SmartCropSettingsV2 = {
    version: SmartCropVersion.v2;
    horizontalBias: SmartCropAxisBias;
    verticalBias: SmartCropAxisBias;
};

export enum SmartCropVersion {
    v1 = 'v1',
    v2 = 'v2',
}

/**
 * Latest version of the smart crop algorithm.
 * Keep in sync with @SmartCropVersion enum.
 */
export const LATEST_SMART_CROP_VERSION = SmartCropVersion.v2;

export enum SmartCropAxisBias {
    start = 'start',
    center = 'center',
    end = 'end',
}
