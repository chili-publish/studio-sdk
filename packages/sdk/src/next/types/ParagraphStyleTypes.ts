import type * as Current from '../../types/ParagraphStyleTypes';

export type ParagraphStyle = Omit<Current.ParagraphStyle, 'startIndent' | 'endIndent'> & {
    indentStart: string;
    indentEnd: string;
};
