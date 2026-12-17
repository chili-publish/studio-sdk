import { VariableController } from '../../controllers/VariableController';
import {
    DataSourceVariable,
    DataSourceVariableDisplayOptionsType,
    Day,
    ImageVariable,
    ListVariable,
    ListVariableItem,
    Locale,
    Variable,
    VariableType,
    VariableUsagesReport,
    VariableVisibilityType,
    VariableVisibilityVisible,
    DataSourceVariableSourceType,
} from '../../types/VariableTypes';
import { EditorAPI, PrivateData } from '../../types/CommonTypes';
import { castToEditorResponse, getEditorResponseData } from '../../utils/EditorResponseData';
import { ConnectorRegistration, ConnectorRegistrationSource } from '../../types/ConnectorTypes';
import { DataItemMappingTools } from '../../utils/DataItemMappingTools';

afterEach(() => {
    jest.restoreAllMocks();
});

describe('VariableController', () => {
    let mockedVariableController: VariableController;

    const connectorId = 'connectorId';
    const variableId = 'variableId';
    const privateData = { hello: 'world' } as PrivateData;

    const mockedDataItemMappingTools = new DataItemMappingTools();

    const variable: ImageVariable = {
        id: variableId,
        type: VariableType.image,
        name: '',
        label: '',
        isReadonly: false,
        isRequired: false,
        isVisible: true,
        visibility: { type: VariableVisibilityType.visible },
        occurrences: 0,
        value: {
            connectorId: connectorId,
            assetId: 'highres-brush.png',
            resolved: {
                mediaId: 'resolved-brush-id',
            },
            context: {
                searchInUploadFolder: true,
            },
        },
        privateData: {},
        allowQuery: true,
        allowUpload: true,
    };

    const listVar: Variable & { items: ListVariableItem[]; selected?: ListVariableItem } = {
        id: variableId,
        type: VariableType.list,
        name: '',
        label: '',
        isReadonly: false,
        isRequired: false,
        isVisible: true,
        visibility: { type: VariableVisibilityType.visible },
        occurrences: 0,
        selected: { value: 'abc', displayValue: 'A-B-C' },
        items: [{ value: 'abc', displayValue: 'A-B-C' }],
        privateData: {},
    };

    const variables = [listVar];

    const variableUsagesReport: VariableUsagesReport = {
        pages: ['page1', 'page2'],
        frames: ['frame1'],
        actionTrigger: ['trigger1'],
        variables: ['var1', 'var2'],
        outputDataSource: true,
    };

    const injectedDataSourceVariable: DataSourceVariable = {
        id: 'injected-data-source-var-1',
        type: VariableType.dataSource,
        name: '',
        label: '',
        isReadonly: false,
        isRequired: false,
        isVisible: true,
        visibility: { type: VariableVisibilityType.visible },
        occurrences: 0,
        privateData: {},
        displayOptions: { type: DataSourceVariableDisplayOptionsType.table },
        value: {
            type: DataSourceVariableSourceType.injected,
            model: [{ name: 'id', type: 'singleLine' }],
            itemIdPropertyName: 'id',
        },
    };

    const mockEditorApi: EditorAPI = {
        getVariableById: async () => getEditorResponseData(castToEditorResponse(variable)),
        getVariableByName: async () => getEditorResponseData(castToEditorResponse(listVar)),
        getVariables: async () => getEditorResponseData(castToEditorResponse(variables)),
        addVariable: async () => getEditorResponseData(castToEditorResponse(null)),
        removeVariables: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableLabel: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariablePlaceholder: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableHelpText: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableDescription: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableType: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableRuleSetId: async () => getEditorResponseData(castToEditorResponse(null)),
        setListVariableItems: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableValue: async () => getEditorResponseData(castToEditorResponse(null)),
        setDataSourceVariableDisplayOptions: async () => getEditorResponseData(castToEditorResponse(null)),
        groupVariables: async () => getEditorResponseData(castToEditorResponse(null)),
        duplicateVariable: async () => getEditorResponseData(castToEditorResponse(null)),
        moveVariable: async () => getEditorResponseData(castToEditorResponse(null)),
        moveVariables: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableVisibility: async () => getEditorResponseData(castToEditorResponse(null)),
        setLayoutsForVariableVisibility: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableIsRequired: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableIsReadonly: async () => getEditorResponseData(castToEditorResponse(null)),
        ungroupVariable: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableName: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableSource: async () => getEditorResponseData(castToEditorResponse(null)),
        getImageVariableConnectorId: async () => getEditorResponseData(castToEditorResponse('connectorId')),
        setImageVariableConnector: async () => getEditorResponseData(castToEditorResponse('newConnectorId')),
        updateDateVariableProperties: async () => getEditorResponseData(castToEditorResponse(null)),
        updateNumberVariableProperties: async () => getEditorResponseData(castToEditorResponse(null)),
        updateVariablePrefixSuffixProperties: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariablePrivateData: async () => getEditorResponseData(castToEditorResponse(null)),
        getVariablePrivateData: async () => getEditorResponseData(castToEditorResponse(privateData)),
        setImageVariableAllowQuery: async () => getEditorResponseData(castToEditorResponse(null)),
        setImageVariableAllowUpload: async () => getEditorResponseData(castToEditorResponse(null)),
        setImageVariableUploadMinSize: async () => getEditorResponseData(castToEditorResponse(null)),
        setImageVariableValueWithContext: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableRemoveParagraphIfEmpty: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableCharacterLimit: async () => getEditorResponseData(castToEditorResponse(null)),
        setVariableIsDontBreak: async () => getEditorResponseData(castToEditorResponse(null)),
        highlightVariableUsages: async () => getEditorResponseData(castToEditorResponse(variableUsagesReport)),
        getInjectedDataSourceVariableData: async () =>
            getEditorResponseData(
                castToEditorResponse({
                    data: [{ id: '1' }, { id: '2' }, { id: '3' }],
                    continuationToken: null,
                    previousPageToken: null,
                }),
            ),
        setDataSourceVariableSourceType: async () => getEditorResponseData(castToEditorResponse(null)),
        setInjectedDataSourceVariableModel: async () => getEditorResponseData(castToEditorResponse(null)),
        setDataSourceVariableConnector: async () => getEditorResponseData(castToEditorResponse('newConnectorId')),
    };

    beforeEach(() => {
        mockedVariableController = new VariableController(mockEditorApi, mockedDataItemMappingTools);
        jest.spyOn(mockEditorApi, 'getVariableById');
        jest.spyOn(mockEditorApi, 'getVariableByName');
        jest.spyOn(mockEditorApi, 'getVariables');
        jest.spyOn(mockEditorApi, 'addVariable');
        jest.spyOn(mockEditorApi, 'removeVariables');
        jest.spyOn(mockEditorApi, 'setVariableLabel');
        jest.spyOn(mockEditorApi, 'setVariablePlaceholder');
        jest.spyOn(mockEditorApi, 'setVariableHelpText');
        jest.spyOn(mockEditorApi, 'setVariableDescription');
        jest.spyOn(mockEditorApi, 'setVariableType');
        jest.spyOn(mockEditorApi, 'setVariableRuleSetId');
        jest.spyOn(mockEditorApi, 'setListVariableItems');
        jest.spyOn(mockEditorApi, 'setVariableValue');
        jest.spyOn(mockEditorApi, 'setDataSourceVariableDisplayOptions');
        jest.spyOn(mockEditorApi, 'groupVariables');
        jest.spyOn(mockEditorApi, 'duplicateVariable');
        jest.spyOn(mockEditorApi, 'moveVariable');
        jest.spyOn(mockEditorApi, 'moveVariables');
        jest.spyOn(mockEditorApi, 'setVariableVisibility');
        jest.spyOn(mockEditorApi, 'setLayoutsForVariableVisibility');
        jest.spyOn(mockEditorApi, 'setVariableIsRequired');
        jest.spyOn(mockEditorApi, 'setVariableIsReadonly');
        jest.spyOn(mockEditorApi, 'ungroupVariable');
        jest.spyOn(mockEditorApi, 'setVariableName');
        jest.spyOn(mockEditorApi, 'setVariableSource');
        jest.spyOn(mockEditorApi, 'getImageVariableConnectorId');
        jest.spyOn(mockEditorApi, 'setImageVariableConnector');
        jest.spyOn(mockEditorApi, 'updateDateVariableProperties');
        jest.spyOn(mockEditorApi, 'updateNumberVariableProperties');
        jest.spyOn(mockEditorApi, 'updateVariablePrefixSuffixProperties');
        jest.spyOn(mockEditorApi, 'setVariablePrivateData');
        jest.spyOn(mockEditorApi, 'getVariablePrivateData');
        jest.spyOn(mockEditorApi, 'setImageVariableAllowQuery');
        jest.spyOn(mockEditorApi, 'setImageVariableAllowUpload');
        jest.spyOn(mockEditorApi, 'setImageVariableUploadMinSize');
        jest.spyOn(mockEditorApi, 'setImageVariableValueWithContext');
        jest.spyOn(mockEditorApi, 'setVariableRemoveParagraphIfEmpty');
        jest.spyOn(mockEditorApi, 'setVariableCharacterLimit');
        jest.spyOn(mockEditorApi, 'setVariableIsDontBreak');
        jest.spyOn(mockEditorApi, 'highlightVariableUsages');
        jest.spyOn(mockEditorApi, 'getInjectedDataSourceVariableData');
        jest.spyOn(mockEditorApi, 'setDataSourceVariableSourceType');
        jest.spyOn(mockEditorApi, 'setInjectedDataSourceVariableModel');
        jest.spyOn(mockEditorApi, 'setDataSourceVariableConnector');
    });

    it('get variable by id', async () => {
        await mockedVariableController.getById('2');
        expect(mockEditorApi.getVariableById).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.getVariableById).toHaveBeenCalledWith('2');
    });

    it('get variable by name', async () => {
        const result = await mockedVariableController.getByName('name');
        expect(mockEditorApi.getVariableByName).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.getVariableByName).toHaveBeenCalledWith('name');
        // Backwards compatibility layer maps the new `VariableListItem` into a string.
        expect((result.parsedData as ListVariable).items).toStrictEqual(['abc']);
        expect((result.parsedData as ListVariable).selected).toStrictEqual('abc');
    });

    it('get variable list', async () => {
        const result = await mockedVariableController.getAll();
        expect(mockEditorApi.getVariables).toHaveBeenCalledTimes(1);
        // Backwards compatibility layer maps the new `VariableListItem` into a string.
        expect((result.parsedData as ListVariable[])[0].items).toStrictEqual(['abc']);
        expect((result.parsedData as ListVariable[])[0].selected).toStrictEqual('abc');
    });

    it('create a new variable', async () => {
        await mockedVariableController.create('2', VariableType.shortText);
        expect(mockEditorApi.addVariable).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.addVariable).toHaveBeenCalledWith('2', VariableType.shortText);
    });

    it('remove a variable', async () => {
        await mockedVariableController.remove(['2']);
        expect(mockEditorApi.removeVariables).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.removeVariables).toHaveBeenCalledWith(['2']);
    });

    it('set variable name', async () => {
        await mockedVariableController.rename('3', 'newName');
        expect(mockEditorApi.setVariableName).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableName).toHaveBeenCalledWith('3', 'newName');
    });

    it('set variable label', async () => {
        await mockedVariableController.setLabel('3', 'newLabel');
        expect(mockEditorApi.setVariableLabel).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableLabel).toHaveBeenCalledWith('3', 'newLabel');
    });

    it('set variable placeholder', async () => {
        await mockedVariableController.setPlaceholder('3', 'newPlaceholder');
        expect(mockEditorApi.setVariablePlaceholder).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariablePlaceholder).toHaveBeenCalledWith('3', 'newPlaceholder');
    });

    it('reset variable placeholder', async () => {
        await mockedVariableController.resetPlaceholder('3');
        expect(mockEditorApi.setVariablePlaceholder).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariablePlaceholder).toHaveBeenCalledWith('3', null);
    });

    it('set variable help text', async () => {
        await mockedVariableController.setHelpText('3', 'newHelpText');
        expect(mockEditorApi.setVariableHelpText).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableHelpText).toHaveBeenCalledWith('3', 'newHelpText');
    });

    it('reset variable help text', async () => {
        await mockedVariableController.resetHelpText('3');
        expect(mockEditorApi.setVariableHelpText).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableHelpText).toHaveBeenCalledWith('3', null);
    });

    it('set variable description', async () => {
        await mockedVariableController.setDescription('3', 'newDescription');
        expect(mockEditorApi.setVariableDescription).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableDescription).toHaveBeenCalledWith('3', 'newDescription');
    });

    it('reset variable description', async () => {
        await mockedVariableController.resetDescription('3');
        expect(mockEditorApi.setVariableDescription).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableDescription).toHaveBeenCalledWith('3', null);
    });

    it('set variable type', async () => {
        await mockedVariableController.setType('3', VariableType.group);
        expect(mockEditorApi.setVariableType).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableType).toHaveBeenCalledWith('3', VariableType.group);
    });

    it('sets the variable rule set id', async () => {
        const ruleSetId = 'rule-set-42';
        await mockedVariableController.setRuleSetId('3', ruleSetId);
        expect(mockEditorApi.setVariableRuleSetId).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableRuleSetId).toHaveBeenCalledWith('3', ruleSetId);
    });

    it('sets the variable list items', async () => {
        await mockedVariableController.setListVariable('listId', ['a', 'b', 'c']);
        expect(mockEditorApi.setListVariableItems).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setListVariableItems).toHaveBeenCalledWith(
            'listId',
            (<ListVariableItem[]>[{ value: 'a' }, { value: 'b' }, { value: 'c' }]).map((item) => JSON.stringify(item)),
        );
    });

    it('set variable string value', async () => {
        await mockedVariableController.setValue('3', 'value');
        expect(mockEditorApi.setVariableValue).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableValue).toHaveBeenCalledWith('3', 'value');
    });

    it('set variable bool value', async () => {
        await mockedVariableController.setValue('3', true);
        expect(mockEditorApi.setVariableValue).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableValue).toHaveBeenCalledWith('3', true);
    });

    it('group variables', async () => {
        await mockedVariableController.groupVariables('3', ['2', '5']);
        expect(mockEditorApi.groupVariables).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.groupVariables).toHaveBeenCalledWith('3', ['2', '5']);
    });

    it('duplicate variable', async () => {
        await mockedVariableController.duplicate('3');
        expect(mockEditorApi.duplicateVariable).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.duplicateVariable).toHaveBeenCalledWith('3');
    });

    it('moveVariable variable', async () => {
        await mockedVariableController.move(0, '1', '6');
        expect(mockEditorApi.moveVariable).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.moveVariable).toHaveBeenCalledWith('1', '6', 0);
    });

    it('moveVariables', async () => {
        await mockedVariableController.moveVariables(0, ['1'], '6');
        expect(mockEditorApi.moveVariables).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.moveVariables).toHaveBeenCalledWith(['1'], '6', 0);
    });

    it('setVariableVisibility', async () => {
        const visibility = { type: VariableVisibilityType.visible } as VariableVisibilityVisible;

        await mockedVariableController.setVariableVisibility('1', visibility);
        expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledWith('1', JSON.stringify(visibility));
    });

    describe('deprecated methods redirections', () => {
        it('set isVisible: true', async () => {
            await mockedVariableController.setIsVisible('1', true);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledTimes(1);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledWith(
                '1',
                JSON.stringify({ type: VariableVisibilityType.visible }),
            );
        });

        it('set isVisible: false', async () => {
            await mockedVariableController.setIsVisible('1', false);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledTimes(1);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledWith(
                '1',
                JSON.stringify({ type: VariableVisibilityType.invisible }),
            );
        });

        it('set isHidden: true', async () => {
            await mockedVariableController.setIsHidden('1', true);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledTimes(1);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledWith(
                '1',
                JSON.stringify({ type: VariableVisibilityType.invisible }),
            );
        });

        it('set isHidden: false', async () => {
            await mockedVariableController.setIsHidden('1', false);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledTimes(1);
            expect(mockEditorApi.setVariableVisibility).toHaveBeenCalledWith(
                '1',
                JSON.stringify({ type: VariableVisibilityType.visible }),
            );
        });
    });

    it('setLayoutsForVariableVisibility', async () => {
        await mockedVariableController.setLayoutsForVariableVisibility(['6']);
        expect(mockEditorApi.setLayoutsForVariableVisibility).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setLayoutsForVariableVisibility).toHaveBeenCalledWith('["6"]');
    });

    it('setLayoutsForVariableVisibility with null and undefined', async () => {
        await mockedVariableController.setLayoutsForVariableVisibility(null);
        await mockedVariableController.setLayoutsForVariableVisibility(undefined);
        expect(mockEditorApi.setLayoutsForVariableVisibility).toHaveBeenCalledTimes(2);
        expect(mockEditorApi.setLayoutsForVariableVisibility).toHaveBeenCalledWith(null);
    });

    it('set isRequired', async () => {
        await mockedVariableController.setIsRequired('1', true);
        expect(mockEditorApi.setVariableIsRequired).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableIsRequired).toHaveBeenCalledWith('1', true);
    });

    it('set removeParagraphIfEmpty', async () => {
        await mockedVariableController.setRemoveParagraphIfEmpty('1', true);
        expect(mockEditorApi.setVariableRemoveParagraphIfEmpty).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableRemoveParagraphIfEmpty).toHaveBeenCalledWith('1', true);
    });

    it('set maxCharacters', async () => {
        await mockedVariableController.setVariableCharacterLimit('1', 5);
        expect(mockEditorApi.setVariableCharacterLimit).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableCharacterLimit).toHaveBeenCalledWith('1', 5);
    });

    it('set isReadonly', async () => {
        await mockedVariableController.setIsReadonly('1', true);
        expect(mockEditorApi.setVariableIsReadonly).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableIsReadonly).toHaveBeenCalledWith('1', true);
    });

    it('ungroup variables', async () => {
        await mockedVariableController.ungroupVariables('1');
        expect(mockEditorApi.ungroupVariable).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.ungroupVariable).toHaveBeenCalledWith('1');
    });

    it('get image variable connector id', async () => {
        const varId = '1';

        const response = await mockedVariableController.getImageVariableConnectorId(varId);

        expect(mockEditorApi.getImageVariableConnectorId).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.getImageVariableConnectorId).toHaveBeenCalledWith(varId);
        expect(response?.parsedData).toBe('connectorId');
    });

    it('set image variable connector', async () => {
        const registration: ConnectorRegistration = {
            url: 'test://test.test',
            source: ConnectorRegistrationSource.url,
        };

        const response = await mockedVariableController.setImageVariableConnector(variableId, registration);

        expect(mockEditorApi.setImageVariableConnector).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setImageVariableConnector).toHaveBeenCalledWith(variableId, JSON.stringify(registration));
        expect(response?.parsedData).toBe('newConnectorId');
    });

    it('set image variable Grafx connector', async () => {
        const grafxRegistration: ConnectorRegistration = {
            source: ConnectorRegistrationSource.grafx,
            url: 'http://mock.url/grafx-id',
        };

        const response = await mockedVariableController.setImageVariableConnector(variableId, grafxRegistration);

        // MigratedConnectorGrafxRegistration type
        const expectedGrafxRegistration = {
            id: 'grafx-id',
            source: ConnectorRegistrationSource.grafx,
        };

        expect(mockEditorApi.setImageVariableConnector).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setImageVariableConnector).toHaveBeenCalledWith(
            variableId,
            JSON.stringify(expectedGrafxRegistration),
        );
        expect(response?.parsedData).toBe('newConnectorId');
    });

    it('remove variable source', async () => {
        const varId = '1';

        await mockedVariableController.removeSource(varId);

        expect(mockEditorApi.setVariableValue).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableValue).toHaveBeenCalledWith(varId, null);
    });

    it('sets the data source variable display options to list with display column', async () => {
        const varId = 'data-source-var-1';
        const displayOptionsType = DataSourceVariableDisplayOptionsType.list;
        const displayColumn = 'columnId';

        await mockedVariableController.dataSource.setDisplayOptions(varId, displayOptionsType, displayColumn);

        expect(mockEditorApi.setDataSourceVariableDisplayOptions).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setDataSourceVariableDisplayOptions).toHaveBeenCalledWith(
            varId,
            displayOptionsType,
            displayColumn,
        );
    });

    it('sets the data source variable display options to table', async () => {
        const varId = 'data-source-var-2';
        const displayOptionsType = DataSourceVariableDisplayOptionsType.table;

        await mockedVariableController.dataSource.setDisplayOptions(varId, displayOptionsType);

        expect(mockEditorApi.setDataSourceVariableDisplayOptions).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setDataSourceVariableDisplayOptions).toHaveBeenCalledWith(
            varId,
            displayOptionsType,
            undefined,
        );
    });

    it('updates the date start date', async () => {
        await mockedVariableController.date.setStartDate('1', { offset: 4, type: 'relative' });
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ startDate: { value: { offset: 4, type: 'relative' } } }),
        );
    });
    it('updates the date end date', async () => {
        await mockedVariableController.date.setEndDate('1', { value: '2022-12-13', type: 'absolute' });
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ endDate: { value: { value: '2022-12-13', type: 'absolute' } } }),
        );
    });
    it('updates the date excluded days', async () => {
        await mockedVariableController.date.setExcludedDays('1', [Day.Monday, Day.Friday]);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ excludedDays: { value: [Day.Monday, Day.Friday] } }),
        );
    });
    it('updates the date locale', async () => {
        await mockedVariableController.date.setLocale('1', Locale.es_ES);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ locale: { value: Locale.es_ES } }),
        );
    });
    it('updates the date format', async () => {
        await mockedVariableController.date.setDisplayFormat('1', 'yyyy-MM-dd');
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateDateVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ displayFormat: { value: 'yyyy-MM-dd' } }),
        );
    });

    it('updates the minimum variable value', async () => {
        await mockedVariableController.number.setMinimum('1', 20);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ minValue: { value: 20 } }),
        );
    });

    it('updates the maximum variable value', async () => {
        await mockedVariableController.number.setMaximum('1', 20);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ maxValue: { value: 20 } }),
        );
    });

    it('updates the show stepper variable value', async () => {
        await mockedVariableController.number.setShowStepper('1', false);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ showStepper: { value: false } }),
        );
    });

    it('updates the step size variable value', async () => {
        await mockedVariableController.number.setStepSize('1', 2);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ stepSize: { value: 2 } }),
        );
    });

    it('updates the thousands separator', async () => {
        await mockedVariableController.number.setThousandsSeparator('1', ',');
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ thousandsSeparator: { value: ',' } }),
        );
    });

    it('updates the decimal separator', async () => {
        await mockedVariableController.number.setDecimalSeparator('1', ',');
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ decimalSeparator: { value: ',' } }),
        );
    });

    it('updates the separators with any text', async () => {
        await mockedVariableController.number.setDecimalSeparator('1', '€');
        await mockedVariableController.number.setThousandsSeparator('1', ' . ');
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(2);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenNthCalledWith(
            1,
            '1',
            JSON.stringify({ decimalSeparator: { value: '€' } }),
        );
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenNthCalledWith(
            2,
            '1',
            JSON.stringify({ thousandsSeparator: { value: ' . ' } }),
        );
    });

    it.each(['2', null])('updates the decimal separator character style (%s)', async (characterStyleId) => {
        await mockedVariableController.number.setDecimalSeparatorCharacterStyle('1', characterStyleId);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ decimalSeparatorCharacterStyleId: { value: characterStyleId } }),
        );
    });

    it('updates the decimal places', async () => {
        await mockedVariableController.number.setNumberOfDecimals('1', 2);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ numberOfDecimals: { value: 2 } }),
        );
    });

    it('updates the decimal character style', async () => {
        await mockedVariableController.number.setDecimalCharacterStyle('1', '2');
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateNumberVariableProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ decimalCharacterStyleId: { value: '2' } }),
        );
    });

    it('updates the prefix', async () => {
        await mockedVariableController.setPrefix('1', '$');
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ prefix: { value: '$' } }),
        );
    });

    it('updates the suffix', async () => {
        await mockedVariableController.setSuffix('1', '€');
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ suffix: { value: '€' } }),
        );
    });

    it('updates the prefix style', async () => {
        await mockedVariableController.setPrefixCharacterStyle('1', 'some id');
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ prefixCharacterStyleId: { value: 'some id' } }),
        );
    });

    it('updates the suffix style', async () => {
        await mockedVariableController.setSuffixCharacterStyle('1', 'some id');
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.updateVariablePrefixSuffixProperties).toHaveBeenCalledWith(
            '1',
            JSON.stringify({ suffixCharacterStyleId: { value: 'some id' } }),
        );
    });

    it('sets the private data', async () => {
        await mockedVariableController.setPrivateData('1', privateData);
        expect(mockEditorApi.setVariablePrivateData).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariablePrivateData).toHaveBeenCalledWith('1', JSON.stringify({ hello: 'world' }));
    });

    it('gets the private data', async () => {
        const response = await mockedVariableController.getPrivateData('1');
        expect(mockEditorApi.getVariablePrivateData).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.getVariablePrivateData).toHaveBeenCalledWith('1');
        expect(response?.parsedData).toStrictEqual(privateData);
    });

    it('sets the allowQuery flag for an image variable', async () => {
        await mockedVariableController.setAllowImageQuery('1', true);
        expect(mockEditorApi.setImageVariableAllowQuery).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setImageVariableAllowQuery).toHaveBeenCalledWith('1', true);
    });

    it('sets the allowUpload flag for an image variable', async () => {
        await mockedVariableController.setAllowImageUpload('1', true);
        expect(mockEditorApi.setImageVariableAllowUpload).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setImageVariableAllowUpload).toHaveBeenCalledWith('1', true);
    });

    it('sets the minimum size (both width and height) for an image variable that will be uploaded', async () => {
        await mockedVariableController.setMinImageUploadSize('1', '100', '100');
        expect(mockEditorApi.setImageVariableUploadMinSize).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setImageVariableUploadMinSize).toHaveBeenCalledWith('1', '100', '100');
    });

    it('sets the connector context for an image variable', async () => {
        const context = { searchInUploadFolder: true, category: 'logos' };
        await mockedVariableController.setImageVariableValueWithContext('1', '2', context);
        expect(mockEditorApi.setImageVariableValueWithContext).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setImageVariableValueWithContext).toHaveBeenCalledWith('1', '2', JSON.stringify(context));
    });

    it('sets the dontBreak flag for a variable', async () => {
        await mockedVariableController.setIsDontBreak('1', true);
        expect(mockEditorApi.setVariableIsDontBreak).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setVariableIsDontBreak).toHaveBeenCalledWith('1', true);
    });

    it('highlights the usages of a variable', async () => {
        const response = await mockedVariableController.highlightUsages('1');
        expect(mockEditorApi.highlightVariableUsages).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.highlightVariableUsages).toHaveBeenCalledWith('1');
        expect(response?.parsedData).toStrictEqual(variableUsagesReport);
    });

    it('returns the data for an injected data source variable', async () => {
        await mockedVariableController.dataSource.getInjectedData('injected-data-source-var-1');
        expect(mockEditorApi.getInjectedDataSourceVariableData).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.getInjectedDataSourceVariableData).toHaveBeenCalledWith('injected-data-source-var-1');
    });

    it('returns a single injected data item by id', async () => {
        (mockEditorApi.getVariableById as jest.Mock).mockResolvedValue(
            getEditorResponseData(castToEditorResponse(injectedDataSourceVariable)),
        );
        const response = await mockedVariableController.dataSource.getInjectedItemById(
            'injected-data-source-var-1',
            '2',
        );
        expect(mockEditorApi.getVariableById).toHaveBeenCalledWith('injected-data-source-var-1');
        expect(mockEditorApi.getInjectedDataSourceVariableData).toHaveBeenCalledWith('injected-data-source-var-1');
        expect(response.parsedData).toStrictEqual({
            data: { id: '2' },
            continuationToken: null,
            previousPageToken: null,
        });
    });

    it('throws when the injected item id is not found', async () => {
        (mockEditorApi.getVariableById as jest.Mock).mockResolvedValue(
            getEditorResponseData(castToEditorResponse(injectedDataSourceVariable)),
        );
        await expect(
            mockedVariableController.dataSource.getInjectedItemById('injected-data-source-var-1', 'missing'),
        ).rejects.toThrow('Item not found in injected data for variable injected-data-source-var-1');
    });

    it('throws when the variable is not an injected data source variable', async () => {
        await expect(mockedVariableController.dataSource.getInjectedItemById('1', '1')).rejects.toThrow(
            'Variable is not an injected data source variable',
        );
        expect(mockEditorApi.getInjectedDataSourceVariableData).not.toHaveBeenCalled();
    });

    it('sets the injected data source variable model', async () => {
        const model = { properties: [{ name: 'Model 1', type: 'number' } as const], itemIdPropertyName: 'id' };
        await mockedVariableController.dataSource.setInjectedModel('1', model);
        expect(mockEditorApi.setInjectedDataSourceVariableModel).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setInjectedDataSourceVariableModel).toHaveBeenCalledWith(
            '1',
            JSON.stringify(model.properties),
            model.itemIdPropertyName,
        );
    });

    it('sets the data source variable source type', async () => {
        await mockedVariableController.dataSource.setSourceType('1', DataSourceVariableSourceType.injected);
        expect(mockEditorApi.setDataSourceVariableSourceType).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setDataSourceVariableSourceType).toHaveBeenCalledWith(
            '1',
            DataSourceVariableSourceType.injected,
        );
    });

    it('sets the connector for a data source variable', async () => {
        const registration: ConnectorRegistration = {
            url: 'test://test.test',
            source: ConnectorRegistrationSource.url,
        };
        const response = await mockedVariableController.dataSource.setConnector('1', registration);
        expect(mockEditorApi.setDataSourceVariableConnector).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setDataSourceVariableConnector).toHaveBeenCalledWith('1', JSON.stringify(registration));
        expect(response?.parsedData).toBe('newConnectorId');
    });

    it('removes the connector for a data source variable', async () => {
        await mockedVariableController.dataSource.removeConnector('1');
        expect(mockEditorApi.setDataSourceVariableConnector).toHaveBeenCalledTimes(1);
        expect(mockEditorApi.setDataSourceVariableConnector).toHaveBeenCalledWith('1', null);
    });
});
