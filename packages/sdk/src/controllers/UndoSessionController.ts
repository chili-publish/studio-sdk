import { EditorAPI } from '../types/CommonTypes';
import { UndoSessionState } from '../types/UndoTypes';
import { getEditorResponseData } from '../utils/EditorResponseData';

/**
 * An undo session that was started with `SDK.undoManager.session.begin` (or found with
 * `SDK.undoManager.session.getCurrent`).
 *
 * Every method rejects with error 403920 once the session has ended, also when another session is open by then.
 */
export class UndoSession {
    #editorAPI: EditorAPI;

    /** The id the engine gave the session. */
    readonly id: string;

    /** The name of the undo step the session becomes. */
    readonly name: string;

    /**
     * @ignore
     */
    constructor(editorAPI: EditorAPI, id: string, name: string) {
        this.#editorAPI = editorAPI;
        this.id = id;
        this.name = name;
    }

    /**
     * Undoes the last step of this session. A step is one SDK call that changes the document, or one
     * `SDK.undoManager.record` scope. There is no limit on the number of steps.
     *
     * It never goes past the start of the session: error 404081 when the session has nothing left to undo.
     * @returns
     */
    undo = async () => {
        const res = await this.#editorAPI;
        return res.undoInSession(this.id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * Redoes the last step that was undone with `undo`. Error 404082 when there is nothing to redo.
     * @returns
     */
    redo = async () => {
        const res = await this.#editorAPI;
        return res.redoInSession(this.id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * Ends the session and keeps its changes as one undo step of the user, with the name of the session. Steps
     * that were undone are not part of it. When nothing is left of the session, the user's undo and redo are as they
     * were before it.
     * @returns
     */
    commit = async () => {
        const res = await this.#editorAPI;
        return res.commitUndoSession(this.id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * Ends the session and reverts everything it changed. The document and the user's undo and redo are as they
     * were before the session. Effects outside the document, such as a registered connector, are not reverted
     * (like with undo).
     * @returns
     */
    rollback = async () => {
        const res = await this.#editorAPI;
        return res.rollbackUndoSession(this.id).then((result) => getEditorResponseData<null>(result));
    };

    /**
     * Returns the steps of this session and whether it has something to undo or redo. The same information is in
     * the `session` field of the `onUndoStackStateChanged` event.
     * @returns the state of the session, or `null` when it has ended
     */
    getState = async (): Promise<UndoSessionState | null> => {
        const res = await this.#editorAPI;
        const state = getEditorResponseData<UndoSessionState | null>(await res.getUndoSession()).parsedData;
        return state?.id === this.id ? state : null;
    };
}

/**
 * Undo sessions, for an agent that changes the document step by step.
 * Methods inside this controller can be called by `window.SDK.undoManager.session.{method-name}`
 *
 * While a session is open, the agent can undo and redo its own steps. Afterwards the user has one undo step for
 * everything the agent did, or nothing at all when it is rolled back.
 *
 * ```ts
 * const session = await SDK.undoManager.session.begin('Agent: restyle');
 * try {
 *     await SDK.frame.setX(frameId, '10');
 *     await session.undo(); // only takes back the last step
 *     await session.commit();
 * } catch (error) {
 *     await session.rollback();
 *     throw error;
 * }
 * ```
 *
 * The user can't edit while a session is open. The engine blocks editing on the canvas, `SDK.undoManager.undo` and
 * `redo`, and reports `canUndo: false` and `canRedo: false`. It can't tell an SDK call made by the integration's own
 * UI from one made by the agent, so **the integration has to disable its own editing UI**.
 *
 * Needs an engine version with undo sessions. With an older engine the calls reject with a `TypeError`
 * (`beginUndoSession is not a function`); other calls keep working.
 */
export class UndoSessionController {
    #editorAPI: EditorAPI;

    /**
     * @ignore
     */
    constructor(editorAPI: EditorAPI) {
        this.#editorAPI = editorAPI;
    }

    /**
     * Starts an undo session. Every change of the document is part of it until it is committed or rolled back;
     * loading a document ends it too.
     *
     * A text edit the user still has open is saved first and an open crop is applied, each as an undo step of the
     * user.
     *
     * Errors: 403919 when a session is already open, 404079 inside a recording (`record` or `advanced.begin`), 403921
     * while the undo manager is paused, 604003 while the user is dragging something on the canvas (try again).
     * @param name the name of the undo step the session becomes
     * @returns the session
     */
    begin = async (name: string): Promise<UndoSession> => {
        const res = await this.#editorAPI;
        const id = getEditorResponseData<string>(await res.beginUndoSession(name)).parsedData as string;
        return new UndoSession(this.#editorAPI, id, name);
    };

    /**
     * Returns the open undo session. Use it to end the session of an agent that stopped without doing so: until then
     * the user can't edit or undo.
     *
     * ```ts
     * const session = await SDK.undoManager.session.getCurrent();
     * await session?.rollback();
     * ```
     * @returns the open session, or `null` when there is none
     */
    getCurrent = async (): Promise<UndoSession | null> => {
        const res = await this.#editorAPI;
        const state = getEditorResponseData<UndoSessionState | null>(await res.getUndoSession()).parsedData;
        return state ? new UndoSession(this.#editorAPI, state.id, state.name) : null;
    };
}
