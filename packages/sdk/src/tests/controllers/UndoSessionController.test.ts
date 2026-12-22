import { UndoManagerController } from '../../controllers/UndoManagerController';
import SDK from '../../sdk';
import { EditorAPI, EditorResponse } from '../../types/CommonTypes';
import { UndoSessionState } from '../../types/UndoTypes';
import { castToEditorResponse } from '../../utils/EditorResponseData';
import mockConfig from '../__mocks__/Config';

const state: UndoSessionState = {
    id: 'session-1',
    name: 'Agent: restyle',
    canUndo: true,
    canRedo: false,
    undoItems: [{ name: 'setFrameX', translationKey: 'set_frame_x' }],
    redoItems: [],
};

const refused: EditorResponse<null> = {
    success: false,
    status: 403920,
    error: 'No undo session with id session-1 is open.',
    parsedData: null,
    data: null,
};

describe('UndoSessionController', () => {
    let api: Record<string, jest.Mock>;
    let undoManager: UndoManagerController;

    beforeEach(() => {
        api = {
            beginUndoSession: jest.fn(async () => castToEditorResponse('session-1')),
            undoInSession: jest.fn(async () => castToEditorResponse(null)),
            redoInSession: jest.fn(async () => castToEditorResponse(null)),
            commitUndoSession: jest.fn(async () => castToEditorResponse(null)),
            rollbackUndoSession: jest.fn(async () => castToEditorResponse(null)),
            getUndoSession: jest.fn(async () => castToEditorResponse(state)),
        };
        undoManager = new UndoManagerController(api as unknown as EditorAPI, new SDK(mockConfig));
        jest.spyOn(console, 'error').mockImplementation(() => undefined);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('begins a session and sends its id with every call', async () => {
        const session = await undoManager.session.begin('Agent: restyle');
        expect(api.beginUndoSession).toHaveBeenCalledWith('Agent: restyle');
        expect(session.id).toBe('session-1');
        expect(session.name).toBe('Agent: restyle');

        await session.undo();
        await session.redo();
        await session.commit();
        await session.rollback();
        expect(api.undoInSession).toHaveBeenCalledWith('session-1');
        expect(api.redoInSession).toHaveBeenCalledWith('session-1');
        expect(api.commitUndoSession).toHaveBeenCalledWith('session-1');
        expect(api.rollbackUndoSession).toHaveBeenCalledWith('session-1');
    });

    it('returns the state of the session while it is the open one', async () => {
        const session = await undoManager.session.begin('Agent: restyle');
        expect(await session.getState()).toEqual(state);

        api.getUndoSession.mockResolvedValueOnce(castToEditorResponse({ ...state, id: 'session-2' }));
        expect(await session.getState()).toBeNull();

        api.getUndoSession.mockResolvedValueOnce(castToEditorResponse(null));
        expect(await session.getState()).toBeNull();
    });

    it('finds the open session, to end the one of an agent that is gone', async () => {
        const session = await undoManager.session.getCurrent();
        expect(session?.name).toBe('Agent: restyle');
        await session?.rollback();
        expect(api.rollbackUndoSession).toHaveBeenCalledWith('session-1');

        api.getUndoSession.mockResolvedValueOnce(castToEditorResponse(null));
        expect(await undoManager.session.getCurrent()).toBeNull();
    });

    it('rejects when the engine refuses', async () => {
        const session = await undoManager.session.begin('Agent: restyle');
        api.undoInSession.mockResolvedValueOnce(refused);
        await expect(session.undo()).rejects.toThrow('No undo session with id session-1 is open.');

        api.beginUndoSession.mockResolvedValueOnce({ ...refused, status: 403919, error: 'open' });
        await expect(undoManager.session.begin('other')).rejects.toThrow('open');
    });

    it('works through the SDK object', async () => {
        const sdk = new SDK(mockConfig);
        sdk.undoManager = undoManager as unknown as typeof sdk.undoManager;
        const session = await sdk.undoManager.session.begin('Agent: restyle');
        await session.commit();
        expect(api.commitUndoSession).toHaveBeenCalledTimes(1);
    });
});
