import { EditorAPI } from '../../../types/CommonTypes';
import { castToEditorResponse, getEditorResponseData } from '../../../utils/EditorResponseData';
import { ParagraphStyleController } from '../../controllers/ParagraphStyleController';

let mockedParagraphStyleController: ParagraphStyleController;

const paragraphStyle = { id: '5', name: 'Body', indentStart: '1 mm', indentEnd: '2 mm' };

const mockEditorApi: EditorAPI = {
    getParagraphStyles: async () => getEditorResponseData(castToEditorResponse([paragraphStyle])),
    getParagraphStyleById: async () => getEditorResponseData(castToEditorResponse(paragraphStyle)),
};

beforeEach(() => {
    mockedParagraphStyleController = new ParagraphStyleController(mockEditorApi);
    jest.spyOn(mockEditorApi, 'getParagraphStyles');
    jest.spyOn(mockEditorApi, 'getParagraphStyleById');
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe('Next.ParagraphStyleController', () => {
    it('Should return all paragraph styles with the indents the engine sends', async () => {
        const response = await mockedParagraphStyleController.getAll();
        expect(mockEditorApi.getParagraphStyles).toHaveBeenCalledTimes(1);
        expect(response.parsedData?.[0].indentStart).toBe('1 mm');
        expect(response.parsedData?.[0].indentEnd).toBe('2 mm');
    });

    it('Should return a paragraph style by id with the indents the engine sends', async () => {
        const response = await mockedParagraphStyleController.getById('5');
        expect(mockEditorApi.getParagraphStyleById).toHaveBeenCalledWith('5');
        expect(response.parsedData?.indentStart).toBe('1 mm');
        expect(response.parsedData?.indentEnd).toBe('2 mm');
    });
});
