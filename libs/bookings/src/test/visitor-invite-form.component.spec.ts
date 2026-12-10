import { inject, Injector, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import {
    Booking,
    OrganisationService,
    setCurrentUser,
    settingSignal,
    SettingsService,
    StaffUser,
    User,
} from '@placeos/common';
import { createSettingsServiceMock } from '@placeos/common/tests';
import {
    MockComponent,
    MockDirective,
    MockProvider,
    MockService,
} from 'ng-mocks';
import type { Mock } from 'vitest';

import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { generateBookingForm } from '../lib/booking-form.model';
import { BookingFormService } from '../lib/booking-form.service';
import { VisitorInviteFormComponent } from '../lib/visitor-invite-form.component';

describe('VisitorInviteFormComponent', () => {
    let spectator: SpectatorRouting<VisitorInviteFormComponent>;
    const createComponent = createRoutingFactory({
        component: VisitorInviteFormComponent,
        shallow: true,
        providers: [
            {
                provide: BookingFormService,
                useFactory: () => {
                    // `generateBookingForm` calls `form()` which uses
                    // `inject()`, so it must run in an injection context.
                    const { model, form } = generateBookingForm(
                        new Booking(),
                        inject(Injector),
                    );
                    return MockService(BookingFormService, {
                        model,
                        form,
                        clearOldState: vi.fn(),
                        loadForm: vi.fn(),
                        setOptions: vi.fn(),
                        newForm: vi.fn(),
                        postForm: vi.fn(async () => new Booking()),
                        postFormForVisitorGroup: vi.fn(
                            async () => new Booking(),
                        ),
                    });
                },
            },
            MockProvider(OrganisationService as any, {
                waitUntilInitialised: vi.fn(async () => {}),
                active_buildings: signal([]),
                buildings: [{ id: 'bld-1', name: 'Building One' }],
                building: { id: 'bld-1', name: 'Building One' },
                region: { id: 'reg-1', name: 'Region One' },
            }),
            MockProvider(SettingsService, createSettingsServiceMock()),
        ],
        imports: [
            ReactiveFormsModule,
            FormsModule,
            MockComponent(FormFieldComponent),
            MockComponent(SelectComponent),
            MockComponent(OptionComponent),
            MockComponent(AutocompleteComponent),
            MockDirective(AutocompleteTriggerDirective),
        ],
    });

    beforeEach(() => {
        settingSignal('visitors.duration_step').set(undefined);
        settingSignal('visitors.min_duration').set(undefined);
        settingSignal('visitors.max_duration').set(undefined);
        settingSignal('visitors.custom_duration_options').set(undefined);
        settingSignal('bookings.duration_step').set(15);
        settingSignal('bookings.min_duration').set(30);
        settingSignal('bookings.max_duration').set(180);
        settingSignal('bookings.custom_duration_options').set([]);
        settingSignal('visitors.use_building_timezone').set(undefined);
        spectator = createComponent();
    });

    it('should allow a configured 45 minute visitor duration below the minimum', () => {
        settingSignal('visitors.duration_step').set(30);
        settingSignal('visitors.min_duration').set(60);
        settingSignal('visitors.custom_duration_options').set([45]);

        expect(spectator.component.duration_step()).toBe(30);
        expect(spectator.component.min_duration()).toBe(60);
        expect(spectator.component.custom_duration_options()).toEqual([45]);
        expect(spectator.component.effective_min_duration()).toBe(45);
    });

    it('should let the visitors timezone setting override the bookings setting', () => {
        (spectator.inject(OrganisationService) as any).building = {
            id: 'bld-1',
            timezone: 'Australia/Sydney',
        };
        const settings = spectator.inject(SettingsService);
        const values: Record<string, boolean> = {
            'app.bookings.use_building_timezone': true,
        };
        (settings.get as Mock).mockImplementation((key: string) => values[key]);
        expect(spectator.component.timezone()).toBe('Australia/Sydney');
        values['app.visitors.use_building_timezone'] = false;
        (settings.get as Mock).mockImplementation((key: string) => values[key]);
        expect(spectator.component.timezone()).toBe('');
    });

    it('should fall back to the bookings timezone setting when a building switch leaves a stale visitors signal', () => {
        (spectator.inject(OrganisationService) as any).building = {
            id: 'bld-1',
            timezone: 'Australia/Sydney',
        };
        // The cached signal keeps `false` from the last building, but the
        // new building does not set the visitors key.
        settingSignal('visitors.use_building_timezone').set(false);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) =>
                ({ 'app.bookings.use_building_timezone': true })[key],
        );
        expect(spectator.component.timezone()).toBe('Australia/Sydney');
    });

    it('should filter visitor suggestions by the search term', () => {
        spectator.component.visitors.set([
            { email: 'alice@example.com', name: 'Alice', company: 'Acme' },
            { email: 'bob@example.com', name: 'Bob', company: 'Globex' },
        ] as any);

        spectator.component.search_term.set('glob');
        expect(
            spectator.component.filtered_visitors().map((v) => v.name),
        ).toEqual(['Bob']);

        spectator.component.search_term.set('alice');
        expect(
            spectator.component.filtered_visitors().map((v) => v.name),
        ).toEqual(['Alice']);
    });

    it('should populate the model when a suggested visitor is selected', () => {
        const service = spectator.inject(BookingFormService);
        spectator.component.setVisitor({
            email: 'carol@example.com',
            name: 'Carol',
            company: 'Initech',
            phone: '555',
            international: true,
        });
        expect(service.model().asset_id).toBe('carol@example.com');
        expect(service.model().asset_name).toBe('Carol');
        expect(service.model().company).toBe('Initech');
        expect(service.model().international).toBe(true);
    });

    it('should track international flag per visitor and update the assets', () => {
        const service = spectator.inject(BookingFormService);
        const visitor = new User({
            email: 'dave@example.com',
            name: 'Dave',
        });
        service.model.update((m) => ({ ...m, assets: [visitor] }));

        spectator.component.setVisitorInternational(visitor, true);

        expect(
            spectator.component.visitor_international()['dave@example.com'],
        ).toBe(true);
        expect(service.model().assets[0].extension_data?.international).toBe(
            true,
        );
    });

    it('should offer the internal or external choice only when the setting is on, and save the choice', () => {
        const service = spectator.inject(BookingFormService);
        const setting = settingSignal(
            'visitors.allow_visitor_internal_or_external',
        );
        const original = setting();
        try {
            expect('input[name="visitor-type"]').not.toExist();

            setting.set(true);
            spectator.detectChanges();
            spectator.click('input[name="visitor-type"][value="external"]');

            expect(service.model().visitor_internal_or_external).toBe(
                'external',
            );
        } finally {
            setting.set(original);
        }
    });

    it('should default a single visitor to internal', () => {
        expect(spectator.component.model().visitor_internal_or_external).toBe(
            'internal',
        );
    });

    it('should track internal or external type per visitor and update the assets', () => {
        const service = spectator.inject(BookingFormService);
        const visitor = new User({
            email: 'dave@example.com',
            name: 'Dave',
        });
        service.model.update((m) => ({ ...m, assets: [visitor] }));

        spectator.component.setVisitorInternalOrExternal(visitor, 'external');

        expect(
            spectator.component.visitor_internal_or_external()[
                'dave@example.com'
            ],
        ).toBe('external');
        expect(
            service.model().assets[0].extension_data
                ?.visitor_internal_or_external,
        ).toBe('external');
    });

    it('should keep the external type when editing a single visitor booking', async () => {
        const service = spectator.inject(BookingFormService);
        service.model.update((m) => ({
            ...m,
            id: 'bkn-1',
            asset_id: 'carol@example.com',
            asset_name: 'Carol',
            visitor_internal_or_external: 'external',
            attendees: [
                new User({ email: 'carol@example.com', name: 'Carol' }),
            ],
        }));

        await spectator.component.ngOnInit();

        expect(service.model().asset_id).toBe('carol@example.com');
        expect(service.model().visitor_internal_or_external).toBe('external');
    });

    it('should carry the internal or external type when a suggested visitor is selected', () => {
        const service = spectator.inject(BookingFormService);
        spectator.component.setVisitor({
            email: 'carol@example.com',
            name: 'Carol',
            visitor_internal_or_external: 'external',
        } as any);
        expect(service.model().visitor_internal_or_external).toBe('external');
    });

    it('should not send invite when required fields are missing', async () => {
        const service = spectator.inject(BookingFormService);
        const done = vi.fn();
        spectator.component.done.subscribe(done);

        await spectator.component.sendInvite();

        expect(service.postForm).not.toHaveBeenCalled();
        expect(done).not.toHaveBeenCalled();
    });

    it('should book a single visitor for the current user and save them as a recent visitor', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'visitor-invitees'
                ? [
                      'dana@example.com|Old Name||0||',
                      'erin@example.com|Erin||0||',
                  ]
                : undefined,
        );
        setCurrentUser(new StaffUser({ id: 'me', email: 'me@example.com' }));
        settingSignal('visitors.can_book_for_others').set(false);
        const done = vi.fn();
        spectator.component.done.subscribe(done);
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            user: new User({ id: 'other', email: 'other@example.com' }),
            user_email: 'other@example.com',
            asset_id: 'dana@example.com',
            asset_name: 'Dana',
            company: 'Acme',
            phone: '0400',
            title: '',
            description: '',
        }));

        await spectator.component.sendInvite();

        expect(service.postForm).toHaveBeenCalledTimes(1);
        const value = service.model();
        // Without `can_book_for_others` a new invite is hosted by the user
        expect(value.user.email).toBe('me@example.com');
        expect(value.title).toBe('Visit');
        expect(value.description).toBe('Visit');
        expect(value.attendees).toEqual([
            expect.objectContaining({
                email: 'dana@example.com',
                name: 'Dana',
                organisation: 'Acme',
                phone: '0400',
            }),
        ]);
        expect(settings.saveUserSetting).toHaveBeenCalledWith(
            'visitor-invitees',
            [
                'erin@example.com|Erin||0||',
                'dana@example.com|Dana|Acme|0|0400|internal',
            ],
        );
        expect(done).toHaveBeenCalledWith(1);
        settingSignal('visitors.can_book_for_others').set(undefined);
    });

    it('should load saved visitor suggestions and default reason on init', async () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'visitor-invitees'
                ? ['erin@example.com|Erin|Umbrella|1']
                : undefined,
        );

        await spectator.component.ngOnInit();

        expect(spectator.component.visitors()).toEqual([
            {
                email: 'erin@example.com',
                name: 'Erin',
                company: 'Umbrella',
                phone: '',
                international: true,
                visitor_internal_or_external: 'internal',
            },
        ]);
        expect(spectator.inject(BookingFormService).model().title).toBe(
            'Visit',
        );
    });

    it('should book multiple visitors as a linked group', async () => {
        const service = spectator.inject(BookingFormService);
        const done = vi.fn();
        spectator.component.done.subscribe(done);
        spectator.component.multiple.set(true);
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            asset_id: 'multiple@place.tech',
            asset_name: 'Multiple Visitors',
            assets: [
                new User({
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                }),
                new User({
                    name: 'Visitor Two',
                    email: 'visitor.two@example.com',
                }),
            ],
        }));

        await spectator.component.sendInvite();

        expect(service.postForm).not.toHaveBeenCalled();
        expect(service.postFormForVisitorGroup).toHaveBeenCalledTimes(1);
        expect(service.setOptions).toHaveBeenCalledWith(
            expect.objectContaining({ type: 'visitor', group: true }),
        );
        const { members } = (service.setOptions as Mock).mock.calls.at(-1)[0];
        expect(members.map((_) => _.email)).toEqual([
            'visitor.one@example.com',
            'visitor.two@example.com',
        ]);
        expect(done).toHaveBeenCalledWith(2);
        spectator.component.multiple.set(false);
    });

    it('should only replace the recent visitor with the exact same email', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'visitor-invitees'
                ? ['anna@example.com|Anna||0||', 'na@example.com|Old||0||']
                : undefined,
        );
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            user: new User({ id: 'me', email: 'me@example.com' }),
            user_email: 'me@example.com',
            asset_id: 'na@example.com',
            asset_name: 'Na',
        }));

        await spectator.component.sendInvite();

        expect(settings.saveUserSetting).toHaveBeenCalledWith(
            'visitor-invitees',
            ['anna@example.com|Anna||0||', 'na@example.com|Na||0||internal'],
        );
    });
});
