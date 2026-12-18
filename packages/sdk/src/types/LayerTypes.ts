import { Id, PropertyState, VisibilityMode, VisibilityProperties } from './CommonTypes';
import { VariableWithValue } from './VariableTypes';

export type Layer = {
    id: Id;
    name: string;
    /**
     * The ids of the frames on this layer, ordered from bottom to top.
     */
    frameIds: Id[];
    /**
     * Frames on a locked layer can't be selected on the canvas. Frames added, pasted or moved to a locked layer are not selected.
     */
    isLocked: boolean;
    /**
     * Whether the layer is included in output. Like `isLocked`, it is one value per layer for the whole document:
     * it applies to every layout, isn't inherited and can't be overridden on a layout.
     * `outputMode` defaults to `sameAsVisibility`. Set it with `layer.setOutputProperties`.
     */
    outputProperties: OutputProperties;
};

/**
 * The properties of a layer on a layout.
 * `visibilityProperties.value` always holds the resolved visibility settings, including inherited ones.
 * `visibilityProperties.isOverride` is `true` only when this layout sets the visibility of this layer itself.
 * It is `false` on the top layout, and `false` when a child layout inherits visibility from its parent.
 */
export type LayerProperties = {
    layerId: Id;
    visibilityProperties: PropertyState<VisibilityProperties>;
};

/**
 * The visibility settings of a layer to change on a layout. Omitted fields stay unchanged.
 * Whether a layer is included in output is set with `layer.setOutputProperties`.
 */
export type LayerPropertiesUpdate = {
    visibilityMode?: VisibilityMode;
    visibilityConditions?: VariableWithValue[];
};

/**
 * Whether a layer is included in output.
 * Omitted on read means `sameAsVisibility`.
 */
export enum LayerOutputMode {
    /** The layer is included in output when it is visible, and left out when it is hidden. */
    sameAsVisibility = 'sameAsVisibility',
    /**
     * The layer is never included in any output (PDF, PNG, JPG, GIF, MP4).
     * It still shows in the editor while it is visible.
     */
    notIncluded = 'notIncluded',
    /**
     * The layer is always included in PDF output, also when it is hidden.
     * A hidden layer is written to the PDF switched off.
     */
    alwaysIncluded = 'alwaysIncluded',
}

/**
 * Include-in-output settings of a layer, for the whole document.
 */
export type OutputProperties = {
    /** Default: `sameAsVisibility`. */
    outputMode: LayerOutputMode;
};
