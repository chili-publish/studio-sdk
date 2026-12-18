import { Id } from '../../types/CommonTypes';
import type * as Current from '../../types/FrameTypes';
import { BarcodeType } from './BarcodeTypes';

export type Frame = TextFrame | ImageFrame | ShapeFrame | BarcodeFrame | ComponentFrame | ComponentGridFrame;

/**
 * Drop shadow settings as the frame getters send them.
 */
export type DropShadowSettings = Omit<Current.DropShadowSettings, 'angleType'> & {
    angleType: Current.AngleType;
};

export type TextFrame = Omit<
    Current.TextFrame,
    | 'textContent'
    | 'numberOfColumns'
    | 'columnGap'
    | 'textStroke'
    | 'textStrokeWeight'
    | 'textStrokeColor'
    | 'dropShadowSettings'
> & {
    textContent: Current.TextFlowItem[];
    /** Not sent when the frame has no value. */
    numberOfColumns?: number;
    /** Not sent when the frame has no value. */
    columnGap?: number;
    dropShadowSettings?: DropShadowSettings;
};

export type ImageFrame = Omit<Current.ImageFrame, 'dropShadowSettings'> & {
    dropShadowSettings?: DropShadowSettings;
};

export type ShapeFrame = Omit<Current.ShapeFrame, 'dropShadowSettings'> & {
    dropShadowSettings?: DropShadowSettings;
};

export type BarcodeFrame = Omit<Current.BarcodeFrame, 'barcodeProperties' | 'barcodeType' | 'dropShadowSettings'> & {
    barcodeProperties: Omit<Current.BarcodeFrame['barcodeProperties'], 'enableBarColor'>;
    barcodeType: BarcodeType;
    dropShadowSettings?: DropShadowSettings;
};

/**
 * A component source as the frame getters send it.
 */
export type ComponentFrameSource = Omit<Current.ComponentSource, 'assetId'> & {
    assetId: Id;
    /** The version of the component, `''` when it has none. */
    version: string;
};

export type ComponentFrame = Omit<Current.ComponentFrame, 'src' | 'fitMode'> & {
    src: ComponentFrameSource;
};

export type ComponentGridFrame = Omit<Current.ComponentGridFrame, 'src'> & {
    src?: ComponentFrameSource | null;
};

export type AnchorConfiguration = {
    allowedTypes: Current.FrameAnchorType[];
    allowedFrameIds: Id[];
};

export type FrameConfiguration = {
    horizontal: AnchorConfiguration;
    vertical: AnchorConfiguration;
};
