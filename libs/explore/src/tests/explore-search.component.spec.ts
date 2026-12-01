import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { MockComponent, MockProvider } from 'ng-mocks';

import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { ExploreSearchComponent } from '../lib/explore-search.component';
import {
    ExploreSearchService,
    SearchResult,
} from '../lib/explore-search.service';

describe('ExploreSearchComponent', () => {
    let spectator: Spectator<ExploreSearchComponent>;
    const createComponent = createComponentFactory({
        component: ExploreSearchComponent,
        providers: [
            MockProvider(ExploreSearchService, {
                search_results: signal(null),
                loading: signal(false),
                setFilter: vi.fn(),
            }),
            MockProvider(Router, { navigate: vi.fn() }),
            MockProvider(ActivatedRoute, {}),
        ],
        declarations: [MockComponent(IconComponent)],
        imports: [
            MockComponent(SpinnerComponent),
            AutocompleteComponent,
            AutocompleteTriggerDirective,
            OptionComponent,
            FormsModule,
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should allow searching for spaces and users', () => {
        const service = spectator.inject(ExploreSearchService);
        spectator.click('icon');
        expect(spectator.component.show()).toBeTruthy();
        expect('app-option').not.toExist();
        spectator.typeInElement('test', 'input');
        expect(service.setFilter).toHaveBeenCalledWith('test');
        (service.search_results as any).set([
            { id: '1', name: 'First' },
            { id: '2', name: 'Second' },
        ]);
        spectator.detectChanges();
        expect('app-option').toExist();
    });

    it('should allow selecting options', () => {
        spectator.component.show.set(true);
        spectator.typeInElement('test', 'input');
        spectator.detectChanges();
        const service = spectator.inject(ExploreSearchService);
        (service.search_results as any).set([
            { id: '1', name: 'First' },
            { id: '2', name: 'Second' },
        ]);
        spectator.detectChanges();
        expect('app-option').toExist();
        const spy = vi.spyOn(spectator.component, 'select');
        spectator.click('app-option');
        spectator.detectChanges();
        expect(spy).toHaveBeenCalledWith({ id: '1', name: 'First' });
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([], {
            relativeTo: spectator.inject(ActivatedRoute),
            queryParams: { user: '1' },
        });
        spectator.click('icon');
        expect(spectator.component.show()).toBeFalsy();
    });

    it('should select an option picked with the keyboard', () => {
        spectator.component.show.set(true);
        spectator.typeInElement('test', 'input');
        const service = spectator.inject(ExploreSearchService);
        (service.search_results as any).set([{ id: '1', name: 'First' }]);
        spectator.detectChanges();
        const spy = vi.spyOn(spectator.component, 'select');
        const input = spectator.query('input')!;
        // The CDK key manager reads `keyCode`
        input.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'ArrowDown', keyCode: 40 }),
        );
        input.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13 }),
        );
        expect(spy).toHaveBeenCalledWith({ id: '1', name: 'First' });
    });

    it.each([
        [{ id: 'room-1', type: 'space', name: 'Room 1' }, { space: 'room-1' }],
        [
            { id: 'desk-1', type: 'feature', name: 'Desk 1', zone: 'lvl-1' },
            { locate: 'desk-1', name: 'Desk 1', zone: 'lvl-1' },
        ],
    ])('should route a selected %o with the query %o', (item, queryParams) => {
        spectator.component.select({
            description: '',
            ...item,
        } as SearchResult);
        expect(spectator.inject(Router).navigate).toHaveBeenLastCalledWith([], {
            relativeTo: spectator.inject(ActivatedRoute),
            queryParams,
        });
        expect(spectator.component.search_str()).toBe(item.name);
    });
});
