import { EditorAPI, Id } from '../../types/CommonTypes';
import { getEditorResponseData } from '../../utils/EditorResponseData';
import { ParagraphStyle } from '../types/ParagraphStyleTypes';

/**
 * The ParagraphStyleController is responsible for all communication regarding paragraph styles.
 * Methods inside this controller can be called by `window.SDK.next.paragraphStyle.{method-name}`
 */
export class ParagraphStyleController {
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
     * This method returns the list of paragraph styles
     * @returns
     */
    getAll = async () => {
        const res = await this.#editorAPI;
        return res.getParagraphStyles().then((result) => getEditorResponseData<ParagraphStyle[]>(result));
    };

    /**
     * This method returns a paragraph style by id
     * @param id the id of a specific paragraph style
     * @returns
     */
    getById = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getParagraphStyleById(id).then((result) => getEditorResponseData<ParagraphStyle>(result));
    };
}
