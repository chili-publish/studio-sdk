import { TextStyleController } from '../../controllers/TextStyleController';
import { ColorUsageType } from '../../types/ColorStyleTypes';
import { EditorAPI } from '../../types/CommonTypes';
import { SelectedTextStyles, TextStyleUpdateType } from '../../types/TextStyleTypes';
import { castToEditorResponse, getEditorResponseData } from '../../utils/EditorResponseData';

describe('TextStyleController', () => {
    let mockedTextStyleController: TextStyleController;

    const mockEditorApi: EditorAPI = {
        selectedTextStyleDeltaUpdate: async () => getEditorResponseData(castToEditorResponse(null)),
        selectedTextStyleClean: async () => getEditorResponseData(castToEditorResponse(null)),
        getSelectedTextStyle: async () => getEditorResponseData(castToEditorResponse(null)),
    };

    beforeEach(() => {
        mockedTextStyleController = new TextStyleController(mockEditorApi);
        jest.spyOn(mockEditorApi, 'selectedTextStyleDeltaUpdate');
        jest.spyOn(mockEditorApi, 'selectedTextStyleClean');
        jest.spyOn(mockEditorApi, 'getSelectedTextStyle');
    });

    afterAll(() => {
        jest.restoreAllMocks();
    });

    it('Should call set of EditorAPI successfully', async () => {
        await mockedTextStyleController.set({ [SelectedTextStyles.FONT_SIZE]: { value: 34 } });
        expect(mockEditorApi.selectedTextStyleDeltaUpdate).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.selectedTextStyleDeltaUpdate).toHaveBeenCalledWith('{"fontSize":{"value":34}}');
    });

    it('Should key the style update by the property names the engine applies', async () => {
        await mockedTextStyleController.set({ fontSize: { value: 72 }, textAlign: { value: 'center' } });
        expect(mockEditorApi.selectedTextStyleDeltaUpdate).toHaveBeenLastCalledWith(
            '{"fontSize":{"value":72},"textAlign":{"value":"center"}}',
        );

        // @ts-expect-error The enum's member names are not keys the engine applies.
        const memberNames: TextStyleUpdateType = { FONT_SIZE: { value: 72 } };
        expect(memberNames).toBeDefined();
    });

    it('Should set the alignment of the last line of a paragraph', async () => {
        await mockedTextStyleController.set({
            [SelectedTextStyles.TEXT_ALIGN]: { value: 'justify' },
            [SelectedTextStyles.TEXT_ALIGN_LAST]: { value: 'left' },
        });
        expect(mockEditorApi.selectedTextStyleDeltaUpdate).toHaveBeenLastCalledWith(
            '{"textAlign":{"value":"justify"},"textAlignLast":{"value":"left"}}',
        );
    });

    it('Should take a color usage update for the color properties', async () => {
        const value = { type: ColorUsageType.brandKit, id: 'color-id' };
        await mockedTextStyleController.set({
            [SelectedTextStyles.COLOR]: { value },
            [SelectedTextStyles.STROKE_COLOR]: { value },
            [SelectedTextStyles.BACKGROUND_COLOR]: { value },
        });
        expect(mockEditorApi.selectedTextStyleDeltaUpdate).toHaveBeenLastCalledWith(
            JSON.stringify({ color: { value }, strokeColor: { value }, backgroundColor: { value } }),
        );

        // @ts-expect-error A color is not a plain value.
        const plainColor: TextStyleUpdateType = { color: { value: '#ff0000' } };
        expect(plainColor).toBeDefined();
    });

    it('Should not accept the text styles the engine ignores', () => {
        type AcceptedIgnoredStyles = Extract<
            keyof TextStyleUpdateType,
            'fontStyle' | 'letterSpacing' | 'verticalAlign' | 'fillColor' | 'dropShadowColor' | 'blendMode' | 'opacity'
        >;
        // Only compiles while none of them is a key of the update.
        const noneAccepted: [AcceptedIgnoredStyles] extends [never] ? true : false = true;
        expect(noneAccepted).toBe(true);
    });

    it('Should call removeSelected of EditorAPI successfully', async () => {
        await mockedTextStyleController.removeSelected();
        expect(mockEditorApi.selectedTextStyleClean).toHaveBeenCalledTimes(1);
    });

    it('Should call getSelected of EditorAPI successfully', async () => {
        await mockedTextStyleController.getSelected();
        expect(mockEditorApi.getSelectedTextStyle).toHaveBeenCalledTimes(1);
    });
});
