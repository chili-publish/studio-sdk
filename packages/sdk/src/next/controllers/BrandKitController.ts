import { APIBrandKit } from '../../types/BrandKitTypes';
import { EditorAPI, Id } from '../../types/CommonTypes';
import { getEditorResponseData } from '../../utils/EditorResponseData';
import { BrandKit } from '../types/BrandKitTypes';

/**
 * The BrandKitController is responsible for all communication regarding Brand Kits.
 * Methods inside this controller can be called by `window.SDK.next.brandKit.{method-name}`
 */
export class BrandKitController {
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
     * @experimental This method returns the local brand kit
     * @returns brand kit with all assigned resources
     */
    get = async () => {
        const res = await this.#editorAPI;
        return res.getBrandKit().then((result) => getEditorResponseData<BrandKit>(result));
    };

    /**
     * @experimental This method replaces the full brand kit and all related resources assigned to it
     * @param apiBrandKit the brand kit from the environment api
     * @returns the local brand kit
     */
    set = async (apiBrandKit: APIBrandKit) => {
        const res = await this.#editorAPI;
        return res.setBrandKit(JSON.stringify(apiBrandKit)).then((result) => getEditorResponseData<BrandKit>(result));
    };

    /**
     * This method adds a media item to the brand kit
     * @param name - The name of the media item
     * @param remoteConnectorId - The remote connector ID
     * @param assetId - The asset ID of the media item
     * @returns
     */
    addMedia = async (name: string, remoteConnectorId: Id, assetId: string) => {
        const res = await this.#editorAPI;
        return res
            .addBrandKitMedia(name, remoteConnectorId, assetId)
            .then((result) => getEditorResponseData<null>(result));
    };

    /**
     * This method enables or disables brand kit auto-sync
     * @param enableAutoSync boolean indicating auto-sync status
     * @returns
     */
    enableAutoSync = async (enableAutoSync: boolean) => {
        const res = await this.#editorAPI;
        return res.enableBrandKitAutoSync(enableAutoSync).then((result) => getEditorResponseData<null>(result));
    };
}
