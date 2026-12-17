import type * as Current from '../../types/ParagraphStyleTypes';

export type ParagraphStyle = Omit<Current.ParagraphStyle, 'fontKey' | 'fontStyle' | 'startIndent' | 'endIndent'> & {
    /** Not sent when the paragraph style has no font. */
    fontKey?: string;
    indentStart: string;
    indentEnd: string;
};
