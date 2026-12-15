import { Id } from './CommonTypes';

export enum ClipboardContentType {
    frame = 'frame',
    unknown = 'unknown',
}

/**
 * One copied frame: the frame and, per layout id, its properties and animation on that layout,
 * all in the document's own format.
 */
export type ClipboardFrame = {
    content: Record<string, unknown>;
    layout: Record<
        Id,
        {
            frameAnimation: Record<string, unknown> | null;
            frameProperties: Record<string, unknown>;
        }
    >;
};

/**
 * The clipboard JSON of copied or cut frames.
 */
export type FramesClipboardContent = {
    frames: ClipboardFrame[];
    type: ClipboardContentType.frame;
};
