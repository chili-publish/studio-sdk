import { EditorAPI, Id } from '../../types/CommonTypes';
import { getEditorResponseData } from '../../utils/EditorResponseData';
import { Frame, FrameConfiguration } from '../types/FrameTypes';

/**
 * The FrameController is responsible for all communication regarding Frames.
 * Methods inside this controller can be called by `window.SDK.next.frame.{method-name}`
 */
export class FrameController {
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
     * This method will exit cropping mode and save the applied crop.
     * @returns
     */
    exitCropMode = async () => {
        const res = await this.#editorAPI;
        return res.exitCropMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit subject mode and save the applied subject area.
     * @returns
     */
    exitSubjectMode = async () => {
        const res = await this.#editorAPI;
        return res.exitSubjectMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method will exit gradient mode and save the applied gradient.
     * @returns
     */
    exitGradientMode = async () => {
        const res = await this.#editorAPI;
        return res.exitGradientMode().then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method returns the list of frames
     * @returns list of all frames
     */
    getAll = async () => {
        const res = await this.#editorAPI;
        return res.getFrames().then((result) => getEditorResponseData<Frame[]>(result));
    };

    /**
     * This method returns the list of selected frames
     * @returns list of all selected frames
     */
    getSelected = async () => {
        const res = await this.#editorAPI;
        return res.getSelectedFrames().then((result) => getEditorResponseData<Frame[]>(result));
    };

    /**
     * This method returns the list of frames on a page
     * @param id the id of a specific page
     * @returns list of all frames on the page
     */
    getAllByPageId = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFramesByPageId(id).then((result) => getEditorResponseData<Frame[]>(result));
    };

    /**
     * This method returns a frame by its name
     * @param name the name of a specific frame
     * @returns frame properties
     */
    getByName = async (name: string) => {
        const res = await this.#editorAPI;
        return res.getFrameByName(name).then((result) => getEditorResponseData<Frame>(result));
    };

    /**
     * This method returns a frame by its id
     * @param id the id of a specific frame
     * @returns frame properties
     */
    getById = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getFrameById(id).then((result) => getEditorResponseData<Frame>(result));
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
     * This method will duplicate a list of frames
     * @param ids An array of all ids you want to duplicate
     * @returns
     */
    duplicateFrames = async (ids: Id[]) => {
        const res = await this.#editorAPI;
        return res.duplicateFrames(ids).then((result) => getEditorResponseData<null>(result));
    };
}
