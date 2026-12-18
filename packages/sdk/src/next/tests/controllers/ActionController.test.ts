import { EditorAPI } from '../../../types/CommonTypes';
import { castToEditorResponse, getEditorResponseData } from '../../../utils/EditorResponseData';
import { ActionController } from '../../controllers/ActionController';

let mockedActionController: ActionController;

const mockAction = { id: 'action-1', name: 'Action', triggers: [], script: '', hasTypeErrors: true, enabled: true };

const mockEditorApi: EditorAPI = {
    getActions: async () => getEditorResponseData(castToEditorResponse([mockAction])),
    getActionById: async () => getEditorResponseData(castToEditorResponse(mockAction)),
};

beforeEach(() => {
    mockedActionController = new ActionController(mockEditorApi);
    jest.spyOn(mockEditorApi, 'getActions');
    jest.spyOn(mockEditorApi, 'getActionById');
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe('Next.ActionController', () => {
    it('Should be possible to get all actions', async () => {
        const response = await mockedActionController.getAll();
        expect(mockEditorApi.getActions).toHaveBeenCalledTimes(1);
        expect(response.parsedData?.[0].hasTypeErrors).toBe(true);
    });

    it('Should be possible to get an action by id', async () => {
        const response = await mockedActionController.getById('action-1');
        expect(mockEditorApi.getActionById).toHaveBeenCalledWith('action-1');
        expect(response.parsedData?.hasTypeErrors).toBe(true);
    });
});
