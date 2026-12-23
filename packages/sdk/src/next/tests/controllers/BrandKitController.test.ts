import { APIBrandKit } from '../../../types/BrandKitTypes';
import { EditorAPI } from '../../../types/CommonTypes';
import { castToEditorResponse, getEditorResponseData } from '../../../utils/EditorResponseData';
import { BrandKitController } from '../../controllers/BrandKitController';

let mockedBrandKitController: BrandKitController;

const brandKit = {
    id: 'brand-kit-1',
    paragraphStyles: [
        { value: { id: '5', indentStart: '1 mm', indentEnd: '2 mm' }, isOverride: false, isReadOnly: false },
    ],
};

const mockEditorApi: EditorAPI = {
    getBrandKit: async () => getEditorResponseData(castToEditorResponse(brandKit)),
    setBrandKit: async () => getEditorResponseData(castToEditorResponse(brandKit)),
    addBrandKitMedia: async () => getEditorResponseData(castToEditorResponse(null)),
    enableBrandKitAutoSync: async () => getEditorResponseData(castToEditorResponse(null)),
};

beforeEach(() => {
    mockedBrandKitController = new BrandKitController(mockEditorApi);
    jest.spyOn(mockEditorApi, 'getBrandKit');
    jest.spyOn(mockEditorApi, 'setBrandKit');
    jest.spyOn(mockEditorApi, 'addBrandKitMedia');
    jest.spyOn(mockEditorApi, 'enableBrandKitAutoSync');
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe('Next.BrandKitController', () => {
    it('Should return the brand kit with the paragraph style indents the engine sends', async () => {
        const response = await mockedBrandKitController.get();
        expect(mockEditorApi.getBrandKit).toHaveBeenCalledTimes(1);
        expect(response.parsedData?.paragraphStyles[0].value.indentStart).toBe('1 mm');
        expect(response.parsedData?.paragraphStyles[0].value.indentEnd).toBe('2 mm');
    });

    it('Should return the brand kit without id, version and name when the engine leaves them out', async () => {
        jest.spyOn(mockEditorApi, 'getBrandKit').mockResolvedValueOnce(
            getEditorResponseData(castToEditorResponse({ paragraphStyles: [] })),
        );
        const result = (await mockedBrandKitController.get()).parsedData;
        expect(result?.id).toBeUndefined();
        expect(result?.version).toBeUndefined();
        expect(result?.name).toBeUndefined();
    });

    it('Should set the brand kit and return it with the paragraph style indents the engine sends', async () => {
        const apiBrandKit = { id: 'brand-kit-1' } as APIBrandKit;
        const response = await mockedBrandKitController.set(apiBrandKit);
        expect(mockEditorApi.setBrandKit).toHaveBeenCalledWith(JSON.stringify(apiBrandKit));
        expect(response.parsedData?.paragraphStyles[0].value.indentStart).toBe('1 mm');
        expect(response.parsedData?.paragraphStyles[0].value.indentEnd).toBe('2 mm');
    });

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
