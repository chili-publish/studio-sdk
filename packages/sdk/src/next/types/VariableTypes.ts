import { Id } from '../../types/CommonTypes';
import type * as Current from '../../types/VariableTypes';
import { ListVariableItem, ValueWithStyle, Variable } from '../../types/VariableTypes';

export interface ListVariable extends Variable {
    items: ListVariableItem[];
    removeParagraphIfEmpty: boolean;
    selected?: ListVariableItem;
    prefix?: ValueWithStyle;
    suffix?: ValueWithStyle;
}

/**
 * A long text variable as the variable getters send it.
 */
export type LongTextVariable = Omit<Current.LongTextVariable, 'isDontBreak'>;

/**
 * A group variable as the variable getters send it.
 */
export type GroupVariable = Omit<Current.GroupVariable, 'occurrences'>;

/**
 * A date variable as the variable getters send it.
 */
export type DateVariable = Omit<Current.DateVariable, 'excludedDays'> & {
    /** Not sent when the variable has no excluded days. */
    excludedDays?: Current.Day[];
};

export type VariableUsagesReport = Omit<Current.VariableUsagesReport, 'actionTrigger'> & {
    actionTriggers: Id[];
};

export enum VariableType {
    shortText = 'shortText',
    longText = 'longText',
    image = 'image',
    list = 'list',
    boolean = 'boolean',
    group = 'group',
    number = 'number',
    date = 'date',
}
