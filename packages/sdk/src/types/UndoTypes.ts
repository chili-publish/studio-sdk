/** One step of an undo session. */
export type UndoSessionStep = {
    /** The name of the step, e.g. the name of the SDK call that made it. */
    name: string;
    /** The translation key of the step. Empty when it has none. */
    translationKey: string;
};

/** The state of an open undo session, see `SDK.undoManager.session`. */
export type UndoSessionState = {
    id: string;
    /** The name of the undo step the session becomes. */
    name: string;
    /** Whether the session has a step to undo. */
    canUndo: boolean;
    /** Whether the session has an undone step to redo. */
    canRedo: boolean;
    /** The session's own steps, oldest first (at most the last 100). */
    undoItems: UndoSessionStep[];
    /** The session's undone steps; the last one is the next redo (at most the last 100). */
    redoItems: UndoSessionStep[];
};
