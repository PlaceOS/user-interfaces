import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { mockComponent } from '@placeos/common/tests';
import { MockComponent, MockProvider } from 'ng-mocks';

import { CateringItem } from '@placeos/common';
import {
    CateringItemModalComponent,
    CateringItemModalData,
} from '../lib/catering-item-modal.component';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { SettingsService } from 'libs/common/src/lib/settings.service';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { CounterComponent } from 'libs/form-fields/src/lib/counter.component';
import { ImageListFieldComponent } from 'libs/form-fields/src/lib/image-list-field.component';

describe('CateringItemModalComponent', () => {
    let spectator: Spectator<CateringItemModalComponent>;
    const createComponent = createComponentFactory({
        component: CateringItemModalComponent,
        declarations: [
            MockComponent(IconComponent),
            MockComponent(CounterComponent),
            mockComponent(ImageListFieldComponent),
            MockComponent(SettingsToggleComponent),
        ],
        providers: [
            { provide: DIALOG_DATA, useFactory: () => data },
            MockProvider(SettingsService, { get: vi.fn() }),
        ],
        imports: [
            AutocompleteComponent,
            AutocompleteTriggerDirective,
            OptionComponent,
            FormFieldComponent,
            ReactiveFormsModule,
            SpinnerComponent,
            FormsModule,
        ],
    });

    let data: CateringItemModalData;

    beforeEach(() => (data = { item: new CateringItem() }));

    it('should submit the name typed in the form', async () => {
        data = { item: new CateringItem({ category: 'Drinks' }) };
        spectator = createComponent();
        const emitted = new Promise<any>((resolve) => {
            spectator.component.event.subscribe((e) => resolve(e));
        });
        const name_input = spectator.queryAll<HTMLInputElement>(
            'app-form-field input',
        )[0];
        spectator.typeInElement('Test', name_input);
        spectator.detectChanges();
        spectator.click('footer button');
        const e = await emitted;
        expect(e.reason).toBe('done');
        expect(e.metadata.item.name).toBe('Test');
    });

    it('should not save an item without a category', () => {
        spectator = createComponent();
        const name_input = spectator.queryAll<HTMLInputElement>(
            'app-form-field input',
        )[0];
        spectator.typeInElement('Test', name_input);
        spectator.detectChanges();

        expect(
            spectator.query<HTMLButtonElement>('footer button').disabled,
        ).toBe(true);
    });

    it('should keep the ID and other fields of an edited item', () => {
        data = {
            item: new CateringItem({
                id: 'item-1',
                name: 'Coffee',
                unit_price: 400,
                hide_for_zones: ['zone-1'],
            }),
        };
        spectator = createComponent();
        const emit = vi.fn();
        spectator.component.event.subscribe(emit);
        spectator.component.model.update((m) => ({ ...m, name: 'Latte' }));

        spectator.component.saveChanges();

        const item: CateringItem = emit.mock.calls[0][0].metadata.item;
        expect([item.id, item.name, item.unit_price]).toEqual([
            'item-1',
            'Latte',
            400,
        ]);
        expect(item.hide_for_zones).toEqual(['zone-1']);
        expect(spectator.component.loading()).toBe(true);
    });

    it('should add trimmed tags, skip blank tags and remove tags', () => {
        spectator = createComponent();

        spectator.component.addTag(' Vegan ');
        spectator.component.addTag('  ');
        expect(spectator.component.tag_list()).toEqual(['Vegan']);

        spectator.component.removeTag('Vegan');
        expect(spectator.component.tag_list()).toEqual([]);
    });
});
