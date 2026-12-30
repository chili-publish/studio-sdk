import { EditorAPI, Id } from '../types/CommonTypes';
import { ColorUsage } from '../types/ColorStyleTypes';
import { CornerRadiusUpdateModel, ShapeFrameSource, ShapeProperties, StrokeLineStyle } from '../types/ShapeTypes';
import { getEditorResponseData } from '../utils/EditorResponseData';

/**
 * The ShapeController is responsible for all communication regarding Shapes.
 * Methods inside this controller can be called by `window.SDK.shape.{method-name}`
 */
export class ShapeController {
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
     * This method updates properties of the shape
     * @param id the id of the shapeFrame that needs to get updated.
     * @param properties A property to update
     * @returns
     */
    private setShapeProperties = async (id: Id, properties: ShapeProperties) => {
        const res = await this.#editorAPI;
        return res
            .setShapeProperties(id, JSON.stringify(properties))
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the visibility of the shape fill.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param enableFill Whether the shape fill is visible.
     * @returns
     */
    setEnableFill = async (id: Id, enableFill: boolean) => {
        const properties: ShapeProperties = { enableFill: enableFill };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method will set the shape fill color of a specified shape frame.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param fillColor the new shape fill color that you want to set to the shapeFrame.
     * @returns
     */
    setFillColor = async (id: Id, fillColor: ColorUsage) => {
        const properties: ShapeProperties = { fillColor: fillColor };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method will set the visibility of the shape stroke.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param enableStroke Whether the shape stroke is visible.
     * @returns
     */
    setEnableStroke = async (id: Id, enableStroke: boolean) => {
        const properties: ShapeProperties = { enableStroke: enableStroke };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method will set the shape stroke color of a specified shape frame.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param strokeColor the new shape stroke color that you want to set to the shapeFrame.
     * @returns
     */
    setStrokeColor = async (id: Id, strokeColor: ColorUsage) => {
        const properties: ShapeProperties = { strokeColor: strokeColor };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method will set the shape stroke weight of a specified shape frame.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param strokeWeight the new shape stroke weight that you want to set to the shapeFrame.
     * @returns
     */
    setStrokeWeight = async (id: Id, strokeWeight: number) => {
        const properties: ShapeProperties = { strokeWeight: strokeWeight };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method will set the stroke line style of a specified shape frame or image frame container.
     * @param id the id of the shape frame or image frame that needs to get updated.
     * @param strokeLineStyle the values of the stroke line style to change, e.g. `{ pattern: [{ dash: 4, gap: 3 }], cap: StrokeLineCap.butt }`;
     * a missing value keeps the one of the frame.
     * Throws 403207 for more than 3 pairs or a non-finite length, 403208 for a dash between 0 and 1,
     * 403209 for a negative length, 403210 for a 0/0 pair, and 403211 for a pattern whose every dash is 0
     * with a `butt` cap; the style the update gives the frame is checked, not only the values sent.
     * @experimental This method is experimental and may be changed in the future.
     */
    setStrokeLineStyle = async (id: Id, strokeLineStyle: StrokeLineStyle) => {
        const properties: ShapeProperties = { strokeLineStyle };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method will set the flag to change the way the rectangle shape corners will be changed: all at once or separately.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param allCornersSame the new flag that you want to set to the shapeFrame.
     * @returns
     */
    setFlagAllCornersSame = async (id: Id, allCornersSame: boolean) => {
        const properties: ShapeProperties = { allCornersSame: allCornersSame };
        return this.setShapeProperties(id, properties);
    };

    /**
     * This method updates radii of the rectangle and polygon shapes
     * @param id the id of the shapeFrame that needs to get updated.
     * @param radius A radius object to update a desired corner;
     * @returns
     */
    private setShapeCorners = async (id: Id, radius: CornerRadiusUpdateModel) => {
        const res = await this.#editorAPI;
        return res.setShapeCorners(id, JSON.stringify(radius)).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will set the radius for all corners of the rectangle and polygon shapes
     * @param id the id of the shapeFrame that needs to get updated.
     * @param radius A radius to update all corners at once;
     * @returns
     */
    setRadiusAll = async (id: Id, radius: number) => {
        const cornerRadius: CornerRadiusUpdateModel = { radiusAll: radius };
        return this.setShapeCorners(id, cornerRadius);
    };

    /**
     * This method will set the radius for the top left corner of the rectangle shape
     * @param id the id of the shapeFrame that needs to get updated.
     * @param radius A radius to update the top left corner;
     * @returns
     */
    setRadiusTopLeft = async (id: Id, radius: number) => {
        const cornerRadius: CornerRadiusUpdateModel = { topLeft: radius };
        return this.setShapeCorners(id, cornerRadius);
    };

    /**
     * This method will set the radius for the bottom left corner of the rectangle shape
     * @param id the id of the shapeFrame that needs to get updated.
     * @param radius A radius to update the bottom left corner;
     * @returns
     */
    setRadiusBottomLeft = async (id: Id, radius: number) => {
        const cornerRadius: CornerRadiusUpdateModel = { bottomLeft: radius };
        return this.setShapeCorners(id, cornerRadius);
    };

    /**
     * This method will set the radius for the top right corner of the rectangle shape
     * @param id the id of the shapeFrame that needs to get updated.
     * @param radius A radius to update the top right corner;
     * @returns
     */
    setRadiusTopRight = async (id: Id, radius: number) => {
        const cornerRadius: CornerRadiusUpdateModel = { topRight: radius };
        return this.setShapeCorners(id, cornerRadius);
    };

    /**
     * This method will set the radius for the bottom right corner of the rectangle shape
     * @param id the id of the shapeFrame that needs to get updated.
     * @param radius A radius to update the bottom right corner;
     * @returns
     */
    setRadiusBottomRight = async (id: Id, radius: number) => {
        const cornerRadius: CornerRadiusUpdateModel = { bottomRight: radius };
        return this.setShapeCorners(id, cornerRadius);
    };

    /**
     * This method sets the shape source (geometry) of a shape frame, e.g. its type
     * (`rectangle`, `ellipse`, `polygon` or `custom`), corner radius, polygon side count or,
     * for a `custom` shape, its path. Note that the `path` of a `custom` shape is expressed
     * in coordinates relative to the frame (`0` to `1`), not absolute units.
     *
     * This is the counterpart of {@link FrameController.setFrameContainerShape}, which sets
     * the mask/crop shape of an image frame's container instead of a shape frame's own
     * geometry. Both accept the same {@link ShapeFrameSource} shape.
     * @param id the id of the shapeFrame that needs to get updated.
     * @param source the new shape source to set on the shape frame.
     * @returns
     */
    setShapeFrameSource = async (id: Id, source: ShapeFrameSource) => {
        const res = await this.#editorAPI;
        return res
            .setShapeFrameSource(id, JSON.stringify(source))
            .then((result) => getEditorResponseData<null>(result));
    };
}
