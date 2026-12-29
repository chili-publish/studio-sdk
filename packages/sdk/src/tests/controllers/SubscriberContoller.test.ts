import { SubscriberController } from '../../controllers/SubscriberController';
import {
    ActionEditorEvent,
    BarcodeValidationResult,
    ConnectorInstance,
    ConnectorRegistration,
    ConnectorRegistrationSource,
    DocumentAction,
    DocumentIssue,
    DocumentIssueTypeEnum,
    Id,
    LayoutType,
    MeasurementUnit,
    ViewMode,
    Viewport,
} from '../../index';
import { mockFrameAnimation } from '../__mocks__/Animations';

import { FrameAnimationType } from '../../types/AnimationTypes';
import { VariableType } from '../../types/VariableTypes';

import * as Next from '../../next/types/ConnectorTypes';
import { EditorAPI, RuntimeConfigType } from '../../types/CommonTypes';
import {
    AuthCredentials,
    AuthCredentialsTypeEnum,
    AuthRefreshRequest,
    AuthRefreshTypeEnum,
    ConnectorStateType,
    ConnectorType,
    GrafxTokenAuthCredentials,
    RefreshedAuthCredendentials,
    ConnectorSupportedAuth,
} from '../../types/ConnectorTypes';
import type { Page, PageSize } from '../../types/PageTypes';
import { Layer, LayerOutputMode } from '../../types/LayerTypes';
import { CornerRadiusUpdateModel } from '../../types/ShapeTypes';
import { ConfigHelper } from '../../utils/ConfigHelper';
import { castToEditorResponse, getEditorResponseData } from '../../utils/EditorResponseData';
import { ToolType } from '../../utils/Enums';
import { mockBaseUrl, mockLocalConfig } from '../__mocks__/localConfig';
import { EngineEditModeType } from '../../types/EngineEditModeTypes';
import { DataRowAsyncError } from '../../exceptions';

let mockedAnimation: FrameAnimationType;
let mockedSubscriberController: SubscriberController;
let mockedConfig: RuntimeConfigType;

const mockEditorApi: EditorAPI = {
    onAnimationChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedFrameLayoutChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedFramesLayoutChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onFramesLayoutChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedFrameContentChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedFramesContentChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onPageSelectionChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedLayoutPropertiesChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedLayoutUnitChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onStateChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onDocumentLoaded: async () => getEditorResponseData(castToEditorResponse(null)),
    onVariableListChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedToolChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onAnimationPlaybackChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onUndoStateChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedLayoutFramesChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedTextStyleChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onColorsChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onParagraphStylesChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onCharacterStylesChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onFontFamiliesChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedLayoutIdChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onLayoutsChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onConnectorEvent: async () => getEditorResponseData(castToEditorResponse(null)),
    onConnectorsChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onZoomChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onActionsChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedPageIdChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onPagesChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onPageSnapshotInvalidated: async () => getEditorResponseData(castToEditorResponse(null)),
    onPageSizeChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onScrubberPositionChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onUndoStackStateChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onCustomUndoDataChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onShapeCornerRadiusChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onCropActiveFrameIdChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onAsyncError: async () => getEditorResponseData(castToEditorResponse(null)),
    onViewModeChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onViewportRequested: async () => getEditorResponseData(castToEditorResponse(null)),
    onBarcodeValidationChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onDataSourceIdChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onInjectedDataChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onDocumentIssueListChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onEngineEditModeChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onBrandKitMediaChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onBrandKitThemeChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onLayersChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onSelectedLayerIdsChanged: async () => getEditorResponseData(castToEditorResponse(null)),
    onCanvasFramesManipulated: async () => getEditorResponseData(castToEditorResponse(null)),
};

