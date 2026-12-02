import { DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import {
    Booking,
    setCurrentUser,
    settingSignal,
    StaffUser,
} from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import { IconComponent, SpinnerComponent } from '@placeos/components';
import { ExploreSearchService, SearchResult } from '@placeos/explore';
import { PaymentsService } from '@placeos/payments';
import { MockProvider } from 'ng-mocks';

import { SearchPaletteComponent } from '../../app/components/search-palette.component';
import { ScheduleStateService } from '../../app/schedule/schedule-state.service';

describe('SearchPaletteComponent', () => {
    let spectator: SpectatorRouting<SearchPaletteComponent>;
    const results = signal<SearchResult[]>([]);
    const bookings = signal<Booking[]>([]);
    const createComponent = createRoutingFactory({
        component: SearchPaletteComponent,
        // A real router gives each result link its URL
        stubsEnabled: false,
        providers: [
            MockProvider(DialogRef, { close: vi.fn() }),
            MockProvider(ExploreSearchService, {
                global_search_results: results,
                loading: signal(false),
                setFilter: vi.fn(),
                setInProgressBookings: vi.fn(),
            }),
            MockProvider(ScheduleStateService, { bookings }),
            MockProvider(PaymentsService, { is_enabled: signal(false) }),
        ],
        declarations: [
            mockComponent(IconComponent),
            mockComponent(SpinnerComponent),
        ],
    });

    const features = settingSignal<string[]>('features', []);

    beforeEach(() => {
        features.set(['desks', 'explore']);
        results.set([
            {
                id: 'room-1',
                type: 'space',
                name: 'Desk Room',
                description: 'Level 1',
            },
        ]);
        bookings.set([]);
        setCurrentUser(new StaffUser({ id: 'me', groups: ['staff'] }));
    });

    it('keeps the text typed before the first change detection', async () => {
        // A dialog renders its input before its first update pass
        spectator = createComponent({ detectChanges: false });
        const input = spectator.query('input') as HTMLInputElement;
        input.value = 'desk';
        input.dispatchEvent(new Event('input'));
        spectator.detectChanges();
        await spectator.fixture.whenStable();

        expect(input.value).toBe('desk');
        expect(spectator.component.filter()).toBe('desk');
        expect(
            spectator.inject(ExploreSearchService).setFilter,
        ).toHaveBeenCalledWith('desk');
    });

    describe('after the first render', () => {
        beforeEach(() => {
            spectator = createComponent();
        });

        it('lists all pages and no results before the user types', () => {
            expect(spectator.queryAll('[role="option"]').length).toBe(3);
            expect(spectator.component.items().map((i) => i.key)).toEqual([
                'page-home',
                'page-desks',
                'page-explore',
            ]);
        });

        it('lists the matching pages, then the search results', () => {
            spectator.component.setFilter('desk');
            spectator.detectChanges();
            expect(spectator.component.items().map((i) => i.key)).toEqual([
                'page-desks',
                'space-room-1',
            ]);
        });

        it('opens the selected row with the arrow keys and Enter', () => {
            const router = spectator.router;
            const navigate = vi
                .spyOn(router, 'navigate')
                .mockResolvedValue(true);
            spectator.component.setFilter('desk');
            spectator.detectChanges();
            const input = spectator.query('input');
            const press = (key: string) =>
                input.dispatchEvent(new KeyboardEvent('keydown', { key }));
            press('ArrowDown');
            press('Enter');
            expect(navigate).toHaveBeenCalledWith(['/explore'], {
                queryParams: { space: 'room-1' },
            });
            expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
        });

        it('links each result to its location on the map', () => {
            results.set([
                {
                    id: 'space-1',
                    type: 'space',
                    name: 'Room 1',
                    description: '',
                },
                { id: 'user-1', type: 'user', name: 'Alex S', description: '' },
                {
                    id: 'role-1',
                    type: 'contact',
                    name: 'First aid',
                    description: '',
                    is_role: true,
                },
                {
                    id: 'feat-1',
                    type: 'feature',
                    name: 'Printer',
                    description: '',
                    zone: 'lvl-1',
                },
            ]);
            spectator.component.setFilter('zzz');
            spectator.detectChanges();
            const links = spectator
                .queryAll('a[role="option"]')
                .map((link) => link.getAttribute('href'));
            expect(links).toEqual([
                '/explore?space=space-1',
                '/explore?user=user-1',
                '/explore?user=role-1',
                '/explore?locate=feat-1&name=Printer&zone=lvl-1',
            ]);
        });

        it('shows an empty state when nothing matches', () => {
            results.set([]);
            spectator.component.setFilter('zzz');
            spectator.detectChanges();
            expect('[empty]').toExist();
            expect('a').not.toExist();
        });

        it('passes the bookings in progress to the search', () => {
            const started = new Booking({ id: 'started' });
            vi.spyOn(started, 'state', 'get').mockReturnValue('in_progress');
            bookings.set([started, new Booking({ id: 'future' })]);
            spectator.detectChanges();
            expect(
                spectator.inject(ExploreSearchService).setInProgressBookings,
            ).toHaveBeenLastCalledWith([started]);
        });
    });
});
