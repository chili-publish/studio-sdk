import { QueryPage } from './Connector.Shared';

export type DataConnectorCapabilities = {
    filtering: boolean;
    sorting: boolean;
    model: boolean;
    dataSourceVariable?: boolean;
};

export type JsonPrimitive = string | number | boolean | null;

export type JsonValue = JsonPrimitive | JsonObject | JsonArray;

export type JsonObject = {
    [key: string]: JsonValue;
};

export type JsonArray = JsonValue[];

export type DataItem = {
    [key: string]: Date | JsonValue;
};

export type DataModel = {
    properties: DataModelProperty[];
    itemIdPropertyName?: string;
};

export type DataSourceVariableDataModel = DataModel & {
    itemIdPropertyName: string;
};

export type DataModelProperty = {
    name: string;
    type: 'singleLine' | 'multiLine' | 'number' | 'date' | 'boolean' | 'json';
};

export interface OneDirectionalNavigation {
    continuationToken?: string | null;
}

export interface BidirectionalNavigation extends OneDirectionalNavigation {
    previousPageToken?: string | null;
}

export type WithNavigation<T, N extends OneDirectionalNavigation | BidirectionalNavigation> = T & N;

export type DataPage = WithNavigation<Pick<QueryPage<DataItem>, 'data'>, OneDirectionalNavigation> & {
    /**
     * The token of the previous page, `null` when there is none.
     */
    previousPageToken?: string | null;
};

export type BidirectionalDataPage = WithNavigation<Pick<QueryPage<DataItem>, 'data'>, BidirectionalNavigation>;

interface PageConfigBase {
    filters?: DataFilter[] | null;
    sorting?: DataSorting[] | null;
    limit: number;
}

/** Options for getPageItemById: sorting and limit used to build navigation tokens. */
export interface PageItemOptions {
    sorting?: DataSorting[] | null;
    limit: number;
}

export type PageConfig = PageConfigBase & OneDirectionalNavigation;

export type BidirectionalPageConfig = PageConfigBase & BidirectionalNavigation;

export type BidirectionalDataPageItem = WithNavigation<
    {
        data: DataItem;
    },
    BidirectionalNavigation
>;

export interface DataSorting {
    property: string;
    direction: 'asc' | 'desc';
}

export interface DataFilter {
    property: string;
    value: string;
    type: 'contains' | 'exact';
}