beforeEach(() => {
    jest.spyOn(mockEditorApi, 'onAnimationChanged');
    jest.spyOn(mockEditorApi, 'onSelectedFrameLayoutChanged');
    jest.spyOn(mockEditorApi, 'onSelectedFramesLayoutChanged');
    jest.spyOn(mockEditorApi, 'onFramesLayoutChanged');
    jest.spyOn(mockEditorApi, 'onSelectedFrameContentChanged');
    jest.spyOn(mockEditorApi, 'onSelectedFramesContentChanged');
    jest.spyOn(mockEditorApi, 'onPageSelectionChanged');
    jest.spyOn(mockEditorApi, 'onSelectedLayoutPropertiesChanged');
    jest.spyOn(mockEditorApi, 'onSelectedLayoutUnitChanged');
    jest.spyOn(mockEditorApi, 'onStateChanged');
    jest.spyOn(mockEditorApi, 'onDocumentLoaded');
    jest.spyOn(mockEditorApi, 'onVariableListChanged');
    jest.spyOn(mockEditorApi, 'onSelectedToolChanged');
    jest.spyOn(mockEditorApi, 'onAnimationPlaybackChanged');
    jest.spyOn(mockEditorApi, 'onUndoStateChanged');
    jest.spyOn(mockEditorApi, 'onSelectedLayoutFramesChanged');
    jest.spyOn(mockEditorApi, 'onSelectedTextStyleChanged');
    jest.spyOn(mockEditorApi, 'onColorsChanged');
    jest.spyOn(mockEditorApi, 'onParagraphStylesChanged');
    jest.spyOn(mockEditorApi, 'onCharacterStylesChanged');
    jest.spyOn(mockEditorApi, 'onFontFamiliesChanged');
    jest.spyOn(mockEditorApi, 'onSelectedLayoutIdChanged');
    jest.spyOn(mockEditorApi, 'onLayoutsChanged');
    jest.spyOn(mockEditorApi, 'onConnectorEvent');
    jest.spyOn(mockEditorApi, 'onConnectorsChanged');
    jest.spyOn(mockEditorApi, 'onZoomChanged');
    jest.spyOn(mockEditorApi, 'onActionsChanged');
    jest.spyOn(mockEditorApi, 'onSelectedPageIdChanged');
    jest.spyOn(mockEditorApi, 'onPagesChanged');
    jest.spyOn(mockEditorApi, 'onPageSnapshotInvalidated');
    jest.spyOn(mockEditorApi, 'onPageSizeChanged');
    jest.spyOn(mockEditorApi, 'onScrubberPositionChanged');
    jest.spyOn(mockEditorApi, 'onUndoStackStateChanged');
    jest.spyOn(mockEditorApi, 'onCustomUndoDataChanged');
    jest.spyOn(mockEditorApi, 'onShapeCornerRadiusChanged');
    jest.spyOn(mockEditorApi, 'onCropActiveFrameIdChanged');
    jest.spyOn(mockEditorApi, 'onAsyncError');
    jest.spyOn(mockEditorApi, 'onViewModeChanged');
    jest.spyOn(mockEditorApi, 'onBarcodeValidationChanged');
    jest.spyOn(mockEditorApi, 'onViewportRequested');
    jest.spyOn(mockEditorApi, 'onDataSourceIdChanged');
    jest.spyOn(mockEditorApi, 'onInjectedDataChanged');
    jest.spyOn(mockEditorApi, 'onDocumentIssueListChanged');
    jest.spyOn(mockEditorApi, 'onEngineEditModeChanged');
    jest.spyOn(mockEditorApi, 'onBrandKitMediaChanged');
    jest.spyOn(mockEditorApi, 'onBrandKitThemeChanged');
    jest.spyOn(mockEditorApi, 'onLayersChanged');
    jest.spyOn(mockEditorApi, 'onSelectedLayerIdsChanged');

    mockedConfig = ConfigHelper.createRuntimeConfig(mockEditorApi);
    mockedSubscriberController = new SubscriberController(mockedConfig, mockLocalConfig);
    mockedAnimation = mockFrameAnimation;
});

