import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';

import { DialogRef } from '@angular/cdk/dialog';
import { clearToasts, toasts } from '@placeos/common';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { CateringStateService } from '../lib/catering-state.service';
import { ChargeCodeListModalComponent } from '../lib/charge-code-list-modal.component';

describe('ChargeCodeListModalComponent', () => {
    let spectator: Spectator<ChargeCodeListModalComponent>;
    const charge_codes = signal<string[]>([]);
    const saveSettings = vi.fn().mockResolvedValue({});
    const dialog_close = vi.fn();

    const createComponent = createComponentFactory({
        component: ChargeCodeListModalComponent,
        declarations: [MockComponent(IconComponent)],
        providers: [
            MockProvider(CateringStateService, {
                charge_codes,
                saveSettings,
            }),
            MockProvider(DialogRef, { close: dialog_close }),
        ],
        imports: [
            FormsModule,
            FormFieldComponent,
            SpinnerComponent,
            TooltipDirective,
        ],
    });

    beforeEach(() => {
        charge_codes.set(['CODE-1', 'CODE-2']);
        saveSettings.mockClear();
        dialog_close.mockClear();
        clearToasts();
        spectator = createComponent();
    });

    it('should edit a copy of the saved codes', () => {
        spectator.component.newCode();
        expect(spectator.component.charge_codes()).toEqual([
            'CODE-1',
            'CODE-2',
            '',
        ]);
        spectator.component.updateCode(2, 'CODE-3');
        spectator.component.removeCode(0);
        expect(spectator.component.charge_codes()).toEqual([
            'CODE-2',
            'CODE-3',
        ]);
        expect(charge_codes()).toEqual(['CODE-1', 'CODE-2']);
    });

    it('should save only codes that are not blank, then close', async () => {
        spectator.component.charge_codes.set(['CODE-1', '', '  ', 'CODE-2']);
        await spectator.component.saveChargeCodes();
        expect(saveSettings).toHaveBeenCalledWith({
            charge_codes: ['CODE-1', 'CODE-2'],
        });
        expect(dialog_close).toHaveBeenCalled();
    });

    it('should reject non-csv files', () => {
        const file = new File(['data'], 'codes.txt', { type: 'text/plain' });
        spectator.component.addCodesFromFile({
            target: { files: [file], value: 'codes.txt' },
        });
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'error' }),
        );
        expect(spectator.component.charge_codes()).toEqual([
            'CODE-1',
            'CODE-2',
        ]);
    });

    it('should import unique codes from a CSV file', async () => {
        const csv = 'code,description\nCODE-3,Third\nCODE-1,Duplicate';
        const file = new File([csv], 'codes.csv', { type: 'text/csv' });
        const target = { files: [file], value: 'codes.csv' };
        spectator.component.addCodesFromFile({ target });
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(spectator.component.charge_codes()).toEqual([
            'CODE-1',
            'CODE-2',
            'CODE-3',
        ]);
        expect(target.value).toBe('');
    });
});
