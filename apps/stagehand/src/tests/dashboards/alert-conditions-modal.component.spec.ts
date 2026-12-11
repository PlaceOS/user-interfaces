import { ComponentFixtureAutoDetect } from '@angular/core/testing';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { TriggerConditionOperator } from '@placeos/ts-client/compat';
import { MockProvider } from 'ng-mocks';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    AlertConditionModalComponent,
    generateTriggerConditionForm,
    validateCompareValue,
} from '../../app/dashboards/alert-conditions-modal.component';

describe('generateTriggerConditionForm', () => {
    it('should default to a compare condition with an empty status variable', () => {
        const value = generateTriggerConditionForm();
        expect(value.operator).toBe(TriggerConditionOperator.EQ);
        expect(value.left).toEqual({ mod: '', status: '', keys: [] });
        expect(value.right).toBe('');
    });

    it('should preserve an existing comparison condition', () => {
        const value = generateTriggerConditionForm({
            left: { mod: 'Display_1', status: 'power', keys: [] },
            operator: TriggerConditionOperator.NEQ,
            right: true,
        });
        expect(value.left).toEqual({
            mod: 'Display_1',
            status: 'power',
            keys: [],
        });
        expect(value.operator).toBe(TriggerConditionOperator.NEQ);
        expect(value.right).toBe(true);
    });
});

describe('validateCompareValue', () => {
    it('should flag a status variable missing its module', () => {
        expect(validateCompareValue({ mod: '', status: 'power' })).toEqual({
            kind: 'module',
        });
    });

    it('should flag a status variable missing its status key', () => {
        expect(validateCompareValue({ mod: 'Display_1', status: '' })).toEqual({
            kind: 'status',
        });
    });

    it('should accept a fully specified status variable', () => {
        expect(
            validateCompareValue({ mod: 'Display_1', status: 'power' }),
        ).toBeUndefined();
    });

    it('should reject a value that is not valid JSON', () => {
        expect(validateCompareValue('not json')).toEqual({ kind: 'json' });
    });

    it('should accept a valid JSON string value', () => {
        expect(validateCompareValue('"connected"')).toBeUndefined();
        expect(validateCompareValue('false')).toBeUndefined();
    });
});

describe('AlertConditionModalComponent', () => {
    let spectator: Spectator<AlertConditionModalComponent>;
    const dialog_close = vi.fn();

    const create_component = createComponentFactory({
        component: AlertConditionModalComponent,
        shallow: true,
        detectChanges: false,
        // Disable the zoneless auto-tick: these tests assert on component
        // signals/methods, not the DOM. Auto change-detection would render the
        // experimental signal-forms + app-select template and emit benign async
        // rxjs/material errors that vitest reports as unhandled.
        providers: [
            MockProvider(DialogRef, { close: dialog_close }),
            { provide: ComponentFixtureAutoDetect, useValue: false },
        ],
    });

    const base_alert = () => ({
        id: 'alert-1',
        name: 'My Alert',
        conditions: { comparisons: [] as unknown[] },
    });

    const build = (data: unknown) =>
        create_component({
            providers: [{ provide: DIALOG_DATA, useValue: data }],
        });

    beforeEach(() => dialog_close.mockClear());

    it('should not close the dialog when a compare condition is invalid', async () => {
        spectator = build({ system: {}, alert: base_alert() });
        // default model has an empty status variable on the left -> invalid
        await spectator.component.save();
        expect(dialog_close).not.toHaveBeenCalled();
        expect(spectator.component.loading()).toBe(false);
    });

    it('should append a new comparison and close the dialog on save', async () => {
        const alert = base_alert();
        spectator = build({ system: {}, alert });
        expect(spectator.component.is_new).toBe(true);
        spectator.component.model.set({
            ...spectator.component.model(),
            left: '"connected"',
            operator: TriggerConditionOperator.EQ,
            right: 'false',
        });

        await spectator.component.save();

        expect(dialog_close).toHaveBeenCalledTimes(1);
        const conditions = dialog_close.mock.calls[0][0];
        expect(conditions.comparisons).toHaveLength(1);
        expect(conditions.comparisons[0]).toEqual({
            left: 'connected',
            operator: TriggerConditionOperator.EQ,
            right: false,
        });
    });

    it('should replace the edited comparison in place, keeping the others', async () => {
        const first = {
            left: 'power',
            operator: TriggerConditionOperator.EQ,
            right: true,
        };
        const existing = {
            left: 'connected',
            operator: TriggerConditionOperator.EQ,
            right: false,
        };
        const last = {
            left: 'volume',
            operator: TriggerConditionOperator.GT,
            right: 50,
        };
        const alert = base_alert();
        alert.conditions.comparisons = [first, existing, last];
        const before = structuredClone(alert);
        // the dialog edits a copy of the condition
        spectator = build({ system: {}, alert, condition: { ...existing } });
        expect(spectator.component.is_new).toBe(false);
        spectator.component.model.set({
            ...spectator.component.model(),
            left: '"connected"',
            operator: TriggerConditionOperator.NEQ,
            right: 'true',
        });

        await spectator.component.save();

        const conditions = dialog_close.mock.calls[0][0];
        expect(conditions.comparisons).toEqual([
            before.conditions.comparisons[0],
            {
                left: 'connected',
                operator: TriggerConditionOperator.NEQ,
                right: true,
            },
            before.conditions.comparisons[2],
        ]);
        // the alert the dialog opened with is unchanged
        expect(alert).toEqual(before);
    });

    it('should ignore save while an action is already loading', async () => {
        spectator = build({ system: {}, alert: base_alert() });
        spectator.component.loading.set(true);
        await spectator.component.save();
        expect(dialog_close).not.toHaveBeenCalled();
    });
});
