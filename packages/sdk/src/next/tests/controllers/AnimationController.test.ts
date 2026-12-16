import { EditorAPI } from '../../../types/CommonTypes';
import { castToEditorResponse, getEditorResponseData } from '../../../utils/EditorResponseData';
import { AnimationController } from '../../controllers/AnimationController';

let mockedAnimationController: AnimationController;

const mockAnimation = { id: 'frame-1', from: 0, to: 1000, basicAnimations: {} };

const mockEditorApi: EditorAPI = {
    getAnimationsByLayoutId: async () => getEditorResponseData(castToEditorResponse([mockAnimation])),
};

beforeEach(() => {
    mockedAnimationController = new AnimationController(mockEditorApi);
    jest.spyOn(mockEditorApi, 'getAnimationsByLayoutId');
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe('Next.AnimationController', () => {
    it('Should be possible to get the list of animations of a layout', async () => {
        const response = await mockedAnimationController.getByLayoutId('layout-1');
        expect(mockEditorApi.getAnimationsByLayoutId).toHaveBeenCalledWith('layout-1');
        expect(response.parsedData?.map((animation) => animation.id)).toEqual(['frame-1']);
    });
});
