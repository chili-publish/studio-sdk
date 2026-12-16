import { Id } from '../../types/CommonTypes';
import type * as Current from '../../types/FrameTypes';

export type Frame = TextFrame | ImageFrame | ShapeFrame | BarcodeFrame | ComponentFrame | ComponentGridFrame;

export type DropShadowSettings = Current.DropShadowSettings & {
    angleType: 'local';
};

export type ImageFrame = Omit<Current.ImageFrame, 'dropShadowSettings'> & {
    dropShadowSettings?: DropShadowSettings;
};

export type ShapeFrame = Omit<Current.ShapeFrame, 'dropShadowSettings'> & {
    dropShadowSettings?: DropShadowSettings;
};

export type TextFrame = Omit<
    Current.TextFrame,
    'textContent' | 'textStroke' | 'textStrokeWeight' | 'textStrokeColor' | 'dropShadowSettings'
> & {
    textContent: Current.TextFlowItem[];
    /** @deprecated Never sent by the engine. */
    textStroke?: boolean;
    /** @deprecated Never sent by the engine. */
    textStrokeWeight?: number;
    /** @deprecated Never sent by the engine. */
    textStrokeColor?: number;
    dropShadowSettings?: DropShadowSettings;
};

export type BarcodeFrame = Omit<Current.BarcodeFrame, 'barcodeProperties' | 'dropShadowSettings'> & {
    barcodeProperties: Omit<Current.BarcodeFrame['barcodeProperties'], 'enableBarColor'> & {
        /** @deprecated Never sent by the engine. */
        enableBarColor?: boolean;
    };
    dropShadowSettings?: DropShadowSettings;
};

export type ComponentFrame = Omit<Current.ComponentFrame, 'src' | 'fitMode'> & {
    src: Current.ComponentFrameSource;
    /**
     * @deprecated Never sent by the engine. Use `componentFit` on frame properties instead.
     * How the component fits within the frame.
     */
    fitMode?: Current.ComponentFitEnum;
};

export type ComponentGridFrame = Omit<Current.ComponentGridFrame, 'src'> & {
    src?: Current.ComponentFrameSource | null;
};

export type AnchorConfiguration = {
    allowedTypes: Current.FrameAnchorType[];
    allowedFrameIds: Id[];
};

export type FrameConfiguration = {
    horizontal: AnchorConfiguration;
    vertical: AnchorConfiguration;
};
