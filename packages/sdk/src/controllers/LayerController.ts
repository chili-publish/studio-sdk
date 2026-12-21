import { EditorAPI, Id } from '../types/CommonTypes';
import { getEditorResponseData } from '../utils/EditorResponseData';
import { Layer, LayerOutputMode, LayerProperties, LayerPropertiesUpdate } from '../types/LayerTypes';
import { UpdateZIndexMethod } from '../types/FrameTypes';

/**
 * The LayerController is responsible for all communication regarding Layers.
 * Methods inside this controller can be called by `window.SDK.layer.{method-name}`
 *
 * A document always has at least one layer.
 */
export class LayerController {
    /**
     * @ignore
     */
    #editorAPI: EditorAPI;

    /**
     * @ignore
     */
    constructor(editorAPI: EditorAPI) {
        this.#editorAPI = editorAPI;
    }

    /**
     * This method returns the list of layers in document order, from bottom to top:
     * index 0 is the bottom layer, the last layer renders on top.
     * @returns list of all layers
     */
    getAll = async () => {
        const res = await this.#editorAPI;
        return res.getLayers().then((result) => getEditorResponseData<Layer[]>(result));
    };

    /**
     * This method returns a layer by its id
     * @param layerId the id of a specific layer
     * @returns the layer
     */
    getById = async (layerId: Id) => {
        const res = await this.#editorAPI;
        return res.getLayerById(layerId).then((result) => getEditorResponseData<Layer>(result));
    };

    /**
     * This method returns the selected layer, which new and pasted frames are added to.
     * When a document is loaded, the top layer (the last one returned by `getAll`) is selected.
     * @returns the active layer
     */
    getSelected = async () => {
        const res = await this.#editorAPI;
        return res.getSelectedLayer().then((result) => getEditorResponseData<Layer>(result));
    };

    /**
     * This method returns the properties of every layer on the selected layout, in document order.
     * Each layer's `visibilityProperties.isOverride` says whether the selected layout overrides that layer's visibility.
     * @returns list of the layer properties on the selected layout
     */
    getPropertiesOnSelectedLayout = async () => {
        const res = await this.#editorAPI;
        return res
            .getLayerPropertiesOnSelectedLayout()
            .then((result) => getEditorResponseData<LayerProperties[]>(result));
    };

    /**
     * This method deselects all frames and adds a new layer on top.
     * The new layer becomes the only selected layer, so it is the active layer that new and pasted frames can be added to.
     * @returns the id of the new layer
     */
    create = async () => {
        const res = await this.#editorAPI;
        return res.addLayer().then((result) => getEditorResponseData<Id>(result));
    };

