import { Id } from './CommonTypes';

/**
 * Editor Events that Actions can react to.
 */
export enum ActionEditorEvent {
    /**
     * Indicates the selected layout changed.
     */
    selectedLayoutChanged = 'selectedLayoutChanged',

    /**
     * Indicates a frame was moved, resized, rotated.
     * Note: this does not trigger when a different layout is selected.
     */
    frameMoved = 'frameMoved',

    /**
     * Indicates the size of a page has changed.
     */
    pageSizeChanged = 'pageSizeChanged',

    /**
     * Indicates the document is fully initialized, actions can safely be executed.
     * Note: the other events will only be triggered after a document is fully initialized.
     */
    documentLoaded = 'documentLoaded',

    /**
     * Indicates the value of a variable changed.
     */
    variableValueChanged = 'variableValueChanged',
}

/**
 * Action used by the document.
 */
export interface DocumentAction {
    /**
     * Unique Id of the action.
     */
    id: Id;

    /**
     * Unique action name
     */
    name: string;

    /**
     * All the triggers this action will react to.
     */
    triggers: ActionTrigger[];

    /**
     * The JavaScript based action script.
     */
    script: string;

    /**
     * Whether the action script has any typing errors.
     */
    hasTypeErrors: boolean;

    /**
     * Indicates whether the action is enabled or disabled
     */
    enabled: boolean;
}

/**
 * Trigger used to fire an action.
 */
export type ActionTrigger =
    | SelectedLayoutChangedTrigger
    | FrameMovedTrigger
    | PageSizeChangedTrigger
    | DocumentLoadedTrigger
    | VariableValueChangedTrigger;

export interface SelectedLayoutChangedTrigger {
    event: ActionEditorEvent.selectedLayoutChanged;
    /**
     * The ids this trigger is limited to, when the document stores any.
     */
    triggers?: Id[];
}

/**
 * Model to update an Action.
 */
export type ActionDeltaUpdate = {
    /**
     * The new Action JS script.
     */
    script?: string;

    /**
     * The new name of the Action.
     */
    name?: string;

    /**
     * Whether the Action has any typing errors.
     */
    hasTypeError?: boolean;

    /**
     * The new list of triggers.
     */
    triggers?: ActionTrigger[];
};

export interface FrameMovedTrigger {
    event: ActionEditorEvent.frameMoved;
    /**
     * The frame id's this trigger should react to.
     * Leaving this `undefined`, will make this trigger react to any frame that moves in any direction (also rotation, resize and ).
     */
    triggers?: Id[];
}

export interface PageSizeChangedTrigger {
    event: ActionEditorEvent.pageSizeChanged;
    /**
     * The ids this trigger is limited to, when the document stores any.
     */
    triggers?: Id[];
}

export interface DocumentLoadedTrigger {
    event: ActionEditorEvent.documentLoaded;
    /**
     * The ids this trigger is limited to, when the document stores any.
     */
    triggers?: Id[];
}

export interface VariableValueChangedTrigger {
    event: ActionEditorEvent.variableValueChanged;

    /**
     * The variable id's this trigger should react to.
     * Leaving this `undefined`, will make this trigger react to all variableValueChanges.
     */
    triggers?: Id[];
}
