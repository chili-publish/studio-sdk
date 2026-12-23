import { EditorAPI } from '../../../types/CommonTypes';
import {
    AngleType,
    FrameAnchorType,
    FrameTypeEnum,
    TextDirection,
    TextFlowItem,
    TextFlowItemType,
} from '../../../types/FrameTypes';
import { castToEditorResponse, getEditorResponseData } from '../../../utils/EditorResponseData';
import { FrameController } from '../../controllers/FrameController';
import { BarcodeType } from '../../../types/BarcodeTypes';
import { FrameConfiguration } from '../../types/FrameTypes';

let mockedFrameController: FrameController;

const mockShapeFrame = { id: 'frame-1', name: 'Shape', type: 'shape', shapeProperties: { enableFill: true } };

const mockTextContent: TextFlowItem[] = [
    { type: TextFlowItemType.paragraph, paragraphStyleId: 'paragraph-style-1' },
    { type: TextFlowItemType.span },
    { type: TextFlowItemType.text, text: 'Hello ' },
    { type: TextFlowItemType.variable, id: 'variable-1' },
];
const mockTextFrame = {
    id: 'frame-2',
    name: 'Text',
    type: 'text',
    textContent: mockTextContent,
    textDirection: 'auto',
};

const mockFrameConfiguration: FrameConfiguration = {
    horizontal: { allowedTypes: [FrameAnchorType.start], allowedFrameIds: ['frame-2'] },
    vertical: { allowedTypes: [FrameAnchorType.center], allowedFrameIds: [] },
};

const mockEditorApi: EditorAPI = {
    exitCropMode: async () => getEditorResponseData(castToEditorResponse(null)),
    cancelCropMode: async () => getEditorResponseData(castToEditorResponse(null)),
    exitSubjectMode: async () => getEditorResponseData(castToEditorResponse(null)),
    cancelSubjectMode: async () => getEditorResponseData(castToEditorResponse(null)),
    exitGradientMode: async () => getEditorResponseData(castToEditorResponse(null)),
    cancelGradientMode: async () => getEditorResponseData(castToEditorResponse(null)),
    getFrames: async () => getEditorResponseData(castToEditorResponse([mockShapeFrame])),
    getSelectedFrames: async () => getEditorResponseData(castToEditorResponse([mockShapeFrame])),
    getFramesByPageId: async () => getEditorResponseData(castToEditorResponse([mockShapeFrame])),
    getFrameByName: async () => getEditorResponseData(castToEditorResponse(mockShapeFrame)),
    getFrameById: async () => getEditorResponseData(castToEditorResponse(mockShapeFrame)),
    getFrameConfiguration: async () => getEditorResponseData(castToEditorResponse(mockFrameConfiguration)),
    duplicateFrames: async () => getEditorResponseData(castToEditorResponse(null)),
};

beforeEach(() => {
    mockedFrameController = new FrameController(mockEditorApi);
    jest.spyOn(mockEditorApi, 'exitCropMode');
    jest.spyOn(mockEditorApi, 'cancelCropMode');
    jest.spyOn(mockEditorApi, 'exitSubjectMode');
    jest.spyOn(mockEditorApi, 'cancelSubjectMode');
    jest.spyOn(mockEditorApi, 'exitGradientMode');
    jest.spyOn(mockEditorApi, 'cancelGradientMode');
    jest.spyOn(mockEditorApi, 'getFrames');
    jest.spyOn(mockEditorApi, 'getSelectedFrames');
    jest.spyOn(mockEditorApi, 'getFramesByPageId');
    jest.spyOn(mockEditorApi, 'getFrameByName');
    jest.spyOn(mockEditorApi, 'getFrameById');
    jest.spyOn(mockEditorApi, 'getFrameConfiguration');
    jest.spyOn(mockEditorApi, 'duplicateFrames');
});

afterEach(() => {
    jest.clearAllMocks();
});

afterAll(() => {
    jest.restoreAllMocks();
});

