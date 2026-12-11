import { signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { BookingAsset, BookingFormService } from '@placeos/bookings';
import {
    BuildingLevel,
    clearToasts,
    OrganisationService,
    Space,
    toasts,
} from '@placeos/common';
import { SpacePipe } from '@placeos/events';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import { MockComponent, MockProvider } from 'ng-mocks';
import { NewDeskFlowSuccessComponent } from '../../app/book/desk-flow-new/desk-flow-success.component';
import { NewDeskFlowComponent } from '../../app/book/desk-flow.component';
import { NewDeskFlowFormComponent } from '../../app/book/desk-flow/desk-flow-form.component';

describe('NewDeskFlowComponent', () => {
    let place: TestPlaceClient;
    beforeEach(() => {
        place = startTestPlaceClient();
    });
    let spectator: SpectatorRouting<NewDeskFlowComponent>;
    const createComponent = createRoutingFactory({
        component: NewDeskFlowComponent,
        providers: [
            MockProvider(BookingFormService, {
                loadForm: vi.fn(),
                newForm: vi.fn(),
                setView: vi.fn(),
                setOptions: vi.fn(),
                form: new FormGroup({}),
                model: signal({}),
                view: signal(''),
                last_success: null,
            } as any),
            MockProvider(OrganisationService, {
                initialised: signal(true),
            }),
        ],
        declarations: [
            MockComponent(NewDeskFlowFormComponent),
            MockComponent(NewDeskFlowSuccessComponent),
        ],
    });

    beforeEach(() => {
        spectator = createComponent();
        const book_service = spectator.inject(BookingFormService);
        book_service.setView.mockImplementation((e) => {
            book_service.view.set(e);
            spectator.detectChanges();
        });
        book_service.setView('form');
    });

    it('should show form view by default', () => {
        expect('desk-flow-form').toExist();
        spectator.inject(BookingFormService).setView('success');
        expect('desk-flow-form').not.toExist();
    });

    it('should show success view when set', () => {
        expect('desk-flow-success').not.toExist();
        spectator.inject(BookingFormService).setView('success');
        expect('desk-flow-success').toExist();
    });
});

describe('NewDeskFlowComponent desk link', () => {
    const level = new BuildingLevel({ id: 'lvl-1' });
    const model = signal<Record<string, unknown>>({});
    const list_resources = vi.fn(async () => [
        { id: 'desk-1', name: 'Desk 1', zone: { id: 'lvl-2' } },
        { id: 'desk-2' },
    ]);
    let spectator: SpectatorRouting<NewDeskFlowComponent>;
    const createComponent = createRoutingFactory({
        component: NewDeskFlowComponent,
        detectChanges: false,
        providers: [
            MockProvider(BookingFormService, {
                loadForm: vi.fn(),
                newForm: vi.fn(),
                setView: vi.fn(),
                setOptions: vi.fn(),
                loading: signal(false),
                listResources: list_resources,
                form: new FormGroup({}),
                model,
                view: signal(''),
                last_success: null,
            } as any),
            MockProvider(OrganisationService, {
                initialised: signal(true),
                waitUntilInitialised: () => Promise.resolve(),
                levelsForBuilding: () => [level],
            }),
        ],
        declarations: [
            MockComponent(NewDeskFlowFormComponent),
            MockComponent(NewDeskFlowSuccessComponent),
        ],
    });

    beforeEach(() => {
        // `ngOnInit` waits 300 ms. `vi.waitFor` moves fake timers on each check
        vi.useFakeTimers();
        model.set({});
        list_resources.mockClear();
        clearToasts();
    });

    // Also stops the timer that hides each toast
    afterEach(() => {
        clearToasts();
        vi.useRealTimers();
    });

    /** Open the flow with the query param. The route change runs `ngOnInit` */
    function open(asset_id: string) {
        spectator = createComponent();
        spectator.setRouteQueryParam('asset_id', asset_id);
    }

    it.each([
        // A desk with no name or zone uses its ID and the first level
        { id: 'desk-2', name: 'desk-2', zone: level },
        { id: 'desk-1', name: 'Desk 1', zone: { id: 'lvl-2' } },
    ])(
        'should select the desk $id of the asset_id query param',
        async (desk) => {
            open(desk.id);
            await vi.waitFor(() =>
                expect((model() as any).asset_id).toBe(desk.id),
            );

            const { resources } = model() as any;
            expect(resources).toHaveLength(1);
            expect(resources[0]).toEqual(expect.objectContaining(desk));
            expect(list_resources).toHaveBeenCalledTimes(1);
        },
    );

    it('should tell the user when no desk has the asset_id', async () => {
        const selection = {
            title: 'Focus time',
            asset_id: 'desk-1',
            resources: [{ id: 'desk-1' }],
        };
        model.set(selection);
        open('desk-9');
        await vi.waitFor(() => expect(toasts()).toHaveLength(1));

        expect(toasts()[0]).toEqual(
            expect.objectContaining({
                type: 'info',
                message: 'Unable to find desk with given asset ID.',
            }),
        );
        // The lookup leaves the desk that the form had
        expect(model()).toEqual({
            title: 'Focus time',
            asset_id: 'desk-1',
            resources: [{ id: 'desk-1' }],
            booking_type: 'desk',
        });
    });
});

describe('NewDeskFlowComponent nearby desk', () => {
    let place: TestPlaceClient;
    beforeEach(() => {
        place = startTestPlaceClient();
    });
    // Desk metadata without `map_id`, as desks commonly use their ID on the map.
    const desks: BookingAsset[] = ['desk-1', 'desk-2'].map((id, index) => ({
        id,
        name: `Desk ${index + 1}`,
        bookable: true,
        features: [],
    }));
    let spectator: SpectatorRouting<NewDeskFlowComponent>;
    const createComponent = createRoutingFactory({
        component: NewDeskFlowComponent,
        detectChanges: false,
        queryParams: { nearby_space: 'space-1', date: '1790997000000' },
        providers: [
            MockProvider(BookingFormService, {
                loadForm: vi.fn(),
                newForm: vi.fn(),
                setView: vi.fn(),
                setOptions: vi.fn(),
                listAvailableResources: vi.fn(async () => desks),
                form: new FormGroup({}),
                model: signal({}),
                view: signal(''),
                last_success: null,
            } as any),
            MockProvider(OrganisationService, {
                initialised: signal(true),
                waitUntilInitialised: () => Promise.resolve(),
                levelWithID: () =>
                    new BuildingLevel({ id: 'lvl-1', map_id: 'level-1.svg' }),
            }),
        ],
        declarations: [
            MockComponent(NewDeskFlowFormComponent),
            MockComponent(NewDeskFlowSuccessComponent),
        ],
    });

    beforeEach(() => {
        vi.spyOn(SpacePipe.prototype, 'transform').mockResolvedValue(
            new Space({ id: 'space-1', map_id: 'area-1', zones: ['lvl-1'] }),
        );
        place.setAuthority({});
        place.setToken('');
        // jsdom has no SVG geometry, so the nearest desk is the first one.
        vi.stubGlobal(
            'fetch',
            vi.fn(async () => new Response('<svg></svg>')),
        );
        spectator = createComponent();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('should select the nearby desk when desks have no map ID', async () => {
        await spectator.component.ngOnInit();
        const model = spectator.inject(BookingFormService).model();

        expect(fetch).toHaveBeenCalledWith('level-1.svg', expect.anything());
        expect(model.asset_id).toBe('desk-1');
        expect(model.resources).toEqual([desks[0]]);
    });
});
