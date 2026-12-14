import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { SettingsService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { EventsStateService } from '../../app/day-view/events-state.service';
import { RoomBookingSearchComponent } from '../../app/day-view/room-booking-search.component';

describe('RoomBookingSearchComponent', () => {
    let spectator: SpectatorRouting<RoomBookingSearchComponent>;
    const filtered = signal<unknown[]>([]);

    const createComponent = createRoutingFactory({
        component: RoomBookingSearchComponent,
        shallow: true,
        providers: [
            {
                provide: EventsStateService,
                useValue: {
                    filtered,
                    loading: signal(false),
                    load_error: signal(false),
                },
            },
            MockProvider(SettingsService, {
                time_format: 'shortTime',
            }),
        ],
    });

    beforeEach(() => {
        filtered.set([]);
        spectator = createComponent();
    });

    it('should exclude system events from the results', () => {
        filtered.set([
            {
                title: 'Standup',
                host: 'a@b.com',
                resources: [],
                is_system_event: false,
            },
            {
                title: 'Cleaning',
                host: 'a@b.com',
                resources: [],
                is_system_event: true,
            },
        ]);
        expect(spectator.component.filtered().map((e) => e.title)).toEqual([
            'Standup',
        ]);
    });

    it('should filter results by the search term', () => {
        filtered.set([
            {
                title: 'Board Meeting',
                host: 'alice@b.com',
                resources: [],
                is_system_event: false,
            },
            {
                title: null,
                host: 'bob@b.com',
                resources: [],
                is_system_event: false,
            },
        ]);
        spectator.component.search.set('board');
        expect(spectator.component.filtered().map((e) => e.title)).toEqual([
            'Board Meeting',
        ]);
        spectator.component.search.set('bob');
        expect(spectator.component.filtered().map((e) => e.host)).toEqual([
            'bob@b.com',
        ]);
    });

    it('should reveal the search field when triggered', () => {
        expect(spectator.component.show()).toBe(false);
        spectator.component.showSearch();
        expect(spectator.component.show()).toBe(true);
    });

    it('keeps results open on Tab and returns focus on Escape', () => {
        filtered.set([
            {
                title: 'Planning',
                host: 'host@example.org',
                resources: [],
                date: Date.now(),
            },
        ]);
        const input = spectator.query<HTMLInputElement>('input');
        input.focus();
        spectator.detectChanges();
        const result = spectator.query<HTMLButtonElement>('button');
        result.focus();
        expect(spectator.component.show()).toBe(true);
        filtered.set([Object.assign({}, filtered()[0])]);
        spectator.detectChanges();
        expect(document.activeElement).toBe(result);
        result.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
        );
        expect(spectator.component.show()).toBe(false);
        expect(document.activeElement).toBe(input);
    });

    it('should resolve type colours with a fallback', () => {
        expect(spectator.component.typeColor({ type: 'internal' })).toBe(
            '#D81B60',
        );
        expect(spectator.component.typeColor({ type: 'nope' })).toBe('#EEE');
    });
});