afterEach(() => {
    jest.restoreAllMocks();
});
describe('SubscriberController', () => {
    it('Should be possible to subscribe to onScrubberPositionChanged', async () => {
        await mockedSubscriberController.onAnimationChanged(JSON.stringify(mockedAnimation));

        await mockedSubscriberController.onAnimationPlaybackChanged(JSON.stringify('test'));
        expect(mockEditorApi.onScrubberPositionChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onScrubberPositionChanged).toHaveBeenLastCalledWith('test');
    });
    it('Should be possible to subscribe to onSelectedFramesLayoutChanged when a single frame is passed', async () => {
        await mockedSubscriberController.onSelectedFramesLayoutChanged('[2]');

        expect(mockEditorApi.onSelectedFramesLayoutChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFramesLayoutChanged).toHaveBeenCalledWith([2]);

        expect(mockEditorApi.onSelectedFrameLayoutChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFrameLayoutChanged).toHaveBeenCalledWith(2);
    });
    it('Should be possible to subscribe to onSelectedFramesLayoutChanged when multiple frames are passed', async () => {
        await mockedSubscriberController.onSelectedFramesLayoutChanged('[1,2]');

        expect(mockEditorApi.onSelectedFramesLayoutChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFramesLayoutChanged).toHaveBeenCalledWith([1, 2]);

        expect(mockEditorApi.onSelectedFrameLayoutChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFrameLayoutChanged).toHaveBeenCalledWith(undefined);
    });
    it('Should be possible to subscribe to onFramesLayoutChanged when a single frame is passed', async () => {
        await mockedSubscriberController.onFramesLayoutChanged('[2]');

        expect(mockEditorApi.onFramesLayoutChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onFramesLayoutChanged).toHaveBeenCalledWith([2]);
    });
    it('Should be possible to subscribe to onFramesLayoutChanged when multiple frames are passed', async () => {
        await mockedSubscriberController.onFramesLayoutChanged('[1,2]');

        expect(mockEditorApi.onFramesLayoutChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onFramesLayoutChanged).toHaveBeenCalledWith([1, 2]);
    });
    it('Should be possible to subscribe to onSelectedFramesContentChanged when a single frame is passed', async () => {
        await mockedSubscriberController.onSelectedFramesContentChanged('[2]');
        expect(mockEditorApi.onSelectedFramesContentChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFramesContentChanged).toHaveBeenCalledWith([2]);

        expect(mockEditorApi.onSelectedFrameContentChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFrameContentChanged).toHaveBeenCalledWith(2);
    });
    it('Should be possible to subscribe to onSelectedFramesContentChanged when multiple frames are passed', async () => {
        await mockedSubscriberController.onSelectedFramesContentChanged('[1,2]');
        expect(mockEditorApi.onSelectedFramesContentChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFramesContentChanged).toHaveBeenCalledWith([1, 2]);

        expect(mockEditorApi.onSelectedFrameContentChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedFrameContentChanged).toHaveBeenCalledWith(null);
    });
    it('Should be possible to subscribe to onSelectedLayoutPropertiesChanged', async () => {
        await mockedSubscriberController.onSelectedLayoutPropertiesChanged('5');
        expect(mockEditorApi.onSelectedLayoutPropertiesChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedLayoutPropertiesChanged).toHaveBeenCalledWith(5);
    });
    it('Should be possible to subscribe to onSelectedLayoutUnitChanged', async () => {
        await mockedSubscriberController.onSelectedLayoutUnitChanged('mm');
        expect(mockEditorApi.onSelectedLayoutUnitChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onSelectedLayoutUnitChanged).toHaveBeenCalledWith(MeasurementUnit.mm);
    });
    it('Should be possible to subscribe to onPageSelectionChanged', async () => {
        await mockedSubscriberController.onPageSelectionChanged('a');
        expect(mockEditorApi.onPageSelectionChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to the onStateChanged', async () => {
        await mockedSubscriberController.onStateChanged();
        expect(mockEditorApi.onStateChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to the onDocumentLoaded', async () => {
        await mockedSubscriberController.onDocumentLoaded();
        expect(mockEditorApi.onDocumentLoaded).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onVariableListChanged', async () => {
        await mockedSubscriberController.onVariableListChanged(
            '[{"id":"1","type":"group"},{"id":"varList","type":"list","selected": {"value": "Orange"},"items":[{"value":"Apple"},{"value":"Pear"},{"value":"Orange"}]}]',
        );
        expect(mockEditorApi.onVariableListChanged).toHaveBeenCalled();
        expect(mockEditorApi.onVariableListChanged).toHaveBeenCalledWith([
            { id: '1', type: VariableType.group },
            { id: 'varList', type: VariableType.list, selected: 'Orange', items: ['Apple', 'Pear', 'Orange'] },
        ]);
    });
    it('Should be possible to subscribe to onSelectedLayoutFramesChanged', async () => {
        await mockedSubscriberController.onSelectedLayoutFramesChanged('5');
        expect(mockEditorApi.onSelectedLayoutFramesChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onColorsChanged', async () => {
        await mockedSubscriberController.onColorsChanged(JSON.stringify([]));
        expect(mockEditorApi.onColorsChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onParagraphStylesChanged', async () => {
        await mockedSubscriberController.onParagraphStylesChanged(JSON.stringify([{ id: 1, name: 'P1' }]));
        expect(mockEditorApi.onParagraphStylesChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onFontFamiliesChanged', async () => {
        await mockedSubscriberController.onFontFamiliesChanged(
            JSON.stringify([{ id: 'id', name: 'name', fontFamilyId: 'fontFamilyId', connectorId: 'id' }]),
        );
        expect(mockEditorApi.onFontFamiliesChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe onCharacterStylesChanged', async () => {
        await mockedSubscriberController.onCharacterStylesChanged(JSON.stringify([{ id: 1, name: 'C1' }]));
        expect(mockEditorApi.onCharacterStylesChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onSelectedLayoutIdChanged', async () => {
        await mockedSubscriberController.onSelectedLayoutIdChanged('new id');
        expect(mockEditorApi.onSelectedLayoutIdChanged).toHaveBeenCalledWith('new id');
    });
    it('Should be possible to subscribe to onLayoutsChanged', async () => {
        await mockedSubscriberController.onLayoutsChanged(
            '[{"id":"0","name":"Rectangle","type":"top","parentId":null,"childLayouts":["2"]}]',
        );
        expect(mockEditorApi.onLayoutsChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onLayoutsChanged).toHaveBeenCalledWith([
            {
                id: '0',
                name: 'Rectangle',
                type: LayoutType.top,
                parentId: null,
                childLayouts: ['2'],
            },
        ]);
    });
    it('Should be possible to subscribe to onConnectorEvent', async () => {
        const connectorEvent = JSON.stringify({ id: 'id', type: ConnectorStateType.loaded });
        await mockedSubscriberController.onConnectorEvent(connectorEvent);
        expect(mockEditorApi.onConnectorEvent).toHaveBeenCalledWith(JSON.parse(connectorEvent));
        expect(mockEditorApi.onConnectorEvent).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onConnectorsChanged', async () => {
        const connectors = JSON.stringify([{ id: 'id', name: 'name', source: ConnectorRegistrationSource.local }]);
        await mockedSubscriberController.onConnectorsChanged(connectors);
        expect(mockEditorApi.onConnectorsChanged).toHaveBeenCalledWith(JSON.parse(connectors));
        expect(mockEditorApi.onConnectorsChanged).toHaveBeenCalledTimes(1);
    });
    it('onConnectorsChanged migrates Next.ConnectorInstance', async () => {
        const grafxSourceId = 'grafx-id';
        // Can't mock it on EditorApi

        const nextGrafxSource: Next.ConnectorGrafxRegistration = {
            source: ConnectorRegistrationSource.grafx,
            id: grafxSourceId,
        };

        const nextGrafxConnector: Next.ConnectorInstance = {
            id: 'connector-id',
            name: 'connector.name',
            iconUrl: 'icon-url',
            source: nextGrafxSource,
        };

        const grafxSource: ConnectorRegistration = {
            source: ConnectorRegistrationSource.grafx,
            url: `${mockBaseUrl}/connectors/${grafxSourceId}`,
        };

        const grafxConnector: ConnectorInstance = {
            id: 'connector-id',
            name: 'connector.name',
            iconUrl: 'icon-url',
            source: grafxSource,
        };

        const connectors = JSON.stringify([nextGrafxConnector]);
        const expectedConnectors = JSON.stringify([grafxConnector]);

        await mockedSubscriberController.onConnectorsChanged(connectors);
        expect(mockEditorApi.onConnectorsChanged).toHaveBeenCalledWith(JSON.parse(expectedConnectors));
        expect(mockEditorApi.onConnectorsChanged).toHaveBeenCalledTimes(1);
    });
    it('Should be possible to subscribe to onZoomChanged', async () => {
        await mockedSubscriberController.onZoomChanged(JSON.stringify(150));
        expect(mockEditorApi.onZoomChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onZoomChanged).toHaveBeenCalledWith(150);
    });
    it('Should be possible to subscribe to onActionsChanged', async () => {
        const actions: DocumentAction[] = [
            {
                name: 'name',
                id: 'id',
                script: 'script',
                triggers: [{ triggers: ['1'], event: ActionEditorEvent.frameMoved }],
                enabled: true,
            },
        ];
        await mockedSubscriberController.onActionsChanged(JSON.stringify(actions));
        expect(mockEditorApi.onActionsChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onActionsChanged).toHaveBeenCalledWith(actions);
    });

    it('Should be possible to subscribe to onSelectedPageIdChanged', async () => {
        await mockedSubscriberController.onSelectedPageIdChanged('newid');
        expect(mockEditorApi.onSelectedPageIdChanged).toHaveBeenCalledWith('newid');
    });

    it('should be possible to subscribe to onPagesChanged', async () => {
        const pages: Page[] = [{ id: 'id', number: 1, isVisible: true, width: 123, height: 456 }];

        await mockedSubscriberController.onPagesChanged(JSON.stringify(pages));
        expect(mockEditorApi.onPagesChanged).toHaveBeenCalledWith(pages);
    });

    it('should be possible to subscribe to onPageSnapshotInvalidated', async () => {
        await mockedSubscriberController.onPageSnapshotInvalidated('123');
        expect(mockEditorApi.onPageSnapshotInvalidated).toHaveBeenCalledWith('123');
    });

    it('should be possible to subscribe to onPageSizeChanged', async () => {
        const pageSize: PageSize = { id: 'id', width: 123, height: 456 };

        await mockedSubscriberController.onPageSizeChanged(JSON.stringify(pageSize));
        expect(mockEditorApi.onPageSizeChanged).toHaveBeenCalledWith(pageSize);
    });

    it('Should call trigger the SelectedToolChanged subscriber when triggered', async () => {
        await mockedSubscriberController.onSelectedToolChanged(ToolType.HAND);
        expect(mockEditorApi.onSelectedToolChanged).toHaveBeenCalled();
        expect(mockEditorApi.onSelectedToolChanged).toHaveBeenCalledWith('hand');
    });

    it('Should call trigger the UndoStateChanges subscriber when triggered', async () => {
        await mockedSubscriberController.onUndoStateChanged(JSON.stringify({ canRedo: false, canUndo: true }));
        expect(mockEditorApi.onUndoStackStateChanged).toHaveBeenCalledTimes(1);
    });

    it('Should call trigger the CustomUndoDataChanged subscriber when triggered', async () => {
        await mockedSubscriberController.onCustomUndoDataChanged(JSON.stringify({ key: 'value' }));
        expect(mockEditorApi.onCustomUndoDataChanged).toHaveBeenCalledTimes(1);
    });

    it('Should be possible to subscribe to onShapeCornerRadiusChanged', async () => {
        const cornerRadius: CornerRadiusUpdateModel = { radiusAll: 5 };
        await mockedSubscriberController.onShapeCornerRadiusChanged(JSON.stringify(cornerRadius));

        expect(mockEditorApi.onShapeCornerRadiusChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onShapeCornerRadiusChanged).toHaveBeenCalledWith(cornerRadius);
    });

    it('Should be possible to subscribe to onCropActiveFrameIdChanged', async () => {
        const id: Id = '1';
        await mockedSubscriberController.onCropActiveFrameIdChanged(id);

        expect(mockEditorApi.onCropActiveFrameIdChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onCropActiveFrameIdChanged).toHaveBeenCalledWith(id);
    });

    it('Should be possible to subscribe to onAsyncError', async () => {
        const asyncError = { message: 'hello' };
        await mockedSubscriberController.onAsyncError(JSON.stringify(asyncError));

        expect(mockEditorApi.onAsyncError).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onAsyncError).toHaveBeenCalledWith(asyncError);
    });

    it('Should parse dataRow async errors into DataRowAsyncError with column metadata in exception context', async () => {
        const asyncError = {
            type: 'dataRow',
            count: 1,
            message: 'Data row error',
            exceptions: [
                {
                    type: 'VariableException',
                    code: 403032,
                    message: 'Invalid value',
                    context: {
                        variableId: 'var-1',
                        columnName: 'email',
                    },
                },
            ],
        };
        await mockedSubscriberController.onAsyncError(JSON.stringify(asyncError));

        expect(mockEditorApi.onAsyncError).toHaveBeenCalledTimes(1);
        const error = (mockEditorApi.onAsyncError as jest.Mock).mock.calls[0][0];
        expect(error).toBeInstanceOf(DataRowAsyncError);
        expect(error.count).toBe(1);
        expect(error.message).toBe('Data row error');
        expect(error.exceptions[0].context).toEqual({
            variableId: 'var-1',
            columnName: 'email',
        });
    });

    describe('onAuthExpired', () => {
        const connectorId = 'connectorId';
        const remoteConnectorId = 'remoteConnectorId';
        const staticHeaderValue = 'Static, 1234';

        const grafxAuthRefreshRequest: AuthRefreshRequest = {
            type: AuthRefreshTypeEnum.grafxToken,
        };

        const anyAuthRefreshRequest: AuthRefreshRequest = {
            connectorId: connectorId,
            remoteConnectorId: remoteConnectorId,
            type: AuthRefreshTypeEnum.any,
            headerValue: staticHeaderValue,
            connectorDefinition: {
                id: 'connectorId',
                name: 'connectorName',
                type: ConnectorType.media,
                supportedAuthentication: {
                    browser: [ConnectorSupportedAuth.StaticKey],
                    server: [ConnectorSupportedAuth.StaticKey],
                    integration: [ConnectorSupportedAuth.None],
                },
            },
        };

        it('returns the token defined by the callback', async () => {
            const refreshedToken = 'newToken';

            const localMockConfig = ConfigHelper.createRuntimeConfig({
                onAuthExpired: jest
                    .fn()
                    .mockReturnValue(
                        new Promise<AuthCredentials | null>((resolve) =>
                            resolve(new GrafxTokenAuthCredentials(refreshedToken)),
                        ),
                    ),
            });

            const mockedSubscriberController = new SubscriberController(localMockConfig, new Map<string, string>());

            const resultJsonString = await mockedSubscriberController.onAuthExpired(
                JSON.stringify(grafxAuthRefreshRequest),
            );

            const resultAuth: GrafxTokenAuthCredentials = JSON.parse(resultJsonString!);

            expect(resultAuth.token).toBe(refreshedToken);
            expect(localMockConfig.onAuthExpired).toHaveBeenCalledWith(grafxAuthRefreshRequest);
            expect(localMockConfig.onAuthExpired).toHaveBeenCalledTimes(1);
        });

        it('returns the notification defined by the callback', async () => {
            const localMockConfig = ConfigHelper.createRuntimeConfig({
                onAuthExpired: jest
                    .fn()
                    .mockReturnValue(
                        new Promise<AuthCredentials | null>((resolve) => resolve(new RefreshedAuthCredendentials())),
                    ),
            });

            const mockedSubscriberController = new SubscriberController(localMockConfig, new Map<string, string>());

            const resultJsonString = await mockedSubscriberController.onAuthExpired(
                JSON.stringify(anyAuthRefreshRequest),
            );

            const resultAuth = JSON.parse(resultJsonString!);

            expect(resultAuth.type).toBe(AuthCredentialsTypeEnum.refreshed);
            expect(localMockConfig.onAuthExpired).toHaveBeenCalledWith(anyAuthRefreshRequest);
            expect(localMockConfig.onAuthExpired).toHaveBeenCalledTimes(1);
        });

        it('returns a null token if the listener is not defined', async () => {
            const mockedSubscriberController = new SubscriberController(
                ConfigHelper.createRuntimeConfig({}),
                new Map<string, string>(),
            );

            const result = await mockedSubscriberController.onAuthExpired(JSON.stringify(grafxAuthRefreshRequest));

            expect(result).toBe(null);
        });
    });

    it('Should call the ViewModeChanged subscriber when triggered', async () => {
        await mockedSubscriberController.onViewModeChanged(ViewMode.normal);
        expect(mockEditorApi.onViewModeChanged).toHaveBeenCalled();
        expect(mockEditorApi.onViewModeChanged).toHaveBeenCalledWith('normal');
    });

    it('Should call BarcodeValidationChanged subscriber when triggered', async () => {
        await mockedSubscriberController.onBarcodeValidationChanged(
            JSON.stringify([{ id: '1', validationResult: 'success' }]),
        );
        expect(mockEditorApi.onBarcodeValidationChanged).toHaveBeenCalled();
        expect(mockEditorApi.onBarcodeValidationChanged).toHaveBeenCalledWith([
            { id: '1', validationResult: BarcodeValidationResult.success },
        ]);
    });

    describe('onViewportRequested', () => {
        it('returns the viewport defined by the callback', () => {
            const viewport: Viewport = { top: 0, left: 0, width: 100, height: 100, margin: 10 };

            const localMockConfig = ConfigHelper.createRuntimeConfig({
                onViewportRequested: jest.fn().mockReturnValue(viewport),
            });

            jest.spyOn(localMockConfig, 'onViewportRequested');

            const mockedSubscriberController = new SubscriberController(localMockConfig, new Map<string, string>());

            const resultJsonString = mockedSubscriberController.onViewportRequested();

            const resultViewport: Viewport = JSON.parse(resultJsonString!);

            expect(resultViewport).toStrictEqual(viewport);
            expect(localMockConfig.onViewportRequested).toHaveBeenCalledTimes(1);
        });

        it('returns a null token if the listener is not defined', () => {
            const mockedSubscriberController = new SubscriberController(
                ConfigHelper.createRuntimeConfig({}),
                new Map<string, string>(),
            );

            const result = mockedSubscriberController.onViewportRequested();

            expect(result).toBe(null);
        });
    });

    it('should be possible to subscribe to onDataSourceIdChanged', async () => {
        const connectorId: Id = '1';
        await mockedSubscriberController.onDataSourceIdChanged(connectorId);

        expect(mockEditorApi.onDataSourceIdChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onDataSourceIdChanged).toHaveBeenCalledWith(connectorId);
    });

    it('should be possible to subscribe to onInjectedDataChanged', async () => {
        const variableId: Id = 'injected-data-source-var-1';
        await mockedSubscriberController.onInjectedDataChanged(variableId);

        expect(mockEditorApi.onInjectedDataChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onInjectedDataChanged).toHaveBeenCalledWith(variableId);
    });

    it('should be possible to subscribe to onDocumentIssueListChanged', async () => {
        const documentIssues: DocumentIssue[] = [
            { fontId: 'fontId', name: 'fontName', type: DocumentIssueTypeEnum.fontLoading },
            { variableId: 'variableId', type: DocumentIssueTypeEnum.dataSourceUnavailable },
            {
                variableId: 'variableId',
                componentFrameId: 'componentFrameId',
                type: DocumentIssueTypeEnum.dataSourceUnconfigured,
            },
        ];
        await mockedSubscriberController.onDocumentIssueListChanged(JSON.stringify(documentIssues));

        expect(mockEditorApi.onDocumentIssueListChanged).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.onDocumentIssueListChanged).toHaveBeenCalledWith(documentIssues);
    });

    it('Should call onEngineEditModeChanged subscriber when triggered', async () => {
        await mockedSubscriberController.onEngineEditModeChanged(
            JSON.stringify([{ frameId: '1', mode: EngineEditModeType.frameSubjectArea }]),
        );
        expect(mockEditorApi.onEngineEditModeChanged).toHaveBeenCalled();
        expect(mockEditorApi.onEngineEditModeChanged).toHaveBeenCalledWith([
            { frameId: '1', mode: EngineEditModeType.frameSubjectArea },
        ]);
    });

    it('Should call onBrandKitMediaChanged subscriber when triggered', async () => {
        await mockedSubscriberController.onBrandKitMediaChanged(JSON.stringify({}));
        expect(mockEditorApi.onBrandKitMediaChanged).toHaveBeenCalled();
        expect(mockEditorApi.onBrandKitMediaChanged).toHaveBeenCalledWith({});
    });

    it('Should call onBrandKitThemeChanged subscriber with the theme name when triggered', async () => {
        const callback = jest.fn();
        mockedConfig.events.onBrandKitThemeChanged.registerCallback(callback);
        await mockedSubscriberController.onBrandKitThemeChanged('Dark');
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith('Dark');
        expect(mockEditorApi.onBrandKitThemeChanged).toHaveBeenCalledWith('Dark');
    });

    it('Should call onBrandKitThemeChanged subscriber with null when no theme is active', async () => {
        const callback = jest.fn();
        mockedConfig.events.onBrandKitThemeChanged.registerCallback(callback);
        await mockedSubscriberController.onBrandKitThemeChanged(null);
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null);
        expect(mockEditorApi.onBrandKitThemeChanged).toHaveBeenCalledWith(null);
    });

    it('Should call onLayersChanged subscriber with parsed layers when triggered', async () => {
        const layers: Layer[] = [
            {
                id: 'layer-1',
                name: 'Layer 1',
                frameIds: ['frame-1'],
                isLocked: false,
                outputProperties: { outputMode: LayerOutputMode.sameAsVisibility },
            },
            {
                id: 'layer-2',
                name: 'Layer 2',
                frameIds: [],
                isLocked: true,
                outputProperties: { outputMode: LayerOutputMode.alwaysIncluded },
            },
        ];
        const callback = jest.fn();
        mockedConfig.events.onLayersChanged.registerCallback(callback);
        await mockedSubscriberController.onLayersChanged(JSON.stringify(layers));
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(layers);
        expect(mockEditorApi.onLayersChanged).toHaveBeenCalledWith(layers);
    });

    it('Should call onSelectedLayerIdsChanged subscriber with parsed layer ids when triggered', async () => {
        const callback = jest.fn();
        mockedConfig.events.onSelectedLayerIdsChanged.registerCallback(callback);
        await mockedSubscriberController.onSelectedLayerIdsChanged(JSON.stringify(['layer-2', 'layer-1']));
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(['layer-2', 'layer-1']);
        expect(mockEditorApi.onSelectedLayerIdsChanged).toHaveBeenCalledWith(['layer-2', 'layer-1']);
    });

    it('Should call onCanvasFramesManipulated subscriber with parsed frame ids when triggered', async () => {
        const callback = jest.fn();
        mockedConfig.events.onCanvasFramesManipulated.registerCallback(callback);
        await mockedSubscriberController.onCanvasFramesManipulated(JSON.stringify(['frame-1', 'frame-2']));
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(['frame-1', 'frame-2']);
    });
});
