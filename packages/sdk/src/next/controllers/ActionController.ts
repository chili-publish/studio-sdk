import { EditorAPI, Id } from '../../types/CommonTypes';
import { getEditorResponseData } from '../../utils/EditorResponseData';
import { DocumentAction } from '../types/ActionTypes';

/**
 * The ActionController is responsible for all communication regarding Actions.
 * Methods inside this controller can be called by `window.SDK.next.action.{method-name}`
 */
export class ActionController {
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
     * This method returns the list of all actions.
     * @returns list of all actions
     */
    getAll = async () => {
        const res = await this.#editorAPI;
        return res.getActions().then((result) => getEditorResponseData<DocumentAction[]>(result));
    };

    /**
     * This method returns an action by the id
     * @param id the id of a specific action
     * @returns action details
     */
    getById = async (id: Id) => {
        const res = await this.#editorAPI;
        return res.getActionById(id).then((result) => getEditorResponseData<DocumentAction>(result));
    };
}
