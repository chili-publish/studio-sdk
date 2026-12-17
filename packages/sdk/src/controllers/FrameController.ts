import { BarcodeType } from '../types/BarcodeTypes';
import { ColorUsage } from '../types/ColorStyleTypes';
import type { EditorAPI, EditorResponse, Id } from '../types/CommonTypes';
import {
    AnchorTarget,
    AutoGrowDeltaUpdate,
    AutoGrowDirection,
    BlendMode,
    ComponentSource,
    CropType,
    FitMode,
    FitModePosition,
    FontSizeRangeManagedConstraint,
    FrameAnchorProperties,
    FrameAnchorType,
    FrameConfiguration,
    FrameConstraints,
    FrameConstraintsDeltaUpdate,
    FrameLayoutType,
    FrameSubjectArea,
    FrameType,
    FrameTypeEnum,
    IdSetManagedConstraint,
    ImageFrameBrandkitMediaSource,
    ImageFrameConnectorSource,
    ImageFrameManualCrop,
    ImageFrameSource,
    ImageFrameUrlSource,
    ImageSourceTypeEnum,
    ShadowSettingsDeltaUpdate,
    SmartCropSettings,
    UpdateZIndexMethod,
    VerticalAlign,
} from '../types/FrameTypes';
import { GradientDeltaUpdate, GradientUpdate } from '../types/GradientStyleTypes';
import { ShapeType, ShapeFrameSource, StrokeLineStyle } from '../types/ShapeTypes';
import { TextContent, TextRange } from '../types/TextContentTypes';
import { getEditorResponseData } from '../utils/EditorResponseData';
import { ShapeController } from './ShapeController';

/**
 * The FrameController is responsible for all communication regarding Frames.
 * Methods inside this controller can be called by `window.SDK.frame.{method-name}`
 */
export class FrameController {
    /**
     * @ignore
     */
    #editorAPI: EditorAPI;
    constraints: FrameConstraintController;
    /**
     * This variable helps to redirect shapes related methods to newly introduced ShapeController
     * to avoid any breaking changes
     */
    private shapeController: ShapeController;

    /**
     * @ignore
     */
    constructor(editorAPI: EditorAPI) {
        this.#editorAPI = editorAPI;
        this.shapeController = new ShapeController(this.#editorAPI);
        this.constraints = new FrameConstraintController(this.#editorAPI);
    }

    /**
     * This method returns the list of frames
     * @returns list of all frames
     */
    getAll = async () => {
        const res = await this.#editorAPI;
        return res.getFrames().then((result) => getEditorResponseData<FrameType[]>(result));
    };

    /**
     * This method returns the list of selected frames
     * @returns list of all selected frames
     */
    getSelected = async () => {
        const res = await this.#editorAPI;
        return res.getSelectedFrames().then((result) => getEditorResponseData<FrameType[]>(result));
    };

    /**
     * This method returns the list of frames by id
     * @param id the id of a specific page
     * @returns list of all frames by id
     */
    getAllByPageId = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFramesByPageId(id).then((result) => getEditorResponseData<FrameType[]>(result));
    };

    /**
     * This method returns a frame by its name
     * @param name the name of a specific frame
     * @returns frame properties
     */
    getByName = async (name: string) => {
        const res = await this.#editorAPI;
        return res.getFrameByName(name).then((result) => getEditorResponseData<FrameType>(result));
    };

    /**
     * This method returns a frame by its id
     * @param id the id of a specific frame
     * @returns frame properties
     */
    getById = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFrameById(id).then((result) => getEditorResponseData<FrameType>(result));
    };

    /**
     * This method returns all frame properties on current layout
     * @returns all frame properties on current layout
     */
    getPropertiesOnSelectedLayout = async () => {
        const res = await this.#editorAPI;
        return res
            .getFramePropertiesOnSelectedLayout()
            .then((result) => getEditorResponseData<FrameLayoutType[]>(result));
    };

    /**
     * This method returns frame layout properties for a given frame and layout
     * @param id the id of a specific frame
     * @param layoutId the id of a specific layout
     * @returns frame layout properties
     */
    getLayoutProperties = async (id: Id, layoutId?: Id) => {
        const res = await this.#editorAPI;
        return res
            .getFramePropertiesByFrameId(id, layoutId)
            .then((result) => getEditorResponseData<FrameLayoutType>(result));
    };

