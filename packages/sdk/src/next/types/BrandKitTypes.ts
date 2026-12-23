import type * as Current from '../../types/BrandKitTypes';
import { PropertyState } from '../../types/CommonTypes';
import { ParagraphStyle } from './ParagraphStyleTypes';

/**
 * The brand kit as `get` and `set` send it.
 */
export type BrandKit = Omit<
    Current.BrandKit,
    'id' | 'version' | 'name' | 'selectedThemeName' | 'isAutoSync' | 'paragraphStyles'
> & {
    /** Not sent when the brand kit has no value. */
    id?: string;
    /** Not sent when the brand kit has no value. */
    version?: string;
    /** Not sent when the brand kit has no value. */
    name?: string;
    paragraphStyles: PropertyState<ParagraphStyle>[];
};
