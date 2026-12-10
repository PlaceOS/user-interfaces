import { signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { BookingFormService, ParkingService } from '@placeos/bookings';
import { MockComponents, MockProvider } from 'ng-mocks';
import { of } from 'rxjs';

import { ParkingRequestFlowComponent } from '../../app/book/parking-request-flow.component';
import { ParkingRequestFormComponent } from '../../app/book/parking-request-flow/parking-request-form.component';
import { ParkingRequestSuccessComponent } from '../../app/book/parking-request-flow/parking-request-success.component';

const VIEWS = [ParkingRequestFormComponent, ParkingRequestSuccessComponent];

describe('ParkingRequestFlowComponent', () => {
    let spectator: Spectator<ParkingRequestFlowComponent>;
    let model: WritableSignal<any>;
    let view: WritableSignal<string>;
    let is_home_location: WritableSignal<boolean>;
    let load_bookings: any;
    let load_form: any;
    let new_form: any;
    let set_view: any;
    let set_options: any;
    let param_map: any;
    let query_param_map: any;

    const createComponent = createComponentFactory({
        component: ParkingRequestFlowComponent,
        detectChanges: false,
        overrideComponents: [
            [
                ParkingRequestFlowComponent,
                {
                    remove: { imports: VIEWS },
                    add: { imports: MockComponents(...VIEWS) },
                },
            ],
        ],
        providers: [
            MockProvider(BookingFormService, {} as any),
            MockProvider(ParkingService, {} as any),
            MockProvider(ActivatedRoute, {} as any),
        ],
    });

    function build() {
        spectator = createComponent({
            providers: [
                MockProvider(BookingFormService, {
                    model,
                    view,
                    loadForm: load_form,
                    newForm: new_form,
                    setView: set_view,
                    setOptions: set_options,
                } as any),
                MockProvider(ParkingService, {
                    is_home_location,
                    loadBookings: load_bookings,
                } as any),
                MockProvider(ActivatedRoute, {
                    paramMap: of(param_map),
                    queryParamMap: of(query_param_map),
                } as any),
            ],
        });
    }

    beforeEach(() => {
        vi.clearAllMocks();
        model = signal<any>({ id: '', booking_type: '' });
        view = signal('form');
        is_home_location = signal(false);
        load_bookings = vi.fn();
        load_form = vi.fn();
        new_form = vi.fn();
        set_view = vi.fn();
        set_options = vi.fn();
        param_map = { has: () => false, get: () => null };
        query_param_map = { has: () => false, get: () => null };
    });

    it('should load parking bookings and initialise a parking form on init', () => {
        build();
        spectator.component.ngOnInit();

        expect(load_bookings).toHaveBeenCalled();
        expect(load_form).toHaveBeenCalledWith('parking');
        expect(set_options).toHaveBeenCalledWith({ type: 'parking' });
        expect(model().booking_type).toBe('parking');
    });

    it('should start a new parking form when there is no active booking', () => {
        build();
        spectator.component.ngOnInit();

        expect(new_form).toHaveBeenCalledWith('parking');
    });

    it('should not start a new form when an existing booking is loaded', () => {
        model.set({ id: 'existing-1', booking_type: '' });
        build();
        spectator.component.ngOnInit();

        expect(new_form).not.toHaveBeenCalled();
    });

    it('should move to the view named by the route step parameter', () => {
        param_map = {
            has: (key: string) => key === 'step',
            get: (key: string) => (key === 'step' ? 'confirm' : null),
        };
        build();
        spectator.component.ngOnInit();

        expect(set_view).toHaveBeenCalledWith('confirm');
    });

    it('should move to the success view when the success query param is present', () => {
        query_param_map = {
            has: (key: string) => key === 'success',
            get: () => 'true',
        };
        build();
        spectator.component.ngOnInit();

        expect(set_view).toHaveBeenCalledWith('success');
    });
});
