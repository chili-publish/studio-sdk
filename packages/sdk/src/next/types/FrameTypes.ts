import { Id } from '../../types/CommonTypes';
import type * as Current from '../../types/FrameTypes';

export type Frame =
    | TextFrame
    | Current.ImageFrame
    | Current.ShapeFrame
    | Current.BarcodeFrame
    | ComponentFrame
    | Current.ComponentGridFrame;

export type TextFrame = Omit<Current.TextFrame, 'textContent'> & {
    textContent: Current.TextFlowItem[];
};

export type ComponentFrame = Omit<Current.ComponentFrame, 'src'> & {
    src: Current.ComponentFrameSource & { version: string };
};

export type AnchorConfiguration = {
    allowedTypes: Current.FrameAnchorType[];
    allowedFrameIds: Id[];
};

export type FrameConfiguration = {
    horizontal: AnchorConfiguration;
    vertical: AnchorConfiguration;
};