    /**
     * This method deletes layers and all frames on them. Deleting every layer is not allowed and throws an error.
     * Selected layers that aren't deleted stay selected. If all selected layers are deleted, the layer after the
     * active layer is selected. If no layer after it remains, the last remaining layer is selected.
     * An empty array does nothing, duplicate ids are ignored, and an unknown layer id throws an error before anything changes.
     * @param layerIds An array of all layer IDs you want to delete
     * @returns
     */
    removeLayers = async (layerIds: Id[]) => {
        const res = await this.#editorAPI;
        return res.deleteLayers(layerIds).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method duplicates layers together with their frames.
     * The new layers are added on top of all layers, keeping the order of the duplicated layers.
     * Each new layer gets the locked state and the properties of its layer, and a copy of each of its frames.
     * The new layers become the selected layers, the first one the active layer.
     * @param ids the ids of the layers to duplicate
     * @returns the ids of the new layers, in the order of `ids`
     */
    duplicateLayers = async (ids: Id[]) => {
        const res = await this.#editorAPI;
        return res.duplicateLayers(ids).then((result) => getEditorResponseData<Id[]>(result));
    };

    /**
     * This method locks or unlocks layers.
     * The layer selection doesn't change, so a locked layer can stay selected.
     * The frame selection doesn't change either: frames on a newly locked layer stay selected, but they can't be moved
     * or edited while the layer is locked. An ongoing edit of one of these frames, such as text editing or crop, is finished.
     * An empty array does nothing, duplicate ids are ignored, and an unknown layer id throws an error before anything changes.
     * @param layerIds An array of all layer IDs you want to lock or unlock
     * @param isLocked whether the layers should be locked
     * @returns
     */
    lockLayers = async (layerIds: Id[], isLocked: boolean) => {
        const res = await this.#editorAPI;
        return res.lockLayers(layerIds, isLocked).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method moves frames to a layer, keeping their relative order.
     * The target layer becomes the only selected layer, so it is the active layer.
     * This also applies to a locked target layer: the moved frames stay selected, and an ongoing edit of them,
     * such as text editing or crop, is finished first.
     * An empty `frameIds` array does nothing, and an unknown layer id, an unknown frame id or a negative order throws
     * an error before anything changes.
     * @param layerId the id of the target layer
     * @param frameIds An array of all frame IDs you want to move to the layer
     * @param order the position within the target layer's frames, 0 is the back.
     * When omitted or larger than the number of frames on the layer, the frames are moved to the front.
     * @returns
     */
    moveFramesToLayer = async (layerId: Id, frameIds: Id[], order?: number) => {
        const res = await this.#editorAPI;
        return res.moveFramesToLayer(layerId, frameIds, order).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method renames a layer.
     * @param layerId the id of the layer
     * @param name the new name, it is trimmed and must be non-empty and unique (case-insensitive)
     * @returns
     */
    rename = async (layerId: Id, name: string) => {
        const res = await this.#editorAPI;
        return res.renameLayer(layerId, name).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method changes the order of layers.
     * The layer list is ordered from bottom to top, so index 0 is the bottom layer.
     * Frames are restacked so each layer stays one band in the z-order.
     * @param order the index in the list to move to, from 0 to the number of layers
     * @param layerIds An array of all layer IDs you want to move to the given index
     * @returns
     */
    reorderLayers = async (order: number, layerIds: Id[]) => {
        const res = await this.#editorAPI;
        return res.reorderLayers(order, layerIds).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method moves a layer in the layer order, together with its frames.
     * Layers are ordered bottom to top, as returned by `getAll`.
     * A layer that can't move further stays where it is.
     * @param id the id of the layer
     * @param method how to move the layer: to the top or the bottom, or one layer up or down
     * @returns
     */
    setZIndex = async (id: Id, method: UpdateZIndexMethod) => {
        const res = await this.#editorAPI;
        return res.setLayerZIndex(id, method).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method selects layers, and the first one becomes the active layer. New and pasted frames are added to the active layer.
     * It also selects all frames of these layers on the selected page, including frames on locked layers.
     * If the layers have no frames on that page, all frames are deselected.
     * An empty array does nothing, duplicate ids are ignored, and an unknown layer id throws an error before anything changes.
     * @param layerIds An array of all layer IDs you want to select, the first one becomes the active layer
     * @returns
     */
    selectLayers = async (layerIds: Id[]) => {
        const res = await this.#editorAPI;
        return res.selectLayers(layerIds).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method sets the visibility of a layer on a layout.
     * The visibility mode and the visibility conditions are inherited and overridden as one block.
     * Whether a layer is included in output is not set per layout: use `setOutputProperties` for that.
     * @param layerId the id of the layer
     * @param properties the visibility settings to change, the omitted ones stay unchanged
     * @param layoutId the id of the layout, when omitted the selected layout is used
     * @returns
     */
    setProperties = async (layerId: Id, properties: LayerPropertiesUpdate, layoutId?: Id) => {
        const res = await this.#editorAPI;
        return res
            .setLayerProperties(layerId, JSON.stringify(properties), layoutId)
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method sets whether a layer is included in output.
     * It is one value per layer for the whole document, like the locked state: it applies to every layout,
     * isn't inherited and can't be overridden on a layout.
     * An unknown layer id or output mode throws an error.
     * @param layerId the id of the layer
     * @param outputMode whether the layer is included in output, `sameAsVisibility` by default
     * @returns
     */
    setOutputProperties = async (layerId: Id, outputMode: LayerOutputMode) => {
        const res = await this.#editorAPI;
        return res.setLayerOutputProperties(layerId, outputMode).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method resets the visibility of a layer on a child layout, so the layer gets it from the parent layout again
     * and its `visibilityProperties.isOverride` becomes `false`. The overrides of other layers stay unchanged.
     * Whether the layer is included in output doesn't change.
     * Nothing happens when the layout doesn't override the layer.
     * A top layout has no parent to inherit from, so it throws an error, also when it is used because it is selected.
     * An unknown layer id or layout id also throws an error.
     * @param layerId the id of the layer
     * @param layoutId the id of the layout, when omitted the selected layout is used
     * @returns
     */
    resetProperties = async (layerId: Id, layoutId?: Id) => {
        const res = await this.#editorAPI;
        return res.resetLayerProperties(layerId, layoutId).then((result) => getEditorResponseData<null>(result));
    };
}
