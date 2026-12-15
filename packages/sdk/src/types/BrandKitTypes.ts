import { CharacterStyle } from './CharacterStyleTypes';
import { APIColorType, DocumentColor } from './ColorStyleTypes';
import { Id, PropertyState } from './CommonTypes';
import { DocumentFontFamily } from './FontTypes';
import { DocumentGradient } from './GradientStyleTypes';
import { ParagraphStyle } from './ParagraphStyleTypes';
import { Alignment, Case, Scripting } from './TextStyleTypes';

export type RGB = { r: number; g: number; b: number };
export type CMYK = { c: number; m: number; y: number; k: number };

type BaseBrandKitColor = { name: string; guid: string };

export type RGBColorValue = BaseBrandKitColor & { value: RGB | null; type: APIColorType.rgb };
export type CMYKColorValue = BaseBrandKitColor & { value: CMYK | null; type: APIColorType.cmyk };
export type HEXColorValue = BaseBrandKitColor & { value: string | null; type: APIColorType.hex };

export type SpotRGBColorValue = BaseBrandKitColor & {
    displayValue: RGB | null;
    value: string | null;
    type: APIColorType.spotRgb;
};
export type SpotCMYKColorValue = BaseBrandKitColor & {
    displayValue: CMYK | null;
    value: string | null;
    type: APIColorType.spotCmyk;
};
export type SpotHEXColorValue = BaseBrandKitColor & {
    displayValue: string | null;
    value: string | null;
    type: APIColorType.spotHex;
};

export type APIBrandKitColor =
    RGBColorValue | CMYKColorValue | HEXColorValue | SpotRGBColorValue | SpotCMYKColorValue | SpotHEXColorValue;

export type APIBrandKitFont = {
    fontFamilyId: string;
    fontFamilyBrandKitGuid?: string | null;
    fontConnectorId?: string | null;
};

export type APIBrandKitCharacterStyle = {
    name: string;
    brandKitFontFamilyGuid?: string | null;
    fontStyleId?: string | null;
    fontSize?: number | null;
    typographicCase?: Case | null;
    kerningOn?: boolean | null;
    subSuperScript?: Scripting | null;
    trackingLeft?: number | null;
    trackingRight?: number | null;

    textIndent?: string | null;

    baselineShiftValue?: string | null;
    lineHeight?: number | null;
    fillOverprint?: boolean | null;
    strokeOverprint?: boolean | null;

    brandKitColorGuid?: string | null;
    fillColorApplied?: boolean | null;

    textStrokeColorGuid?: string | null;
    textStrokeColorApplied?: boolean | null;
    textStrokeWidth?: number | null;

    underline?: boolean | null;
    lineThrough?: boolean | null;
};

export type APIBrandKitParagraphStyle = {
    name: string;
    brandKitFontFamilyGuid: string;
    fontStyleId: string;
    fontSize: number;
    typographicCase: Case | null;
    kerningOn?: boolean | null;
    subSuperScript: Scripting | null;
    trackingLeft?: number | null;
    trackingRight?: number | null;

    textAlign?: Alignment | null;

    textIndent?: string | null;

    baselineShiftValue?: string | null;
    lineHeight: number;
    fillOverprint?: boolean | null;
    strokeOverprint?: boolean | null;

    brandKitColorGuid: string;
    fillColorApplied?: boolean | null;

    textStrokeColorGuid?: string | null;
    textStrokeColorApplied?: boolean | null;
    textStrokeWidth?: number | null;

    underline?: boolean | null;
    lineThrough?: boolean | null;
};

export type BrandKitMedia = {
    name: string;
    remoteConnectorId: Id;
    assetId: Id;
};

export type APIBrandKitMedia = {
    name: string;
    mediaConnectorId?: Id | null;
    mediaId?: Id | null;
};

export type BrandKitComponent = {
    componentId: Id;
    name: string;
    description?: string | null;
};

export type APIBrandKitComponent = {
    componentId: Id;
    name: string;
    description?: string | null;
    guid?: string | null;
};

export type APIBrandKitTheme = {
    id: Id;
    name: string;
    inheritedFrom: string | null;
    dateCreated: string | null;
    lastModifiedDate: string | null;
    colors: APIBrandKitColor[];
    characterStyles: APIBrandKitCharacterStyle[];
    paragraphStyles: APIBrandKitParagraphStyle[];
    media: APIBrandKitMedia[];
};

export type APIBrandKit = {
    id: Id;
    name: string | null;
    dateCreated: string;
    lastModifiedDate: string;
    fonts?: APIBrandKitFont[] | null;
    colors?: APIBrandKitColor[] | null;
    characterStyles?: APIBrandKitCharacterStyle[] | null;
    paragraphStyles?: APIBrandKitParagraphStyle[] | null;
    media?: APIBrandKitMedia[] | null;
    components?: APIBrandKitComponent[] | null;
    themes?: APIBrandKitTheme[] | null;
};

export type BrandKit = {
    id: string | null;
    version: string | null;
    name: string | null;
    /** @deprecated Never sent by the engine; the active theme name comes with the `brandKitThemeChanged` event. */
    selectedThemeName?: string | null;
    colors: PropertyState<DocumentColor>[];
    gradients: PropertyState<DocumentGradient>[];
    fontFamilies: PropertyState<DocumentFontFamily>[];
    characterStyles: PropertyState<CharacterStyle>[];
    paragraphStyles: PropertyState<ParagraphStyle>[];
    media: PropertyState<BrandKitMedia>[];
    components: PropertyState<BrandKitComponent>[];
    /** @deprecated Never sent by the engine. */
    isAutoSync?: boolean | null;
};
