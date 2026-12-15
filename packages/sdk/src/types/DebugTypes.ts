enum CallStatus {
    loading = 'loading',
    success = 'success',
    error = 'error',
}

type DebugVar = {
    name: string;
    /** The JSON text of the value. */
    value: string;
    type: string;
};
type ApiResponse = {
    status: number;
    error: string;
    data: string;
    type: string;
};

/**
 * What a debug log entry records.
 */
export type DebugEntryType = 'incomingSdk' | 'outgoingSdk' | 'actionEventTrigger' | 'action' | 'http';

export type DebugData = {
    id: string;
    /** The id of the entry this one belongs to, if any. */
    parentId?: string;
    title: string;
    vars: DebugVar[];
    response: ApiResponse;
    /** ISO 8601 date and time. */
    startTime: string;
    /** ISO 8601 date and time. */
    endTime: string;
    type: DebugEntryType;
    /** @deprecated Never sent; use `type`. */
    incoming?: boolean;
    status: CallStatus;
};
