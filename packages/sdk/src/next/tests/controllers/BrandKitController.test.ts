import { EditorAPI } from '../../../types/CommonTypes';
import { castToEditorResponse, getEditorResponseData } from '../../../utils/EditorResponseData';
import { BrandKitController } from '../../controllers/BrandKitController';

let mockedBrandKitController: BrandKitController;

const mockEditorApi: EditorAPI = {
    addBrandKitMedia: async () => getEditorResponseData(castToEditorResponse(null)),
    enableBrandKitAutoSync: async () => getEditorResponseData(castToEditorResponse(null)),
};

beforeEach(() => {
    mockedBrandKitController = new BrandKitController(mockEditorApi);
    jest.spyOn(mockEditorApi, 'addBrandKitMedia');
    jest.spyOn(mockEditorApi, 'enableBrandKitAutoSync');
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe('Next.BrandKitController', () => {
    it('Should be possible to add a media item', async () => {
        const response = await mockedBrandKitController.addMedia('media', 'connector-1', 'asset-1');
        expect(mockEditorApi.addBrandKitMedia).toHaveBeenCalledWith('media', 'connector-1', 'asset-1');
        expect(response.parsedData).toBeNull();
    });

    it('Should be possible to enable auto-sync', async () => {
        const response = await mockedBrandKitController.enableAutoSync(true);
        expect(mockEditorApi.enableBrandKitAutoSync).toHaveBeenCalledWith(true);
        expect(response.parsedData).toBeNull();
    });
});
