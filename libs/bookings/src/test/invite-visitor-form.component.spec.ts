import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import type { Mock } from 'vitest';

import { inject, Injector, signal } from '@angular/core';
import { Booking, OrganisationService, User } from '@placeos/common';
import { createSettingsServiceMock } from '@placeos/common/tests';
import {
    MockComponent,
    MockDirective,
    MockProvider,
    MockService,
} from 'ng-mocks';
import { generateBookingForm } from '../lib/booking-form.model';
import { BookingFormService } from '../lib/booking-form.service';

import { settingSignal, SettingsService } from '@placeos/common';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { InviteVisitorFormComponent } from '../lib/invite-visitor-form.component';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('InviteVisitorFormComponent', () => {
    let spectator: SpectatorRouting<InviteVisitorFormComponent>;
    const createComponent = createRoutingFactory({
        component: InviteVisitorFormComponent,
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
                        booking: new Booking(),
                        loading: signal(''),
                        setOptions: vi.fn(),
                        postForm: vi.fn(async () => new Booking()),
                        postFormForVisitorGroup: vi.fn(
                            async () => new Booking(),
                        ),
                        loadGroupSiblings: vi.fn(async () => []),
                        editFormForGroup: vi.fn(async () => new Booking()),
                    });
                },
            },
            MockProvider(
                OrganisationService as any,
                {
                    initialised: signal(true),
                    active_buildings: signal([
                        {
                            id: 'bld-1',
                            name: 'Building One',
                            parent_id: 'reg-1',
                            zone_id: 'zone-bld-1',
                        },
                    ]),
                    building_list: signal([
                        {
                            id: 'bld-1',
                            name: 'Building One',
                            parent_id: 'reg-1',
                            zone_id: 'zone-bld-1',
                        },
                        {
                            id: 'bld-2',
                            name: 'Building Two',
                            parent_id: 'reg-1',
                            zone_id: 'zone-bld-2',
                        },
                    ]),
                    buildings: [
                        {
                            id: 'bld-1',
                            name: 'Building One',
                            parent_id: 'reg-1',
                            zone_id: 'zone-bld-1',
                        },
                        {
                            id: 'bld-2',
                            name: 'Building Two',
                            parent_id: 'reg-1',
                            zone_id: 'zone-bld-2',
                        },
                    ],
                    building: { id: 'bld-1', name: 'Building One' },
                    organisation: { id: 'org-1' },
                    find: vi.fn((id: string) =>
                        [
                            {
                                id: 'bld-1',
                                name: 'Building One',
                                parent_id: 'reg-1',
                                zone_id: 'zone-bld-1',
                            },
                            {
                                id: 'bld-2',
                                name: 'Building Two',
                                parent_id: 'reg-1',
                                zone_id: 'zone-bld-2',
                            },
                        ].find((building) => building.id === id),
                    ),
                    levelWithID: vi.fn((id_list: string[]) =>
                        id_list?.includes('lvl-2')
                            ? { id: 'lvl-2', parent_id: 'bld-2' }
                            : null,
                    ),
                } as any,
            ),
            MockProvider(SettingsService, createSettingsServiceMock()),
        ],
        imports: [
            ReactiveFormsModule,
            FormsModule,
            MockComponent(FormFieldComponent),
            MockComponent(SelectComponent),
            MockComponent(OptionComponent),
            MockComponent(SpinnerComponent),
            MockComponent(AutocompleteComponent),
            MockDirective(AutocompleteTriggerDirective),
        ],
    });

    beforeEach(() => {
        settingSignal('visitors.reason_required').set(false);
        spectator = createComponent();
    });

    it('should resolve selected building from booking zones and patch selected building', async () => {
        const service = spectator.inject(BookingFormService);
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            zones: ['org-1', 'bld-2'],
        }));

        expect(spectator.component.selected_building_id()).toBe('bld-2');

        spectator.component.setBuilding('bld-1');

        expect(service.model().zones).toEqual(['org-1', 'reg-1', 'bld-1']);
    });

    it('should list all buildings when editing a booking outside the active building context', async () => {
        const buildings = spectator.component.buildings() || [];

        expect(buildings.map((building) => building.id)).toEqual([
            'bld-1',
            'bld-2',
        ]);
    });

    it('should resolve selected building from level zones when editing visitors', async () => {
        const service = spectator.inject(BookingFormService);
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            id: 'booking-edit',
            booking_type: 'visitor',
            zones: ['org-1', 'reg-1', 'lvl-2'],
        }));

        expect(spectator.component.selected_building_id()).toBe('bld-2');
    });

    it('should resolve selected building from building zone ids when editing visitors', async () => {
        const service = spectator.inject(BookingFormService);
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            id: 'booking-edit',
            booking_type: 'visitor',
            zones: ['org-1', 'reg-1', 'zone-bld-2'],
        }));

        expect(spectator.component.selected_building_id()).toBe('bld-2');
    });

    it('should not switch the active building when editing a visitor in another building', async () => {
        const service = spectator.inject(BookingFormService);
        const org = spectator.inject(OrganisationService);
        service.model.update((m) => ({
            ...m,
            id: 'booking-edit',
            booking_type: 'visitor',
            zones: ['org-1', 'reg-1', 'bld-2'],
        }));

        await spectator.component.ngOnInit();

        expect(org.building.id).toBe('bld-1');
    });

    it('should contain form fields', () => {
        expect('a-date-field').toExist();
        expect('a-time-field').toExist();
        expect('a-duration-field').toExist();
        // `name` was removed from `[formField]` inputs (NG8022), so assert on
        // the stable `id`s instead.
        expect('input#visitor-name').toExist();
        expect('input#visitor-email').toExist();
        // The reason input now binds via `[formField]="form.title"`, which sets
        // its `name` to the field path, so assert on the stable label instead.
        expect('label[for="reason"]').toExist();
    });

    it('should show all-day and internal host fields from visitor settings', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            [
                'app.visitors.allow_all_day',
                'app.visitors.can_book_for_others',
            ].includes(key),
        );

        spectator.detectChanges();

        expect(spectator.component.allow_all_day()).toBe(true);
        expect(spectator.component.can_book_for_others()).toBe(true);
        expect('input[type=checkbox]').toExist();
        expect('host-select-field').toExist();
        expect('a-user-search-field').not.toExist();
    });

    it('should let the visitors timezone setting override the bookings setting', () => {
        const settings = spectator.inject(SettingsService);
        (spectator.inject(OrganisationService) as any).building = {
            id: 'bld-1',
            timezone: 'Australia/Sydney',
        };
        const values: Record<string, boolean> = {
            'app.bookings.use_building_timezone': true,
        };
        (settings.get as Mock).mockImplementation((key: string) => values[key]);
        expect(spectator.component.timezone()).toBe('Australia/Sydney');
        values['app.visitors.use_building_timezone'] = false;
        (settings.get as Mock).mockImplementation((key: string) => values[key]);
        expect(spectator.component.timezone()).toBe('');
    });

    it('should show unrestricted host search when visitor settings allow anyone', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            [
                'app.visitors.can_book_for_others',
                'app.visitors.can_book_for_anyone',
            ].includes(key),
        );

        spectator.detectChanges();

        expect(spectator.component.can_book_for_anyone()).toBe(true);
        expect('a-user-search-field').toExist();
        expect('host-select-field').not.toExist();
    });

    it('should expose the internal or external setting for template display', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) =>
                key === 'app.visitors.allow_visitor_internal_or_external',
        );

        expect(spectator.component.allow_visitor_internal_or_external()).toBe(
            true,
        );
        (settings.get as Mock).mockImplementation(() => undefined);
    });

    it('should default a single visitor to internal', () => {
        expect(spectator.component.model().visitor_internal_or_external).toBe(
            'internal',
        );
    });

    it('should set the internal or external type for a single visitor', () => {
        const service = spectator.inject(BookingFormService);

        spectator.component.setSingleVisitorInternalOrExternal('external');

        expect(service.model().visitor_internal_or_external).toBe('external');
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

    it('should carry the internal or external type when a suggested visitor is selected', () => {
        const service = spectator.inject(BookingFormService);

        spectator.component.setVisitor({
            email: 'carol@example.com',
            name: 'Carol',
            company: '',
            phone: '',
            international: false,
            visitor_internal_or_external: 'external',
        });

        expect(service.model().visitor_internal_or_external).toBe('external');
    });

    it('should load saved visitors with their internal or external type', async () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'visitor-invitees'
                ? ['erin@example.com|Erin|Umbrella|1||external']
                : undefined,
        );

        await spectator.component.ngOnInit();

        expect(spectator.component.filtered_visitors()).toEqual([
            expect.objectContaining({
                email: 'erin@example.com',
                visitor_internal_or_external: 'external',
            }),
        ]);
        (settings.get as Mock).mockImplementation(() => undefined);
    });

    it('should save the internal or external type for group visitors', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? true : undefined,
        );
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            asset_id: 'multiple@place.tech',
            asset_name: 'Multiple Visitors',
            title: 'Visit',
            assets: [
                new User({
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                }),
            ],
        }));

        spectator.component.setVisitorInternalOrExternal(
            service.model().assets[0],
            'external',
        );
        await spectator.component.sendInvite();

        const group_call = (service.setOptions as Mock).mock.calls.find(
            ([options]) => options?.group,
        );
        expect(group_call[0].members[0].extension_data).toEqual(
            expect.objectContaining({
                visitor_internal_or_external: 'external',
            }),
        );
        const [, visitors] = (settings.saveUserSetting as Mock).mock.calls[0];
        expect(`${visitors[0]}`.endsWith('|external')).toBe(true);
        (settings.get as Mock).mockImplementation(() => undefined);
    });

    it('should keep the saved internal or external type for group visitors from the history', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) => {
            if (key === 'app.bookings.multiple_visitors') return true;
            if (key === 'visitor-invitees')
                return ['visitor.one@example.com|Visitor One||0||external'];
            return undefined;
        });
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            asset_id: 'multiple@place.tech',
            asset_name: 'Multiple Visitors',
            title: 'Visit',
            // The user list parses only the first 4 history fields.
            assets: [
                new User({
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                }),
            ],
        }));

        await spectator.component.sendInvite();

        const [, visitors] = (settings.saveUserSetting as Mock).mock.calls[0];
        expect(visitors.at(-1)).toBe(
            'visitor.one@example.com|Visitor One||0||external',
        );
        (settings.get as Mock).mockImplementation(() => undefined);
    });

    it('should reflect updated form date for time and duration fields', async () => {
        const service = spectator.inject(BookingFormService);
        // ngOnInit registers the model.date → form_date sync listener.
        await spectator.component.ngOnInit();
        const initial_date = spectator.component.form_date();
        const new_date = Date.now() + 60 * 60 * 1000;

        expect(initial_date).toBe(service.model().date);

        service.model.update((m) => ({ ...m, date: new_date }));

        expect(spectator.component.form_date()).toBe(new_date);
    });

    it('should reflect updated date disabled state for the start time field', () => {
        const service = spectator.inject(BookingFormService);
        expect(spectator.component.is_start_time_disabled()).toBe(false);

        // The date field is disabled by schema logic when a saved booking
        // (has id) has a date in the past.
        service.model.update((m) => ({
            ...m,
            id: 'booking-1',
            date: Date.now() - 60 * 60 * 1000,
        }));

        expect(spectator.component.is_start_time_disabled()).toBe(true);
    });

    it('should allow sending visitor invite', () => {
        const service = spectator.inject(BookingFormService);
        expect(service.postForm).not.toHaveBeenCalled();
        spectator.click('button[send]');
        expect(service.postForm).not.toHaveBeenCalled();
        service.model.update((m) => ({
            ...m,
            asset_id: 'test@mail.com',
        }));
        spectator.click('button[send]');
        expect(service.postForm).toHaveBeenCalled();
    });

    it('should keep the default reason when the setting is off', async () => {
        await spectator.component.ngOnInit();
        expect(spectator.component.model().title).toBe('Visit');
        expect(spectator.component.form.title().required()).toBe(false);
    });

    it.each([false, true])(
        'should require a reason before sending invites with multiple=%s',
        async (multiple) => {
            const service = spectator.inject(BookingFormService);
            const settings = spectator.inject(SettingsService);
            (settings.get as Mock).mockImplementation(
                (key: string) =>
                    key === 'app.visitors.reason_required' ||
                    (multiple && key === 'app.bookings.multiple_visitors'),
            );
            // The booking form reads the setting from the shared signal.
            settingSignal('visitors.reason_required').set(true);
            await spectator.component.ngOnInit();
            expect(service.model().title).toBe('');
            expect(spectator.component.form.title().required()).toBe(true);
            service.model.update((m) => ({
                ...m,
                asset_id: 'visitor@example.com',
                asset_name: 'Visitor',
                assets: [
                    new User({ email: 'visitor@example.com', name: 'Visitor' }),
                ],
            }));

            for (const title of ['', '   ']) {
                service.model.update((m) => ({ ...m, title }));
                await spectator.component.sendInvite();
                expect(service.postForm).not.toHaveBeenCalled();
                expect(service.postFormForVisitorGroup).not.toHaveBeenCalled();
                expect(spectator.component.form.title().invalid()).toBe(true);
                expect(spectator.component.form.title().touched()).toBe(true);
            }

            service.model.update((m) => ({ ...m, title: 'Supplier meeting' }));
            await spectator.component.sendInvite();
            expect(
                multiple ? service.postFormForVisitorGroup : service.postForm,
            ).toHaveBeenCalledTimes(1);
            expect(service.model().title).toBe('Supplier meeting');
        },
    );

    it('should preserve the reason when editing an invite', async () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.visitors.reason_required',
        );
        spectator.component.model.update((m) => ({
            ...m,
            id: 'booking-1',
            title: 'Supplier meeting',
        }));
        await spectator.component.ngOnInit();
        expect(spectator.component.model().title).toBe('Supplier meeting');
    });

    it('should show loading state', () => {
        expect('[loading]').not.toExist();
        (spectator.inject(BookingFormService).loading as any).set('X');
        spectator.detectChanges();
        expect('[loading]').toExist();
    });

    it('should show sent invite state', () => {
        expect('[sent]').not.toExist();
        spectator.component.sent.set(true);
        spectator.detectChanges();
        expect('[sent]').toExist();
    });

    it('should emit done and leave the sent state', () => {
        const done = vi.fn();
        spectator.component.done.subscribe(done);
        spectator.component.sent.set(true);

        spectator.component.onDone();

        expect(done).toHaveBeenCalledWith(undefined);
        expect(spectator.component.sent()).toBe(false);
    });

    it('should load and show sibling visitors when editing a group booking', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        (service.loadGroupSiblings as Mock).mockResolvedValue([
            new Booking({
                id: 'booking-parent',
                asset_name: 'Visitor One',
                asset_id: 'visitor.one@example.com',
                extension_data: { company: 'Org One' },
            }),
            new Booking({
                id: 'booking-child',
                parent_id: 'booking-parent',
                asset_name: 'Visitor Two',
                asset_id: 'visitor.two@example.com',
                extension_data: { company: 'Org Two' },
            }),
        ]);
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_name: 'Visitor One',
            asset_id: 'visitor.one@example.com',
        }));

        await spectator.component.ngOnInit();
        await wait(0);

        expect(service.loadGroupSiblings).toHaveBeenCalled();
        expect(service.model().assets).toHaveLength(2);
        expect(service.model().assets[0].email).toBe('visitor.one@example.com');
        expect(service.model().assets[1].email).toBe('visitor.two@example.com');
    });

    it('should prefer group member names when sibling booking asset names are reason text', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        (service.loadGroupSiblings as Mock).mockResolvedValue([
            new Booking({
                id: 'booking-parent',
                asset_name: 'Vendor Interview',
                asset_id: 'visitor.one@example.com',
                extension_data: {
                    group_members: [
                        {
                            name: 'Visitor One',
                            email: 'visitor.one@example.com',
                            company: 'Org One',
                        },
                    ],
                },
            }),
        ]);
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_name: 'Vendor Interview',
            asset_id: 'visitor.one@example.com',
        }));

        await spectator.component.ngOnInit();
        await wait(0);

        expect(service.model().assets[0].name).toBe('Visitor One');
    });

    it('should load group members from extension data when sibling lookup is empty', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        (service.loadGroupSiblings as Mock).mockResolvedValue([]);
        (service as any).booking = new Booking({
            id: 'booking-parent',
            extension_data: {
                group_members: [
                    {
                        name: 'Visitor One',
                        email: 'visitor.one@example.com',
                        company: 'Org One',
                        international: true,
                    },
                    {
                        name: 'Visitor Two',
                        email: 'visitor.two@example.com',
                        company: 'Org Two',
                        international: false,
                    },
                ],
            },
        });
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_name: 'Visitor One',
            asset_id: 'visitor.one@example.com',
        }));

        await spectator.component.ngOnInit();

        expect(service.model().assets).toHaveLength(2);
        expect(service.model().assets[0].email).toBe('visitor.one@example.com');
        expect(service.model().assets[1].email).toBe('visitor.two@example.com');
    });

    it('should save a single visitor edit without treating the visitor as equipment', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? false : undefined,
        );
        const visitor = {
            email: 'visitor@example.com',
            name: 'Visitor Name',
        };
        service.model.update((m) => ({
            ...m,
            id: 'booking-visitor',
            booking_type: 'visitor',
            asset_id: visitor.email,
            asset_name: visitor.name,
            attendees: [visitor],
            assets: [],
            title: 'Visit',
            description: 'Visit',
        }));
        await spectator.component.ngOnInit();
        expect(service.model().assets).toEqual([visitor]);

        const done = vi.fn();
        spectator.component.done.subscribe(done);
        service.model.update((m) => ({ ...m, title: 'Vendor Interview' }));
        await spectator.component.sendInvite();

        expect(service.postForm).toHaveBeenCalledTimes(1);
        expect(service.model().assets).toEqual([]);
        expect(service.model().attendees).toEqual([
            expect.objectContaining({
                email: visitor.email,
                name: visitor.name,
            }),
        ]);
        expect(service.model().title).toBe('Vendor Interview');
        expect(done).toHaveBeenCalledTimes(1);
    });

    it('should set the multiple visitor placeholder email when the setting resolves after init', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(() => undefined);
        await spectator.component.ngOnInit();

        expect(service.model().asset_id).toBeFalsy();

        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        spectator.detectChanges();

        expect(service.model().asset_id).toBe('multiple@place.tech');
    });

    it('should edit as a group when converting single visitor booking to multiple', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        (service.loadGroupSiblings as Mock).mockResolvedValue([]);
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
            assets: [
                {
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                },
                {
                    name: 'Visitor Two',
                    email: 'visitor.two@example.com',
                },
            ],
        }));
        await spectator.component.ngOnInit();

        await spectator.component.sendInvite();

        expect(service.editFormForGroup).toHaveBeenCalledTimes(1);
        expect((service.editFormForGroup as Mock).mock.calls[0][0][0].id).toBe(
            'booking-parent',
        );
        expect(service.postFormForVisitorGroup).not.toHaveBeenCalled();
    });

    it('should not overwrite existing visitor email with multiple placeholder when editing', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'original.visitor@example.com',
            asset_name: 'Original Visitor',
            company: 'Original Company',
            phone: '1234',
            attendees: [
                new User({
                    email: 'original.visitor@example.com',
                    name: 'Original Visitor',
                    organisation: 'Original Company',
                    phone: '1234',
                }),
            ],
        }));

        await spectator.component.ngOnInit();

        expect(service.model().asset_id).toBe('original.visitor@example.com');
    });

    it('should load siblings before edit submit when sibling cache is still empty', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        const load_group_siblings = service.loadGroupSiblings as Mock;
        load_group_siblings.mockReset();
        load_group_siblings
            .mockImplementationOnce(() => new Promise(() => {}))
            .mockResolvedValueOnce([
                new Booking({
                    id: 'booking-parent',
                    asset_name: 'Visitor One',
                    asset_id: 'visitor.one@example.com',
                }),
                new Booking({
                    id: 'booking-child',
                    parent_id: 'booking-parent',
                    asset_name: 'Visitor Two',
                    asset_id: 'visitor.two@example.com',
                }),
            ]);
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
            assets: [
                {
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                },
            ],
        }));

        await spectator.component.ngOnInit();
        await spectator.component.sendInvite();

        expect(load_group_siblings.mock.calls.length).toBeGreaterThanOrEqual(2);
        expect(service.editFormForGroup).toHaveBeenCalled();
        const last_call =
            (service.editFormForGroup as Mock).mock.calls.at(-1) || [];
        expect(last_call[0]).toHaveLength(2);
    });

    it('should keep start time available when date control is disabled', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? false : undefined,
        );
        const booking_date = Date.now() - 10 * 60 * 1000;
        // A saved booking (has id) with a past date disables the date field
        // via the form schema's `disabled` rule.
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: booking_date,
            duration: 60,
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
        }));

        await spectator.component.ngOnInit();

        expect(spectator.component.form_date()).toBe(booking_date);
        expect(spectator.component.is_start_time_disabled()).toBe(true);
    });

    it('should set reason on title only when sending invite', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? false : undefined,
        );
        await spectator.component.ngOnInit();
        service.model.update((m) => ({
            ...m,
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor Name',
            title: '',
            description: '',
        }));

        await spectator.component.sendInvite();

        expect(service.postForm).toHaveBeenCalled();
        expect(service.model().title).toBe('Visit');
        expect(service.model().description || '').toBe('');
    });

    it('should keep preloaded edit booking date when initialising visitor form', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? false : undefined,
        );
        sessionStorage.removeItem('PLACEOS.booking_form');
        sessionStorage.removeItem('PLACEOS.booking_form_filters');
        const booking_date = Date.now() - 15 * 60 * 1000;
        service.model.update((m) => ({
            ...m,
            id: 'booking-edit',
            booking_type: 'visitor',
            date: booking_date,
            duration: 60,
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
        }));

        await spectator.component.ngOnInit();

        expect(service.model().id).toBe('booking-edit');
        expect(service.model().date).toBe(booking_date);
    });

    it('should keep preloaded edit booking date when booking only has visitor type', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? false : undefined,
        );
        sessionStorage.removeItem('PLACEOS.booking_form');
        sessionStorage.removeItem('PLACEOS.booking_form_filters');
        const booking_date = Date.now() - 20 * 60 * 1000;
        (service as any).booking = new Booking({
            id: 'booking-edit-type-only',
            type: 'visitor',
            booking_type: ' ',
            date: booking_date,
            duration: 60,
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
        });
        service.model.update((m) => ({
            ...m,
            id: 'booking-edit-type-only',
            booking_type: ' ',
            date: booking_date,
            duration: 60,
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
        }));

        await spectator.component.ngOnInit();

        expect(service.model().id).toBe('booking-edit-type-only');
        expect(service.model().date).toBe(booking_date);
    });

    it('should restore preloaded edit booking zones from the booking service when the form is initially empty', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as any).mockImplementation((key: string) =>
            key === 'app.bookings.multiple_visitors' ? false : undefined,
        );
        sessionStorage.removeItem('PLACEOS.booking_form');
        sessionStorage.removeItem('PLACEOS.booking_form_filters');
        (service as any).booking = new Booking({
            id: 'booking-edit-zones-only',
            type: 'visitor',
            booking_type: ' ',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
            zones: ['org-1', 'reg-1', 'zone-bld-2'],
        });
        service.form().reset();

        await spectator.component.ngOnInit();

        expect(service.model().id).toBe('booking-edit-zones-only');
        expect(service.model().zones).toEqual(['org-1', 'reg-1', 'zone-bld-2']);
        expect(spectator.component.selected_building_id()).toBe('bld-2');
    });

    it('should read bookable_hours from visitor settings with fallback', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) => {
            if (key === 'app.visitors.bookable_hours')
                return { start: 480, end: 1140 };
            return undefined;
        });
        expect(spectator.component.bookable_hours()).toEqual({
            start: 480,
            end: 1140,
        });

        (settings.get as Mock).mockImplementation((key: string) => {
            if (key === 'app.bookings.bookable_hours')
                return { start: 540, end: 1080 };
            return undefined;
        });
        expect(spectator.component.bookable_hours()).toEqual({
            start: 540,
            end: 1080,
        });
    });

    it('should not restore a removed visitor when the sibling lookup lands late', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        let resolve_siblings: (_: Booking[]) => void;
        (service.loadGroupSiblings as Mock).mockImplementation(
            () => new Promise((resolve) => (resolve_siblings = resolve)),
        );
        (service as any).booking = new Booking({
            id: 'booking-parent',
            extension_data: {
                group_members: [
                    { name: 'Visitor One', email: 'visitor.one@example.com' },
                    { name: 'Visitor Two', email: 'visitor.two@example.com' },
                ],
            },
        });
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
        }));

        await spectator.component.ngOnInit();
        expect(service.model().assets).toHaveLength(2);

        // The user removes a visitor while the lookup is still in flight.
        service.model.update((m) => ({
            ...m,
            assets: (m.assets || []).slice(1),
        }));
        resolve_siblings([
            new Booking({
                id: 'booking-parent',
                asset_name: 'Visitor One',
                asset_id: 'visitor.one@example.com',
            }),
            new Booking({
                id: 'booking-child',
                parent_id: 'booking-parent',
                asset_name: 'Visitor Two',
                asset_id: 'visitor.two@example.com',
            }),
        ]);
        await wait(0);

        expect(service.model().assets).toHaveLength(1);
        expect(service.model().assets[0].email).toBe('visitor.two@example.com');
    });

    it('should use the sibling internal or external type when the sibling lookup lands late', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        let resolve_siblings: (_: Booking[]) => void;
        (service.loadGroupSiblings as Mock).mockImplementation(
            () => new Promise((resolve) => (resolve_siblings = resolve)),
        );
        (service as any).booking = new Booking({
            id: 'booking-parent',
            extension_data: {
                group_members: [
                    { name: 'Visitor One', email: 'visitor.one@example.com' },
                ],
            },
        });
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
        }));

        await spectator.component.ngOnInit();
        resolve_siblings([
            new Booking({
                id: 'booking-parent',
                asset_name: 'Visitor One',
                asset_id: 'visitor.one@example.com',
                extension_data: { visitor_internal_or_external: 'external' },
            }),
        ]);
        await wait(0);

        expect(
            spectator.component.visitor_internal_or_external()[
                'visitor.one@example.com'
            ],
        ).toBe('external');
    });

    it('should drop duplicate visitors when seeding the list from a booking', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        (service.loadGroupSiblings as Mock).mockResolvedValue([]);
        (service as any).booking = new Booking({
            id: 'booking-parent',
            extension_data: {
                group_members: [
                    { name: 'Visitor One', email: 'visitor.one@example.com' },
                    { name: 'Visitor One', email: 'visitor.one@example.com' },
                    { name: 'Visitor Two', email: 'visitor.two@example.com' },
                ],
            },
        });
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
        }));

        await spectator.component.ngOnInit();

        expect(service.model().assets).toHaveLength(2);
    });

    it('should not block init while loading sibling visitors', async () => {
        const service = spectator.inject(BookingFormService);
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.multiple_visitors',
        );
        (service.loadGroupSiblings as Mock).mockImplementation(
            () => new Promise(() => {}),
        );
        (service as any).booking = new Booking({
            id: 'booking-parent',
            extension_data: {
                group_members: [
                    {
                        name: 'Visitor One',
                        email: 'visitor.one@example.com',
                    },
                    {
                        name: 'Visitor Two',
                        email: 'visitor.two@example.com',
                    },
                ],
            },
        });
        service.model.update((m) => ({
            ...m,
            id: 'booking-parent',
            booking_type: 'visitor',
            date: Date.now(),
            duration: 60,
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
        }));

        const result = await Promise.race([
            spectator.component.ngOnInit().then(() => 'ready'),
            wait(100).then(() => 'timeout'),
        ]);

        expect(result).toBe('ready');
        expect(service.model().assets).toHaveLength(2);
    });
});
