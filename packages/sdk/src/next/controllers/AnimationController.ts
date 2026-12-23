import { FrameAnimationPropertiesType } from '../../types/AnimationTypes';
import { EditorAPI, Id } from '../../types/CommonTypes';
import { getEditorResponseData } from '../../utils/EditorResponseData';

/**
 * The AnimationController is responsible for all communication regarding Animations.
 * Methods inside this controller can be called by `window.SDK.next.animation.{method-name}`
 */
export class AnimationController {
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
     * This method returns the animations for a given layout id
     * @param id the id of a specific layout
     * @returns list of all animations on the given layout
     */
    getByLayoutId = async (id: Id) => {
        const res = await this.#editorAPI;
        return res
            .getAnimationsByLayoutId(id)
            .then((result) => getEditorResponseData<FrameAnimationPropertiesType[]>(result));
    };
}
