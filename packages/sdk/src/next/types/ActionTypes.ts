import type * as Current from '../../types/ActionTypes';

export interface DocumentAction extends Current.DocumentAction {
    /**
     * Whether the action script has any typing errors.
     */
    hasTypeErrors: boolean;
}
