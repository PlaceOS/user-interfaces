import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { MockComponent } from 'ng-mocks';
import { ItemListFieldComponent } from '../lib/item-list-field.component';

/** Write the text into the chip input */
const typed = (input: HTMLInputElement, value: string) => {
    input.value = value;
    return input;
};

describe('ItemListFieldComponent', () => {
    let spectator: Spectator<ItemListFieldComponent<unknown>>;
    const createComponent = createComponentFactory({
        component: ItemListFieldComponent,
        declarations: [MockComponent(IconComponent)],
        imports: [FormFieldComponent],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should allow adding items', () => {
        const input: HTMLInputElement = spectator.query('input');
        expect(spectator.component.value()).toHaveLength(0);
        spectator.typeInElement('MyElement', 'input');
        expect(spectator.component.value()).toHaveLength(0);
        input.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }),
        );
        spectator.detectChanges();
        expect(spectator.component.value()).toHaveLength(1);
        expect('.chip').toExist();
        expect('.chip').toContainText('MyElement');
        expect(input.value).toBe('');
    });

    it('should disable the input when the control is disabled', () => {
        spectator.component.setDisabledState(true);
        spectator.detectChanges();
        expect(spectator.query('input')).toBeDisabled();
    });

    it('should not allow adding duplicate items', () => {
        const input: HTMLInputElement = spectator.query('input');
        spectator.component.writeValue(['Element1']);
        spectator.component.add(typed(input, 'Element1, Element2, Element1'));

        expect(spectator.component.value()).toEqual(['Element1', 'Element2']);
    });

    it('should allow removing items', () => {
        spectator.component.writeValue(['Element1', 'Element2']);
        spectator.detectChanges();
        expect('.chip').toHaveLength(2);
        spectator.click('.chip-action');
        expect('.chip').toHaveLength(1);
        expect(
            spectator.component.value().find((_) => _ === 'Element1'),
        ).toBeFalsy();
        expect(
            spectator.component.value().find((_) => _ === 'Element2'),
        ).toBeTruthy();
    });

    it('should not mutate external values when adding items', () => {
        const value = ['Element1'];
        const input: HTMLInputElement = spectator.query('input');
        spectator.component.writeValue(value);
        spectator.component.add(typed(input, 'Element2'));

        expect(value).toEqual(['Element1']);
        expect(spectator.component.value()).toEqual(['Element1', 'Element2']);
    });

    it('should not mutate external values when removing items', () => {
        const value = ['Element1', 'Element2'];
        spectator.component.writeValue(value);
        spectator.component.remove('Element1');

        expect(value).toEqual(['Element1', 'Element2']);
        expect(spectator.component.value()).toEqual(['Element2']);
    });

    it('should suggest matching options that have not been added', () => {
        spectator.setInput('options', ['Lobby', 'News', 'Lift Lobby']);
        expect(spectator.component.matching_options()).toEqual([
            'Lobby',
            'News',
            'Lift Lobby',
        ]);
        spectator.component.search.set('lob');
        expect(spectator.component.matching_options()).toEqual([
            'Lobby',
            'Lift Lobby',
        ]);
        spectator.component.writeValue(['Lobby']);
        expect(spectator.component.matching_options()).toEqual(['Lift Lobby']);
    });

    it('should add items picked from the suggestions', () => {
        spectator.setInput('options', ['Lobby', 'News']);
        spectator.typeInElement('lob', 'input');
        spectator.component.addSuggestion('Lobby');
        spectator.detectChanges();

        expect(spectator.component.value()).toEqual(['Lobby']);
        expect(spectator.component.search()).toBe('');
        expect(spectator.query<HTMLInputElement>('input').value).toBe('');
    });

    it('should add the typed text on blur only when no suggestion shows', () => {
        spectator.setInput('options', ['Lobby', 'News']);
        spectator.typeInElement('lob', 'input');
        expect(spectator.component.matching_options()).toEqual(['Lobby']);
        spectator.blur('input');
        expect(spectator.component.value()).toEqual([]);

        spectator.typeInElement('Cafeteria', 'input');
        spectator.blur('input');
        expect(spectator.component.value()).toEqual(['Cafeteria']);
    });

    it('should still allow adding items that are not suggested', () => {
        const input: HTMLInputElement = spectator.query('input');
        spectator.setInput('options', ['Lobby', 'News']);
        spectator.component.add(typed(input, 'Cafeteria'));

        expect(spectator.component.value()).toEqual(['Cafeteria']);
    });
});
