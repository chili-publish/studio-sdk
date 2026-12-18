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