    /**
     * This method returns a list of frame properties for a given layout
     * @param id the id of a specific layout
     * @returns list of frame layout properties
     */
    getAllLayoutProperties = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFramesProperties(id).then((result) => getEditorResponseData<FrameLayoutType[]>(result));
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     */
    resetTransformation = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetSize = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will select a specific frame
     * @param id the id of a specific frame
     * @returns
     */
    select = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.selectFrames([id]).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will select multipleFrames
     * @param ids An array of all ids you want to select
     * @returns
     */
    selectMultiple = async (ids: Id[]) => {
        const res = await this.#editorAPI;
        return res.selectFrames(ids).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will deselect all frames
     * @returns
     */
    deselectAll = async () => {
        const res = await this.#editorAPI;
        return res.deselectFrames().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method changes the order of frames in the z-index list.
     * @param order the index in the list to move to
     * @param ids An array of all IDs you want to move to the given index
     * @returns
     */
    reorderFrames = async (order: number, ids: Id[]) => {
        const res = await this.#editorAPI;
        return res.reorderFrames(order, ids).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will update the z-index of a frame.
     * @param id the id of the frame you want to change the z-index of
     * @param method the z-index update method to perform
     * @returns
     */
    setZIndex = async (id: Id, method: UpdateZIndexMethod) => {
        const res = await this.#editorAPI;
        return res.setFrameZIndex(id, method).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the height of a specific frame     *
     * On an image frame with a manual crop, resizing scales the crop to cover the new size, centered: resize the
     * frame first, then set the crop (`setImageFrameManualCrop`).
     * @param id the id of a specific frame
     * @param height the string value that will be calculated (f.e. 1+1 will result in 2) The notation is in pixels
     * @returns
     */
    setHeight = async (id: Id, height: string) => {
        const res = await this.#editorAPI;
        return res.setFrameHeight(id, height).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the rotation angle of a specific frame
     * @param id the id of a specific frame
     * @param rotation the string value that will be calculated (f.e. 1+1 will result in 2) The notation is in pixels
     * @returns
     */
    setRotation = async (id: Id, rotation: string) => {
        const res = await this.#editorAPI;
        return res.setFrameRotation(id, rotation).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the width of a specific frame     *
     * On an image frame with a manual crop, resizing scales the crop to cover the new size, centered: resize the
     * frame first, then set the crop (`setImageFrameManualCrop`).
     * @param id the id of a specific frame
     * @param width the string value that will be calculated (f.e. 1+1 will result in 2) The notation is in pixels
     * @returns
     */
    setWidth = async (id: Id, width: string) => {
        const res = await this.#editorAPI;
        return res.setFrameWidth(id, width).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the x value of a specific frame
     * @param id the id of a specific frame
     * @param XValue the string value that will be calculated (f.e. 1+1 will result in 2) The notation is in pixels
     * @returns
     */
    setX = async (id: Id, XValue: string) => {
        const res = await this.#editorAPI;
        return res.setFrameX(id, XValue).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the y value of a specific frame
     * @param id the id of a specific frame
     * @param YValue the string value that will be calculated (f.e. 1+1 will result in 2) The notation is in pixels
     * @returns
     */
    setY = async (id: Id, YValue: string) => {
        const res = await this.#editorAPI;
        return res.setFrameY(id, YValue).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the frame opacity
     * @param id the id of a specific frame
     * @param opacity the opacity of the frame in range [0.0 - 1.0]
     * @returns
     */
    setOpacity = async (id: Id, opacity: number) => {
        const res = await this.#editorAPI;
        return res.setFrameOpacity(id, opacity).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will update the name of a specific frame
     * @param id the id of a specific frame
     * @param name the new name that the frame should receive
     * @returns
     */
    rename = async (id: Id, name: string) => {
        const res = await this.#editorAPI;
        return res.renameFrame(id, name).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset properties of a specific frame to their original values
     * @param id the id of the frame that needs to get reset
     * @returns
     */
    reset = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrame(id).then((result) => getEditorResponseData<null>(result));
    };
    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetX = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetY = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetRotation = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetWidth = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetHeight = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the fitMode, position and crop properties of a specific frame to its original value
     *
     * On a child layout, the frame inherits the whole fit of the parent layout again, including the parent's
     * subject area and manual crop (or none): a subject area or crop set on the child layout with
     * `setImageFrameSubjectArea` or `setImageFrameManualCrop` is removed.
     * @param id the id of the frame that needs to get reset
     * @returns
     */
    resetImageFrameFitMode = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetImageFrameFitMode(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * @deprecated Use `setIsVisible` instead.
     *
     * This method will set the visibility property of a specified frame. If set to false the frame will be invisible and vice versa.
     * @param id the id of the frame that needs to get updated
     * @param value True means the frame gets visible, false means the frame gets invisible
     * @returns
     */
    setVisibility = async (id: Id, value: boolean) => {
        const res = await this.#editorAPI;
        return res.setFrameIsVisible(id, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the isVisible property of a specified frame. If set to false the frame will be invisible and vice versa.
     * @param id the id of the frame that needs to get updated
     * @param value True means the frame gets visible, false means the frame gets invisible
     * @returns
     */
    setIsVisible = async (id: Id, value: boolean) => {
        const res = await this.#editorAPI;
        return res.setFrameIsVisible(id, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will remove a specific frame using the Id.
     * @param id the id of the frame that needs to be deleted
     * @returns
     */
    remove = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.removeFrames([id]).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will remove frames with the given ids.
     * @param ids an array of ids of the frames to be removed.
     * @returns
     */
    removeFrames = async (ids: Id[]) => {
        const res = await this.#editorAPI;
        return res.removeFrames(ids).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will create a new frame of 'type' to the template positioned on the requested
     * coordinates.
     * @param type the type of frame to create
     * @param x X coordinate of the new frame within the template
     * @param y Y coordinate of the new frame within the template
     * @param width Width of the new frame within the template
     * @param height Height of the new frame within the template
     * @returns the newly created frame's id
     */
    create = async (type: FrameTypeEnum, x: number, y: number, width: number, height: number) => {
        const res = await this.#editorAPI;
        return res.addFrame(type, x, y, width, height).then((result) => getEditorResponseData<Id>(result));
    };

    /**
     * This method will create a new frame of 'type' type to the template positioned on the requested
     * coordinates.
     * @param type the type of frame to create
     * @param x X coordinate of the new frame within the template
     * @param y Y coordinate of the new frame within the template
     * @param width Width of the new frame within the template
     * @param height Height of the new frame within the template
     * @returns the newly created shape frame's id
     */
    createShapeFrame = async (type: ShapeType, x: number, y: number, width: number, height: number) => {
        const res = await this.#editorAPI;
        return res.addFrame(type, x, y, width, height).then((result) => getEditorResponseData<Id>(result));
    };

    /**
     * This method will create a new barcode frame of 'type' type to the layout positioned on the requested
     * coordinates. Any coordinate that is not specified will default to 'center'.
     * @param type the type of barcode to create
     * @param position optional position object where you can specify the x, y of the barcode frame
     * @returns the newly created barcode frame's id
     */
    createBarcodeFrame = async (type: BarcodeType, position?: { x?: number; y?: number }) => {
        const res = await this.#editorAPI;
        return res.addBarcodeFrame(type, position?.x, position?.y).then((result) => getEditorResponseData<Id>(result));
    };

    /**
     * @experimental This method will add a new component frame to the current layout positioned on the requested
     * coordinates with the given dimensions. The component is initialized with the provided source.
     * @param source The source of the component frame
     * @param x The X coordinate of the new component frame within the layout
     * @param y The Y coordinate of the new component frame within the layout
     * @param width The width of the new component frame within the layout
     * @param height The height of the new component frame within the layout
     * @returns the newly created component frame's id
     */
    createComponentFrame = async (source: ComponentSource, x: number, y: number, width: number, height: number) => {
        const res = await this.#editorAPI;
        return res
            .addComponentFrame(x, y, width, height, JSON.stringify(source))
            .then((result) => getEditorResponseData<Id>(result));
    };

    /**
     * This method will duplicate a list of frames
     * @param ids An array of all ids you want to duplicate
     * @returns
     */
    duplicateFrames = async (ids: Id[]) => {
        const res = await this.#editorAPI;
        return res.duplicateFrames(ids).then((result) => getEditorResponseData<Id>(result));
    };

    /**
     * This method sets or removes the image source to the ImageFrame
     * @param imageFrameId the id of the imageFrame where an image needs to be assigned to
     * @param newImageSource A new image source
     * @returns
     */
    private updateImageSource = async (imageFrameId: Id, src: ImageFrameSource | null) => {
        const res = await this.#editorAPI;
        const srcJson = src !== null ? JSON.stringify(src) : null;
        return res.setImageSource(imageFrameId, srcJson).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method removes the image source from the ImageFrame
     * @param imageFrameId the id of the imageFrame where an image needs to be removed from
     */
    removeImageSource = async (imageFrameId: string) => {
        return this.updateImageSource(imageFrameId, null);
    };

    /**
     * This method will assign an image from a mediaConnector to the correct ImageFrame     *
     * Replacing the image keeps a manual crop's rectangle in the frame: with an image of another aspect ratio, the
     * frame no longer shows the same part and the image may be distorted. Set the image first, then the crop
     * (`setImageFrameManualCrop`).
     * @param id Unique Id of the media connector
     * @param imageFrameId the id of the imageFrame where an image needs to be assigned to
     * @param assetId Unique id of the asset that you want to assign to the imageFrame
     * @returns
     */
    setImageFromConnector = async (imageFrameId: Id, connectorId: Id, assetId: Id) => {
        const src: ImageFrameConnectorSource = {
            id: connectorId,
            assetId,
            type: ImageSourceTypeEnum.connector,
        };
        return this.updateImageSource(imageFrameId, src);
    };

    /**
     * This method will assign an image from url to the correct ImageFrame
     * Make sure the url can be accessed by the editor.     *
     * Replacing the image keeps a manual crop's rectangle in the frame: with an image of another aspect ratio, the
     * frame no longer shows the same part and the image may be distorted. Set the image first, then the crop
     * (`setImageFrameManualCrop`).
     * @param imageFrameId the id of the imageFrame where an image needs to be assigned to
     * @param url A valid image uri
     * @returns
     * @deprecated Setting an image from a plain url should no longer be used.
     * The editor and PNG output don't draw the frame's stroke,
     * corner radius or clipping shape on a url image,
     * and a malformed url throws an unhandled error instead of a validation error.
     * Use {@link FrameController.setImageFromConnector}
     * or {@link FrameController.setImageFromBrandkitMedia} instead.
     */
    setImageFromUrl = async (imageFrameId: Id, url: string) => {
        const source: ImageFrameUrlSource = { url: url, type: ImageSourceTypeEnum.url };
        return this.updateImageSource(imageFrameId, source);
    };

    /**
     * This method will set the image source of an image frame to a brandkit media     *
     * Replacing the image keeps a manual crop's rectangle in the frame: with an image of another aspect ratio, the
     * frame no longer shows the same part and the image may be distorted. Set the image first, then the crop
     * (`setImageFrameManualCrop`).
     * @param imageFrameId the id of the imageFrame where an image needs to be assigned to
     * @param name the name of the brandkit media which contains the image
     * @returns
     */
    setImageFromBrandkitMedia = async (imageFrameId: Id, name: string) => {
        const src: ImageFrameBrandkitMediaSource = { name, type: ImageSourceTypeEnum.brandKitMedia };
        return this.updateImageSource(imageFrameId, src);
    };

    /**
     * This method will set the fitMode property of a specified image frame.
     *
     * Setting the fit mode removes the frame's subject area, for every fit mode, also when the frame is already in
     * that mode. To use a subject area, set the fit mode first and then the subject area
     * (`setImageFrameSubjectArea`).
     *
     * Setting the fit mode also removes the frame's manual crop, for every fit mode, manual crop included. To crop
     * the image, call `setImageFrameManualCrop` after any fit mode change: it switches the frame to manual crop by
     * itself.
     * @param imageFrameId the id of the imageFrame that needs to get updated.
     * @param fitMode the new fitMode that you want to set to the imageFrame.
     * @returns
     */
    setImageFrameFitMode = async (imageFrameId: Id, fitMode: FitMode) => {
        const res = await this.#editorAPI;
        return res.setImageFrameFitMode(imageFrameId, fitMode).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the fit mode position property of a specified image frame.
     * @param imageFrameId the id of the imageFrame that needs to get updated.
     * @param position the new position that you want to set to the imageFrame.
     * @returns
     */
    setImageFrameFitModePosition = async (imageFrameId: Id, position: FitModePosition) => {
        const res = await this.#editorAPI;
        return res
            .setImageFrameFitModePosition(imageFrameId, position)
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method sets the smart crop settings of a specified image frame. The frame does not have
     * to be in smart crop mode to set the smart crop settings. This method does not change the mode of the image frame
     *
     * @param imageFrameId the id of the imageFrame that needs to get updated.
     * @param settings the new smart crop settings to be set to the imageFrame.
     * @returns
     */
    setImageFrameSmartCropSettings = async (imageFrameId: Id, settings: SmartCropSettings) => {
        const res = await this.#editorAPI;
        return res
            .setImageFrameSmartCropSettings(imageFrameId, JSON.stringify(settings))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method returns the subject area of an image frame on the selected layout: the part of the frame where
     * smart crop places the image's subject. It is the frame's own subject area on that layout, or the one it
     * inherits from a parent layout. It returns `null` when the frame has no subject area; smart crop then uses the
     * whole frame.
     *
     * The values are relative to the frame: (0, 0) is the frame's top-left corner and (1, 1) its bottom-right
     * corner. They can be below 0 or above 1 when the area extends past the frame's edges. See `FrameSubjectArea`.
     *
     * Errors: 403110 when no document is loaded, 201001 when no frame has this id, 402058 when the frame is not an
     * image frame.
     *
     * Needs an engine version that has this method. With an older engine, the call rejects with a `TypeError`
     * (`getImageFrameSubjectArea is not a function`); other calls keep working.
     * @param imageFrameId the id of the image frame
     * @returns the subject area, or `null` when the frame has none
     */
    getImageFrameSubjectArea = async (imageFrameId: Id) => {
        const res = await this.#editorAPI;
        return res
            .getImageFrameSubjectArea(imageFrameId)
            .then((result) => getEditorResponseData<FrameSubjectArea | null>(result));
    };

    /**
     * This method sets the subject area of an image frame on the selected layout: the part of the frame where
     * smart crop places the image's subject.
     *
     * Coordinates: the values are relative to the frame. (0, 0) is the frame's top-left corner and (1, 1) its
     * bottom-right corner, whatever the frame's size: `{ left: 0, top: 0, width: 0.5, height: 1 }` is the left
     * half of the frame. The area may extend past the frame's edges. The values are used as given: they are not
     * snapped to the frame's edges.
     *
     * Validation, before anything changes (on failure the frame is unchanged):
     * - `left`, `top`, `width` and `height` are required finite numbers (error 604005; 604007 when the subject
     *   area is not an object);
     * - `width` and `height` must be greater than 0 (error 403915);
     * - the area must cover at least 10% of the frame's width and 10% of its height, the same limit as on canvas
     *   (error 403916). The covered part of the width is `min(left + width, 1) - max(left, 0)`, and the same for
     *   the height with `top`.
     *
     * The fit mode does not change: a frame in fill, fit or manual crop mode keeps that mode (and a manual crop
     * keeps its crop). The subject area is only used while the frame is in smart crop mode.
     *
     * Order with other calls:
     * - Set the fit mode first, then the subject area: `setImageFrameFitMode` removes the subject area, for every
     *   fit mode, also when the frame is already in that mode.
     * - `resetImageFrameFitMode` on a child layout removes the child's subject area: the layout inherits the
     *   parent layout's whole fit again.
     * - `applySubjectMode` replaces the subject area with the one drawn on canvas. Setting the subject area while
     *   subject mode runs on this frame ends subject mode without saving the drawn area.
     * - Kept: resizing the frame, replacing its image, `setImageFrameFitModePosition`,
     *   `setImageFrameSmartCropSettings` and `setSmartCropSubjectId` keep the subject area.
     *
     * Layouts: the subject area is part of the frame's fit, which is set per layout. On a child layout, this call
     * makes the fit that layout's own, also when it sets the subject area the layout already inherits: later fit
     * changes on the parent layout no longer reach it, until `resetImageFrameFitMode`.
     *
     * Restrictions: like the other SDK setters, this method does not check end-user restrictions. End users can't
     * change the subject area on canvas, so a caller acting for an end user should not change it either.
     *
     * Undo: one undo step. Setting the subject area the frame already has changes nothing and adds no undo step,
     * except on a child layout that still inherits its fit: there the call makes the fit the layout's own (see
     * Layouts), which is one undo step.
     *
     * Errors: 403110 when no document is loaded, 604007 / 604005 / 403915 / 403916 (see Validation), 201001 when
     * no frame has this id, 402058 when the frame is not an image frame.
     *
     * Needs an engine version that has this method. With an older engine, the call rejects with a `TypeError`
     * (`setImageFrameSubjectArea is not a function`); other calls keep working.
     * @param imageFrameId the id of the image frame
     * @param subjectArea the subject area, relative to the frame
     * @returns
     */
    setImageFrameSubjectArea = async (imageFrameId: Id, subjectArea: FrameSubjectArea) => {
        const res = await this.#editorAPI;
        return res
            .setImageFrameSubjectArea(imageFrameId, JSON.stringify(subjectArea))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method removes the subject area of an image frame on the selected layout. The frame then has no
     * subject area, like a frame where none was ever set, and smart crop uses the whole frame. The fit mode does
     * not change.
     *
     * Layouts: on a child layout, this call makes the fit that layout's own (without a subject area), also when
     * there was no subject area to remove: later fit changes on the parent layout no longer reach it, until
     * `resetImageFrameFitMode`.
     *
     * Restrictions: like the other SDK setters, this method does not check end-user restrictions. End users can't
     * change the subject area on canvas, so a caller acting for an end user should not change it either.
     *
     * Undo: one undo step. On a frame without a subject area it changes nothing and adds no undo step, except on a
     * child layout that still inherits its fit: there the call makes the fit the layout's own (see Layouts), which
     * is one undo step. Clearing while subject mode runs on this frame ends subject mode without saving the drawn
     * area.
     *
     * Errors: 403110 when no document is loaded, 201001 when no frame has this id, 402058 when the frame is not an
     * image frame.
     *
     * Needs an engine version that has this method. With an older engine, the call rejects with a `TypeError`
     * (`clearImageFrameSubjectArea is not a function`); other calls keep working.
     * @param imageFrameId the id of the image frame
     * @returns
     */
    clearImageFrameSubjectArea = async (imageFrameId: Id) => {
        const res = await this.#editorAPI;
        return res.clearImageFrameSubjectArea(imageFrameId).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method returns the manual crop of an image frame on the selected layout: the part of the image the frame
     * shows, and the image's rotation. It is the frame's own crop on that layout, or the one it inherits from a
     * parent layout, as the frame shows it at its current size. It returns `null` when the frame is not in manual
     * crop mode (fill, fit or smart crop).
     *
     * The values are fractions of the image (see `ImageFrameManualCrop`): (0, 0) is the image's top-left corner and
     * (1, 1) its bottom-right corner, measured as if the image were not rotated. `rotationDegrees` is the rotation
     * shown on canvas: an image rotated 10° in crop mode reads back as 10. The result can be passed to
     * `setImageFrameManualCrop` unchanged, for this frame or for another frame with the same image and the same
     * aspect ratio.
     *
     * Errors: 403110 when no document is loaded, 201001 when no frame has this id, 402058 when the frame is not an
     * image frame.
     *
     * Needs an engine version that has this method. With an older engine, the call rejects with a `TypeError`
     * (`getImageFrameManualCrop is not a function`); other calls keep working.
     * @param imageFrameId the id of the image frame
     * @returns the manual crop, or `null` when the frame is not in manual crop mode
     */
    getImageFrameManualCrop = async (imageFrameId: Id) => {
        const res = await this.#editorAPI;
        return res
            .getImageFrameManualCrop(imageFrameId)
            .then((result) => getEditorResponseData<ImageFrameManualCrop | null>(result));
    };

    /**
     * This method sets the manual crop of an image frame on the selected layout: which part of the image the frame
     * shows, and the image's rotation. The frame switches to manual crop mode, as cropping on canvas does.
     *
     * Coordinates (see `ImageFrameManualCrop`): `x`, `y`, `width` and `height` are fractions of the image's width
     * and height, measured as if the image were not rotated. (0, 0) is the image's top-left corner and (1, 1) its
     * bottom-right corner: `{ x: 0, y: 0, width: 0.5, height: 0.5, rotationDegrees: 0 }` shows the top-left quarter
     * of the image. Values below 0 or above 1 are allowed: the frame then shows past the image's edges.
     * `rotationDegrees` turns the image clockwise around the area's center, which stays at the frame's center.
     *
     * Adjustments:
     * - The frame's size and position never change. The area always fills the frame: when its aspect ratio (in
     *   image pixels) doesn't match the frame's, it shrinks around its center until it does (it loses width when it
     *   is too wide, height when it is too high). `getImageFrameManualCrop` then returns the shrunk area.
     * - The fit mode becomes manual crop. The fit mode position, smart crop subject and subject area are removed,
     *   as when cropping on canvas.
     * - The crop is kept for the frame's current size: a later resize adjusts it (see Order).
     *
     * The engine needs the image's aspect ratio, so this call waits until the frame's image is loaded (at once
     * when it is already shown).
     *
     * Validation, before anything changes (on failure the frame is unchanged):
     * - `x`, `y`, `width`, `height` and `rotationDegrees` are required finite numbers (error 604005; 604007 when
     *   the crop is not an object);
     * - `width` and `height` must be greater than 0 (error 403917);
     * - the frame must show an image (error 403008) that can be loaded (error 403918).
     *
     * Order with other calls:
     * - Resize the frame first, then set the crop. Resizing a cropped frame (`setWidth`, `setHeight`, the size
     *   resets, or anything else that resizes it) scales the crop to cover the new size, centered, so in the other
     *   order the frame shows a different part than requested.
     * - Set the image first, then the crop. Replacing the image (`setImageFromConnector`,
     *   `setImageFromBrandkitMedia`, `setImageFromUrl`, or the value of the image variable the frame shows) keeps
     *   the crop's rectangle in the frame: with an image of another aspect ratio, the frame no longer shows the
     *   requested part and the image may be distorted. Set the crop again after replacing the image.
     * - Set the fit mode first, then the crop. `setImageFrameFitMode` removes the crop, for every fit mode, manual
     *   crop included. There is no need to set the manual crop fit mode first: this call does it.
     * - `resetImageFrameFitMode` on a child layout removes the child's crop: the layout inherits the parent
     *   layout's whole fit again.
     * - `applyCropMode` replaces the crop with the one drawn on canvas. Setting the crop while crop mode runs on
     *   this frame ends crop mode without saving the drawn crop.
     *
     * Layouts: the crop is part of the frame's fit, which is set per layout. On a child layout, this call makes the
     * fit that layout's own: later fit changes on the parent layout no longer reach it, until
     * `resetImageFrameFitMode`.
     *
     * Restrictions: like the other SDK setters, this method does not check end-user restrictions. Before setting a
     * crop for an end user, check that the template allows cropping this frame: `getFrameConstraints(id)` and its
     * `cropAllowed` value.
     *
     * Undo: one undo step, which restores the previous crop and fit mode. Setting again a crop this method already
     * set changes nothing and adds no undo step.
     *
     * Errors: 403110 when no document is loaded, 604007 / 604005 / 403917 (see Validation), 201001 when no frame
     * has this id, 402058 when the frame is not an image frame, 403008 when it shows no image, 403918 when its image
     * can't be loaded, 605002 when the engine can't load images (the image-less web engine).
     *
     * Needs an engine version that has this method. With an older engine, the call rejects with a `TypeError`
     * (`setImageFrameManualCrop is not a function`); other calls keep working.
     * @param imageFrameId the id of the image frame
     * @param crop the part of the image the frame shows, and the image's rotation
     * @returns
     */
    setImageFrameManualCrop = async (imageFrameId: Id, crop: ImageFrameManualCrop) => {
        const res = await this.#editorAPI;
        return res
            .setImageFrameManualCrop(imageFrameId, JSON.stringify(crop))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * @deprecated the constrain proportions setter is not supported anymore.
     *
     * This method will set the constrainProportions property of a specified frame. If constrainProportionsReadOnly is
     * true, the frame's constrainProportions property cannot be changed and this method will return an error.
     *
     * @param _id the id of the frame that needs to get updated.
     * @param _constrainProportions The new constraint that you want to set to the frame.
     * @returns
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setFrameConstrainProportions = async (_id: Id, _constrainProportions: boolean) => {
        console.error('setFrameConstrainProportions is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'setFrameConstrainProportions is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * This method returns the content of a text frame, or of a range of it, in the {@link TextContent} format.
     * The frame does not have to be in text editing mode.
     * @param id the id of the text frame
     * @param range optional range in the plain text of the frame, see {@link TextRange}. Without a range the whole
     * content is returned.
     * @returns the content of the text frame
     */
    getTextContent = async (id: Id, range?: TextRange) => {
        const res = await this.#editorAPI;
        return res
            .getTextContent(id, this.#rangeToJson(range))
            .then((result) => getEditorResponseData<TextContent>(result));
    };

    /**
     * This method replaces the content of a text frame, or of a range of it, as a single undoable step.
     * The frame does not have to be in text editing mode, an active text selection is not taken into account.
     *
     * Without a range the content is replaced as is. With a range only that part is replaced and the text around it
     * is kept as it is: the first paragraph of `content` continues the paragraph in which the range starts and keeps
     * its paragraph formatting. When `content` has more paragraphs, the text after the range continues its last
     * paragraph.
     *
     * Paragraphs only come from {@link TextContent.paragraphs}: text can not contain `\u2029`, `\u0002` or `\u0003`.
     *
     * Every reference (styles, colors, fonts and variables) is validated, invalid content is rejected with the path
     * of the offending value, e.g. `paragraphs[1].content[0].characterStyle.name`.
     * @param id the id of the text frame
     * @param content the new content
     * @param range optional range in the plain text of the frame to replace, see {@link TextRange}
     * @returns
     */
    setTextContent = async (id: Id, content: TextContent, range?: TextRange) => {
        const res = await this.#editorAPI;
        return res
            .setTextContent(id, JSON.stringify(content), this.#rangeToJson(range))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method returns the plain text of a text frame, or of a range of it.
     * Paragraphs are separated by a new line (`\n`), a line break is `\u2028` and variables are replaced by their
     * current value.
     * The frame does not have to be in text editing mode.
     * @param id the id of the text frame
     * @param range optional range in the plain text of the frame, see {@link TextRange}
     * @returns the plain text of the text frame
     */
    getPlainText = async (id: Id, range?: TextRange) => {
        const res = await this.#editorAPI;
        return res.getPlainText(id, this.#rangeToJson(range)).then((result) => getEditorResponseData<string>(result));
    };

    /**
     * This method replaces the content of a text frame, or of a range of it, with plain text as a single undoable
     * step. A new line (`\n`) or `\u2029` starts a new paragraph and `\u2028` is a line break, `\u0002` and `\u0003` are
     * rejected. The text gets the formatting of the text in front of the range, or of the text behind it at the start
     * of a paragraph, and new paragraphs copy the paragraph in which the range starts. The text around the range is
     * kept as it is.
     * The frame does not have to be in text editing mode, an active text selection is not taken into account.
     * @param id the id of the text frame
     * @param text the new text
     * @param range optional range in the plain text of the frame to replace, see {@link TextRange}
     * @returns
     */
    setPlainText = async (id: Id, text: string, range?: TextRange) => {
        const res = await this.#editorAPI;
        return res
            .setPlainText(id, text, this.#rangeToJson(range))
            .then((result) => getEditorResponseData<null>(result));
    };

    #rangeToJson = (range?: TextRange) => (range ? JSON.stringify(range) : null);

    /**
     * This method will set the vertical alignment property of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param verticalAlign the new vertical alignment to be set to the frame.
     * @returns
     */
    setVerticalAlign = async (id: Id, verticalAlign: VerticalAlign) => {
        const res = await this.#editorAPI;
        return res.setVerticalAlignment(id, verticalAlign).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the number of columns property of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param numberOfColumns the number of columns to be set to the frame.
     * @returns
     */
    setNumberOfColumns = async (id: Id, numberOfColumns: number) => {
        const res = await this.#editorAPI;
        return res.setNumberOfColumns(id, numberOfColumns).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the column gap property of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param columnGap the column gap value to be set to the frame.
     * @returns
     */
    setColumnGap = async (id: Id, columnGap: string) => {
        const res = await this.#editorAPI;
        return res.setColumnGap(id, columnGap).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the min copyFitting property of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new min copyFitting value to be set to the frame.
     * @returns
     */
    setMinCopyfitting = async (id: Id, value: string) => {
        const res = await this.#editorAPI;
        return res.setMinCopyfitting(id, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the max copyFitting property of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new max copyFitting value to be set to the frame.
     * @returns
     */
    setMaxCopyfitting = async (id: Id, value: string) => {
        const res = await this.#editorAPI;
        return res.setMaxCopyfitting(id, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will enable copyFitting on a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new value to be set to the frame.
     * @returns
     */
    setEnableCopyfitting = async (id: Id, value: boolean) => {
        const res = await this.#editorAPI;
        return res.setEnableCopyfitting(id, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame minCopyfitting to the frame's original value
     * @param id the id of a specific frame
     * @returns
     */
    resetMinCopyfitting = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetMinCopyfitting(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame maxCopyfitting to the frame's original value
     * @param id the id of a specific frame
     * @returns
     */
    resetMaxCopyfitting = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetMaxCopyfitting(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the frame enableCopyfitting to the frame's original value
     * @param id the id of a specific frame
     * @returns
     */
    resetEnableCopyfitting = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetEnableCopyfitting(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the visibility of the shape fill.
     * @param shapeFrameId the id of the shapeFrame that needs to get updated.
     * @param enableFill Whether the shape fill is visible.
     * @returns
     */
    setShapeFrameEnableFill = async (shapeFrameId: Id, enableFill: boolean) => {
        return this.shapeController.setEnableFill(shapeFrameId, enableFill);
    };

    /**
     * This method will set the shape fill color of a specified shape frame.
     * @param shapeFrameId the id of the shapeFrame that needs to get updated.
     * @param fillColor the new shape fill color that you want to set to the shapeFrame.
     * @returns
     */
    setShapeFrameFillColor = async (shapeFrameId: Id, fillColor: ColorUsage) => {
        return this.shapeController.setFillColor(shapeFrameId, fillColor);
    };

    /**
     * This method will set the visibility of the shape stroke.
     * @param shapeFrameId the id of the shapeFrame that needs to get updated.
     * @param enableStroke Whether the shape stroke is visible.
     * @returns
     */
    setShapeFrameEnableStroke = async (shapeFrameId: Id, enableStroke: boolean) => {
        return this.shapeController.setEnableStroke(shapeFrameId, enableStroke);
    };

    /**
     * This method will set the shape stroke color of a specified shape frame.
     * @param shapeFrameId the id of the shapeFrame that needs to get updated.
     * @param strokeColor the new shape stroke color that you want to set to the shapeFrame.
     * @returns
     */
    setShapeFrameStrokeColor = async (shapeFrameId: Id, strokeColor: ColorUsage) => {
        return this.shapeController.setStrokeColor(shapeFrameId, strokeColor);
    };

    /**
     * This method will set the shape stroke weight of a specified shape frame.
     * @param shapeFrameId the id of the shapeFrame that needs to get updated.
     * @param strokeWeight the new shape stroke weight that you want to set to the shapeFrame.
     * @returns
     */
    setShapeFrameStrokeWeight = async (shapeFrameId: Id, strokeWeight: number) => {
        return this.shapeController.setStrokeWeight(shapeFrameId, strokeWeight);
    };

    /**
     * This method will set the stroke line style of a specified shape frame or image frame container.
     * @param shapeFrameId the id of the shape frame or image frame that needs to get updated.
     * @param strokeLineStyle the new stroke line style, e.g. `{ type: StrokeLineStyleType.dashed }`.
     * @experimental This method is experimental and may be changed in the future.
     */
    setShapeFrameStrokeLineStyle = async (shapeFrameId: Id, strokeLineStyle: StrokeLineStyle) => {
        return this.shapeController.setStrokeLineStyle(shapeFrameId, strokeLineStyle);
    };

    /**
     * This method will set the overprint property of a specified frame's fill.
     * @param frameId the id of the frame that needs to get updated
     * @param value whether the frame's fill should overprint
     * @returns
     */
    setFillOverprint = async (frameId: Id, value: boolean) => {
        const res = await this.#editorAPI;
        return res.setFrameFillOverprint(frameId, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the overprint property of a specified frame's stroke.
     * @param frameId the id of the frame that needs to get updated
     * @param value whether the frame's stroke should overprint
     * @returns
     */
    setStrokeOverprint = async (frameId: Id, value: boolean) => {
        const res = await this.#editorAPI;
        return res.setFrameStrokeOverprint(frameId, value).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the blend mode of a specified frame
     * @param id the id of a specific frame
     * @param blendMode the blend mode
     * @returns
     */
    setBlendMode = async (id: Id, blendMode: BlendMode) => {
        const res = await this.#editorAPI;
        return res.setFrameBlendMode(id, blendMode).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the container shape of a specified frame (the mask/crop shape a
     * frame, e.g. an image frame, is clipped to).
     *
     * This is the counterpart of {@link ShapeController.setShapeFrameSource}, which sets the
     * geometry of a shape frame's own source instead of a frame's container. Both accept the
     * same {@link ShapeFrameSource} shape.
     * @param frameId the id of the frame that needs to get updated
     * @param value the shape frame source object
     * @returns
     */
    setFrameContainerShape = async (frameId: Id, value: ShapeFrameSource) => {
        const res = await this.#editorAPI;
        return res
            .setFrameContainerShape(frameId, JSON.stringify(value))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will make the specified image frame go into cropping mode.
     *
     * Crop mode draws the frame's crop on canvas. Without the canvas, read and set the manual crop with
     * `getImageFrameManualCrop` and `setImageFrameManualCrop`; setting it while crop mode runs on the frame ends
     * crop mode without saving the drawn crop.
     * @param id the id of a specific image frame
     * @param type the type of cropping mode to enter. Defaults to frameCrop.
     * @returns
     */
    enterCropMode = async (id: Id, type: CropType = CropType.frameCrop) => {
        const res = await this.#editorAPI;
        return res.enterCropMode(id, type).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit cropping mode while saving the applied crop.
     * The saved crop replaces the frame's crop, also one set with `setImageFrameManualCrop`.
     * @returns
     */
    applyCropMode = async () => {
        const res = await this.#editorAPI;
        return res.applyCropMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit cropping mode without saving the applied crop.
     * @returns
     * @deprecated This method currently discards the applied crop. In the next major version it will exit cropping mode
     * and save the applied crop, which is already available as `SDK.next.frame.exitCropMode`.
     * Use `cancelCropMode` to exit cropping mode without saving.
     */
    exitCropMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelCropMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit cropping mode without saving the applied crop.
     * @returns
     */
    cancelCropMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelCropMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will make the specified image frame go into subject mode.
     *
     * Subject mode draws the frame's subject area on canvas. Without the canvas, read, set and clear it with
     * `getImageFrameSubjectArea`, `setImageFrameSubjectArea` and `clearImageFrameSubjectArea`; setting or clearing
     * it while subject mode runs on the frame ends subject mode without saving the drawn area.
     * @param id the id of a specific image frame
     * @returns
     */
    enterSubjectMode = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.enterSubjectMode(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit subject mode while saving the applied subject area.
     * The saved area replaces the frame's subject area, also one set with `setImageFrameSubjectArea`.
     * @returns
     */
    applySubjectMode = async () => {
        const res = await this.#editorAPI;
        return res.applySubjectMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit subject mode without saving the applied subject area.
     * @returns
     * @deprecated This method currently discards the applied subject area. In the next major version it will exit
     * subject mode and save the applied subject area, which is already available as `SDK.next.frame.exitSubjectMode`.
     * Use `cancelSubjectMode` to exit subject mode without saving.
     */
    exitSubjectMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelSubjectMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit subject mode without saving the applied subject area.
     * @returns
     */
    cancelSubjectMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelSubjectMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will make the specified shape frame go into gradient mode.
     * @param id the id of a specific shape frame
     * @returns
     */
    enterGradientMode = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.enterGradientMode(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit gradient mode while saving the applied gradient.
     * @returns
     */
    applyGradientMode = async () => {
        const res = await this.#editorAPI;
        return res.applyGradientMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit gradient mode without saving the applied gradient.
     * @returns
     */
    cancelGradientMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelGradientMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit gradient mode without saving the applied gradient.
     * @returns
     * @deprecated This method currently discards the applied gradient. In the next major version it will exit gradient
     * mode and save the applied gradient, which is already available as `SDK.next.frame.exitGradientMode`.
     * Use `cancelGradientMode` to exit gradient mode without saving.
     */
    exitGradientMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelGradientMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * @deprecated This method no longer has any effect. Use 'setImageFrameFitMode' or 'resetImageFrameFitMode' instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetCropMode = async (_id: Id) => {
        console.error('resetCropMode is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetCropMode is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * This method will make the specified image frame go into path edit mode.
     * @param id the id of a specific shape frame
     * @returns
     */
    enterPathEditMode = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.enterPathEditMode(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit path edit mode while saving the applied path.
     * @returns
     */
    applyPathEditMode = async () => {
        const res = await this.#editorAPI;
        return res.applyPathEditMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit path edit mode and save the applied path.
     * @returns
     */
    exitPathEditMode = async () => {
        const res = await this.#editorAPI;
        return res.exitPathEditMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit path edit mode without saving the applied path. The shape is restored as it was.
     * @returns
     */
    cancelPathEditMode = async () => {
        const res = await this.#editorAPI;
        return res.cancelPathEditMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will enable auto grow on a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new value to be set to the frame.
     * @returns
     */
    setEnableAutoGrow = async (id: Id, value: boolean) => {
        const update: AutoGrowDeltaUpdate = { enabled: { value: value } };
        const res = await this.#editorAPI;
        return res
            .updateAutoGrowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the minWidth for auto-grow of a specified frame. Set to null to remove the value.
     * @param id the id of the frame that needs to get updated
     * @param value the new minWidth value to be set
     * @returns
     */
    setAutoGrowMinWidth = async (id: Id, value: string | null) => {
        const update: AutoGrowDeltaUpdate = { minWidth: { value } };
        const res = await this.#editorAPI;
        return res
            .updateAutoGrowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the maxWidth for auto-grow of a specified frame. Set to null to remove the value.
     * @param id the id of the frame that needs to get updated
     * @param value the new maxWidth value to be set
     * @returns
     */
    setAutoGrowMaxWidth = async (id: Id, value: string | null) => {
        const update: AutoGrowDeltaUpdate = { maxWidth: { value } };
        const res = await this.#editorAPI;
        return res
            .updateAutoGrowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the minHeight for auto-grow of a specified frame. Set to null to remove the value.
     * @param id the id of the frame that needs to get updated
     * @param value the new minHeight value to be set
     * @returns
     */
    setAutoGrowMinHeight = async (id: Id, value: string | null) => {
        const update: AutoGrowDeltaUpdate = { minHeight: { value } };
        const res = await this.#editorAPI;
        return res
            .updateAutoGrowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the maxHeight for auto-grow of a specified frame. Set to null to remove the value.
     * @param id the id of the frame that needs to get updated
     * @param value the new maxHeight value to be set
     * @returns
     */
    setAutoGrowMaxHeight = async (id: Id, value: string | null) => {
        const update: AutoGrowDeltaUpdate = { maxHeight: { value } };
        const res = await this.#editorAPI;
        return res
            .updateAutoGrowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the auto grow directions for auto-grow of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new directions value to be set
     * @returns
     */
    setAutoGrowDirections = async (id: Id, value: Array<AutoGrowDirection>) => {
        const update: AutoGrowDeltaUpdate = { directions: { value } };
        const res = await this.#editorAPI;
        return res
            .updateAutoGrowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrowSettingsEnabled = async (_id: Id) => {
        console.error('resetAutoGrowSettingsEnabled is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrowSettingsEnabled is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrowMinWidth = async (_id: Id) => {
        console.error('resetAutoGrowMinWidth is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrowMinWidth is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrowMaxWidth = async (_id: Id) => {
        console.error('resetAutoGrowMaxWidth is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrowMaxWidth is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrowMinHeight = async (_id: Id) => {
        console.error('resetAutoGrowMinHeight is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrowMinHeight is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrowMaxHeight = async (_id: Id) => {
        console.error('resetAutoGrowMaxHeight is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrowMaxHeight is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrowDirections = async (_id: Id) => {
        console.error('resetAutoGrowDirections is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrowDirections is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * @deprecated This method no longer has any effect. Use `resetTransformation` instead
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resetAutoGrow = async (_id: Id) => {
        console.error('resetAutoGrow is not supported anymore');

        const res: EditorResponse<null> = {
            success: false,
            status: 0,
            error: 'resetAutoGrow is not supported anymore',
            parsedData: null,
        };

        return getEditorResponseData<null>(res);
    };

    /**
     * This method will enable shadow on a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new value to be set to the frame.
     * @returns
     */
    setShadowEnabled = async (id: Id, value: boolean) => {
        const update: ShadowSettingsDeltaUpdate = { enabled: { value: value } };
        const res = await this.#editorAPI;
        return res
            .updateFrameShadowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the distance for shadow of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new distance value to be set
     * @returns
     */
    setShadowDistance = async (id: Id, value: string) => {
        const update: ShadowSettingsDeltaUpdate = { distance: { value } };
        const res = await this.#editorAPI;
        return res
            .updateFrameShadowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the angle in degrees for shadow of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new angle value to be set
     * @returns
     */
    setShadowAngleDegrees = async (id: Id, value: number) => {
        const update: ShadowSettingsDeltaUpdate = { angleDegrees: { value } };
        const res = await this.#editorAPI;
        return res
            .updateFrameShadowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the blur radius for shadow of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new blur radius value to be set
     * @returns
     */
    setShadowBlurRadius = async (id: Id, value: number) => {
        const update: ShadowSettingsDeltaUpdate = { blurRadius: { value } };
        const res = await this.#editorAPI;
        return res
            .updateFrameShadowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the color for shadow of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new color value to be set
     * @returns
     */
    setShadowColor = async (id: Id, value: ColorUsage) => {
        const update: ShadowSettingsDeltaUpdate = { color: { value } };
        const res = await this.#editorAPI;
        return res
            .updateFrameShadowSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    private setAnchor = async (
        id: Id,
        horizontal: boolean,
        anchorType: FrameAnchorType,
        anchorTarget: AnchorTarget,
        endAnchorTarget?: AnchorTarget | null,
    ) => {
        const properties: FrameAnchorProperties = {
            horizontal: horizontal,
            type: anchorType,
            target: anchorTarget,
            endTarget: endAnchorTarget,
        };

        const res = await this.#editorAPI;
        return res
            .setAnchorProperties(id, JSON.stringify(properties))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * @experimental
     * This method will set the vertical anchor to target frame on a specified frame.
     * @param id the id of the frame that needs to get a frame anchor set
     * @param anchorType the type of positioning to be set to the frame
     * @param anchorTarget the target frame to which it is anchored
     * @param endAnchorTarget the target (end) frame to which it can be anchored
     * @returns
     */
    setVerticalAnchor = async (
        id: Id,
        anchorType: FrameAnchorType,
        anchorTarget: AnchorTarget,
        endAnchorTarget?: AnchorTarget | null,
    ) => {
        return this.setAnchor(id, false, anchorType, anchorTarget, endAnchorTarget);
    };

    /**
     * @experimental
     * This method will set the horizontal anchor to target frame on a specified frame.
     * @param id the id of the frame that needs to get a frame anchor set
     * @param anchorType the type of positioning to be set to the frame
     * @param anchorTarget the target frame to which it is anchored
     * @param endAnchorTarget the target (end) frame to which it can be anchored
     * @returns
     */
    setHorizontalAnchor = async (
        id: Id,
        anchorType: FrameAnchorType,
        anchorTarget: AnchorTarget,
        endAnchorTarget?: AnchorTarget | null,
    ) => {
        return this.setAnchor(id, true, anchorType, anchorTarget, endAnchorTarget);
    };

    /**
     * This method will reset the frame's transformation properties (x, y, width, height, rotation, anchors)
     * to the frame's to be inherited from the parent layout
     * @param id the id of a specific frame
     * @returns
     * @deprecated Use 'resetTransformation' instead
     */
    resetAnchoring = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetFrameTransformation(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset the isVisible property of a specified frame.
     * @param id the id of the frame that needs to get updated
     * @returns
     */
    resetVisibility = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.setFrameIsVisible(id, null).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will get the frame configuration for a specified frame.
     *
     * A frame configuration is a set of rules that define what is allowed to
     * do with a given behavior of a frame.
     *
     * e.g. list of allowed frame targets for a specific anchor
     *
     * @param id the id of the frame to get the frame configuration for
     * @returns the frame's configuration
     */
    getConfiguration = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFrameConfiguration(id).then((result) => getEditorResponseData<FrameConfiguration>(result));
    };

    /**
     * This method will set the crop override for the current asset for the specified frame
     * @param id the id of the frame that holds the override to reset
     * @returns
     */
    resetAssetCropOverride = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetAssetCropOverride(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will reset all crop overrides for the specified frame
     * @param id the id of the frame
     * @returns
     */
    resetAllAssetCropOverrides = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.resetAllAssetCropOverrides(id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will enable/disable gradient on a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new value to be set to the frame.
     * @returns
     */
    setGradientApplied = async (id: Id, value: boolean) => {
        const update: GradientDeltaUpdate = { isApplied: value };
        const res = await this.#editorAPI;
        return res
            .updateFrameGradientSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will update (or set) the local gradient on a specified frame.
     * @param id the id of the frame that needs to get updated
     * @param value the new value to be set to the frame.
     * @returns
     */
    setLocalGradient = async (id: Id, value: GradientUpdate) => {
        const update: GradientDeltaUpdate = { gradient: value };
        const res = await this.#editorAPI;
        return res
            .updateFrameGradientSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will update (or set) the frame to use the provided brand kit gradient
     * @param id the id of the frame that needs to get updated
     * @param value the id of an existing brandkit gradient
     * @returns
     */
    setBrandKitGradient = async (id: Id, value: Id) => {
        const update: GradientDeltaUpdate = { id: value };
        const res = await this.#editorAPI;
        return res
            .updateFrameGradientSettings(id, JSON.stringify(update))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the smart crop subject id for a specified frame
     * @param id the id of the frame that needs to get updated
     * @param subjectId the subject id to set for smart crop
     * @returns
     */
    setSmartCropSubjectId = async (id: Id, subjectId?: Id) => {
        const res = await this.#editorAPI;
        return res.setSmartCropSubjectId(id, subjectId).then((result) => getEditorResponseData<null>(result));
    };
}

export class FrameConstraintController {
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
     * This method will retrieve all constraints for a specified frame
     * @param id the id of the frame that we want to know the constraints from
     * @returns the constraints configuration for the frame
     */
    get = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFrameConstraints(id).then((result) => getEditorResponseData<FrameConstraints>(result));
    };

    /**
     * This method will set the selectable constraint for a specified frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether the frame is selectable or not
     * @returns
     */
    setSelectable = async (id: Id, allowed: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { selectionAllowed: { value: allowed } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the horizontal movement constraint for a specified frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether horizontal movement is allowed or not
     * @returns
     */
    setHorizontalMovement = async (id: Id, allowed: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { horizontalMovementAllowed: { value: allowed } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the vertical movement constraint for a specified frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether vertical movement is allowed or not
     * @returns
     */
    setVerticalMovement = async (id: Id, allowed: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { verticalMovementAllowed: { value: allowed } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the rotation constraint for a specified frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether rotation is allowed or not
     * @returns
     */
    setRotation = async (id: Id, allowed: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { rotationAllowed: { value: allowed } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the resize constraint for a specified frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether resize is allowed or not
     * @param proportionLocked whether the frame's proportions are locked or not
     * @returns
     */
    setResize = async (id: Id, allowed: boolean, proportionLocked?: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = {
            resizeAllowed: { value: allowed },
            ...(proportionLocked !== undefined && { proportionLocked: { value: proportionLocked } }),
        };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the crop constraint for a specified image frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether crop is allowed or not
     * @returns
     */
    setCrop = async (id: Id, allowed: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { image: { cropAllowed: { value: allowed } } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the text editing constraint for a specified text frame
     * @param id the id of the frame that needs to get updated
     * @param allowed whether text editing is allowed or not
     * @returns
     */
    setTextEditingAllowed = async (id: Id, allowed: boolean) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { text: { editingAllowed: { value: allowed } } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the allowed paragraph styles constraint for a specified text frame
     * @param id the id of the frame that needs to get updated
     * @param constraint the managed constraint: when allowed is true, only the provided ids may be used; when false, the constraint is turned off (stored value is kept for reactivation)
     * @returns
     */
    setAllowedParagraphStyles = async (id: Id, constraint: IdSetManagedConstraint) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { text: { paragraphStyles: { value: constraint } } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the allowed character styles constraint for a specified text frame
     * @param id the id of the frame that needs to get updated
     * @param constraint the managed constraint: when allowed is true, only the provided ids may be used; when false, the constraint is turned off (stored value is kept for reactivation)
     * @returns
     */
    setAllowedCharacterStyles = async (id: Id, constraint: IdSetManagedConstraint) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { text: { characterStyles: { value: constraint } } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the allowed colors constraint for a specified text frame
     * @param id the id of the frame that needs to get updated
     * @param constraint the managed constraint: when allowed is true, only the provided ids may be used; when false, the constraint is turned off (stored value is kept for reactivation)
     * @returns
     */
    setAllowedColors = async (id: Id, constraint: IdSetManagedConstraint) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { text: { colors: { value: constraint } } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the allowed font sizes constraint for a specified text frame
     * @param id the id of the frame that needs to get updated
     * @param constraint the managed constraint: when allowed is true, restricts font sizes to min and max (inclusive); when false, the constraint is turned off (stored value is kept for reactivation)
     * @returns
     */
    setAllowedFontSizes = async (id: Id, constraint: FontSizeRangeManagedConstraint) => {
        const deltaUpdate: FrameConstraintsDeltaUpdate = { text: { fontSizes: { value: constraint } } };
        const res = await this.#editorAPI;
        return res
            .updateFrameConstraints(id, JSON.stringify(deltaUpdate))
            .then((result) => getEditorResponseData<null>(result));
    };
}
