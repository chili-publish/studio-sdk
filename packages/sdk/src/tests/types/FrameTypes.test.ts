import { FrameController } from '../../controllers/FrameController';
import { EditorAPI } from '../../types/CommonTypes';
import { BlendMode, FrameTypeEnum } from '../../types/FrameTypes';
import { ShapeType } from '../../types/ShapeTypes';
import { castToEditorResponse, getEditorResponseData } from '../../utils/EditorResponseData';

// A shape frame and a text frame as the engine answers them.
const shapeFrame = {
    id: 'shape-1',
    name: 'Shape',
    shapeProperties: {
        enableFill: true,
        fillColor: { color: { r: 255, g: 0, b: 0, type: 'rgb' }, opacity: 1, type: 'local' },
        fillOverprint: false,
        enableStroke: false,
        strokeWeight: 1,
        strokeColor: { color: { r: 0, g: 0, b: 0, type: 'rgb' }, opacity: 1, type: 'local' },
        strokeOverprint: false,
        strokeLineStyle: { type: 'solid' },
        allCornersSame: true,
    },
    type: 'shape',
    src: { type: 'rectangle', cornerRadius: { type: 'none' } },
    blendMode: 'normal',
    gradient: {
        enabled: false,
        id: 'gradient-1',
        startStop: { startX: 0, startY: 0, endX: 1, endY: 1 },
        type: 'linearBrandKit',
    },
    opacity: 1,
};

const textFrame = {
    id: 'text-1',
    name: 'Text',
    type: 'text',
    textContent: [
        { type: 'paragraph', paragraphStyleId: 'paragraph-style-1' },
        { type: 'span' },
        { type: 'text', text: 'Hello ' },
        { type: 'variable', id: 'variable-1' },
    ],
    paddingLeft: 0,
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: 0,
    numberOfColumns: 1,
    columnGap: 5,
    textDirection: 'auto',
    flowDirection: 'horizontal',
    verticalAlign: 'top',
    hasClippingPath: false,
    blendMode: 'normal',
    opacity: 1,
    hasVariable: true,
};

const editorApi: EditorAPI = {
    getFrameById: async () => getEditorResponseData(castToEditorResponse(shapeFrame)),
    getFrames: async () => getEditorResponseData(castToEditorResponse([shapeFrame, textFrame])),
};

describe('Frame getters (MAIN-3457)', () => {
    const frameController = new FrameController(editorApi);

    it('narrows the frame by its type without a cast', async () => {
        const f = (await frameController.getById('shape-1')).parsedData;

        if (f?.type === FrameTypeEnum.shape) {
            expect(f.shapeProperties.enableFill).toBe(true);
            expect(f.src.type).toBe(ShapeType.rectangle);
            expect(f.gradient?.enabled).toBe(false);
            expect(f.blendMode).toBe(BlendMode.normal);
        } else {
            throw new Error('expected a shape frame');
        }
    });

    it('answers the text content as text flow items', async () => {
        const frames = (await frameController.getAll()).parsedData ?? [];
        const text = frames.find((frame) => frame.type === FrameTypeEnum.text);

        if (text?.type !== FrameTypeEnum.text) {
            throw new Error('expected a text frame');
        }
        const words = text.textContent.flatMap((item) => (item.type === 'text' ? [item.text] : []));
        expect(words).toEqual(['Hello ']);
    });
});
