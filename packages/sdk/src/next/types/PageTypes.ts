import { Id } from '../../types/CommonTypes';

export type PageSize = {
    /** @deprecated all pages are being updated simultaneously hence no id needed */
    id: Id;
    width: number;
    height: number;
};
