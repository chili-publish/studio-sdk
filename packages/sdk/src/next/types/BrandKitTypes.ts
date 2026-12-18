import type * as Current from '../../types/BrandKitTypes';
import { PropertyState } from '../../types/CommonTypes';
import { ParagraphStyle } from './ParagraphStyleTypes';

export type BrandKit = Omit<Current.BrandKit, 'paragraphStyles'> & {
    paragraphStyles: PropertyState<ParagraphStyle>[];
};