describe('Next.FrameController', () => {
    it('Should be possible to exit cropping mode and save the applied crop', async () => {
        await mockedFrameController.exitCropMode();
        expect(mockEditorApi.exitCropMode).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.cancelCropMode).not.toHaveBeenCalled();
    });

    it('Should be possible to exit subject mode and save the applied subject area', async () => {
        await mockedFrameController.exitSubjectMode();
        expect(mockEditorApi.exitSubjectMode).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.cancelSubjectMode).not.toHaveBeenCalled();
    });

    it('Should be possible to exit gradient mode and save the applied gradient', async () => {
        await mockedFrameController.exitGradientMode();
        expect(mockEditorApi.exitGradientMode).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.cancelGradientMode).not.toHaveBeenCalled();
    });

    it('Should be possible to get all frames', async () => {
        const response = await mockedFrameController.getAll();
        expect(mockEditorApi.getFrames).toHaveBeenCalledTimes(1);
        expect(response.parsedData).toEqual([mockShapeFrame]);
    });

    it('Should be possible to get the selected frames', async () => {
        const response = await mockedFrameController.getSelected();
        expect(mockEditorApi.getSelectedFrames).toHaveBeenCalledTimes(1);
        expect(response.parsedData).toEqual([mockShapeFrame]);
    });

    it('Should be possible to get all frames of a page', async () => {
        const response = await mockedFrameController.getAllByPageId('page-1');
        expect(mockEditorApi.getFramesByPageId).toHaveBeenCalledWith('page-1');
        expect(response.parsedData).toEqual([mockShapeFrame]);
    });

    it('Should be possible to get a frame by name', async () => {
        const response = await mockedFrameController.getByName('Shape');
        expect(mockEditorApi.getFrameByName).toHaveBeenCalledWith('Shape');
        expect(response.parsedData).toEqual(mockShapeFrame);
    });

    it('Should be possible to get a frame by id and narrow it by its type without a cast', async () => {
        const frame = (await mockedFrameController.getById('frame-1')).parsedData;
        expect(mockEditorApi.getFrameById).toHaveBeenCalledWith('frame-1');

        if (frame?.type !== FrameTypeEnum.shape) {
            throw new Error('Expected a shape frame');
        }
        expect(frame.shapeProperties.enableFill).toBe(true);
    });

    it('Should type the content of a text frame as a list of text flow items', async () => {
        jest.spyOn(mockEditorApi, 'getFrameById').mockResolvedValueOnce(
            getEditorResponseData(castToEditorResponse(mockTextFrame)),
        );
        const frame = (await mockedFrameController.getById('frame-2')).parsedData;

        if (frame?.type !== FrameTypeEnum.text) {
            throw new Error('Expected a text frame');
        }
        expect(frame.textDirection).toBe(TextDirection.auto);
        expect(frame.textContent.flatMap((item) => (item.type === TextFlowItemType.text ? [item.text] : []))).toEqual([
            'Hello ',
        ]);
    });

    it('Should type the angle type of a drop shadow as always present', async () => {
        jest.spyOn(mockEditorApi, 'getFrameById').mockResolvedValueOnce(
            getEditorResponseData(
                castToEditorResponse({ ...mockShapeFrame, dropShadowSettings: { angleType: 'local' } }),
            ),
        );
        const frame = (await mockedFrameController.getById('frame-1')).parsedData;

        if (frame?.type !== FrameTypeEnum.shape || !frame.dropShadowSettings) {
            throw new Error('Expected a shape frame with a drop shadow');
        }
        const angleType: AngleType = frame.dropShadowSettings.angleType;
        expect(angleType).toBe(AngleType.local);
    });

    it('Should type the asset id and version of a component frame source as always present', async () => {
        jest.spyOn(mockEditorApi, 'getFrameById').mockResolvedValueOnce(
            getEditorResponseData(
                castToEditorResponse({
                    id: 'frame-4',
                    name: 'Component',
                    type: 'component',
                    src: { type: 'connector', id: 'connector-1', assetId: 'asset-1', version: '' },
                }),
            ),
        );
        const frame = (await mockedFrameController.getById('frame-4')).parsedData;

        if (frame?.type !== FrameTypeEnum.component) {
            throw new Error('Expected a component frame');
        }
        const assetId: string = frame.src.assetId;
        const version: string = frame.src.version;
        expect(assetId).toBe('asset-1');
        expect(version).toBe('');
    });

    it('Should type the barcode type of an ISBN barcode frame', async () => {
        jest.spyOn(mockEditorApi, 'getFrameById').mockResolvedValueOnce(
            getEditorResponseData(
                castToEditorResponse({ id: 'frame-3', name: 'Barcode', type: 'barcode', barcodeType: 'isbn' }),
            ),
        );
        const frame = (await mockedFrameController.getById('frame-3')).parsedData;

        if (frame?.type !== FrameTypeEnum.barcode) {
            throw new Error('Expected a barcode frame');
        }
        expect(frame.barcodeType).toBe(BarcodeType.isbn);
    });

    it('Should be possible to get the frame configuration with its allowed values as lists', async () => {
        const response = await mockedFrameController.getConfiguration('frame-1');
        expect(mockEditorApi.getFrameConfiguration).toHaveBeenCalledWith('frame-1');
        expect(response.parsedData?.horizontal.allowedFrameIds).toEqual(['frame-2']);
    });

    it('Should be possible to duplicate frames', async () => {
        const response = await mockedFrameController.duplicateFrames(['frame-1', 'frame-2']);
        expect(mockEditorApi.duplicateFrames).toHaveBeenCalledWith(['frame-1', 'frame-2']);
        expect(response.parsedData).toBeNull();
    });
});
