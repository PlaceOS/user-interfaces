import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { mockComponent } from '@placeos/common/tests';
import {
    FormFieldComponent,
    IconComponent,
    SpinnerComponent,
} from '@placeos/components';
import { MockProvider } from 'ng-mocks';

import {
    clearToasts,
    settingSignal,
    SettingsService,
    toasts,
} from '@placeos/common';
import { CheckinDetailsComponent } from '../../app/checkin/checkin-details.component';
import { CheckinStateService } from '../../app/checkin/checkin-state.service';

function guestForm() {
    return {
        host: '',
        name: 'Visitor',
        email: 'visitor@example.com',
        phone: '',
        organisation: '',
        pass_number: '',
    };
}

describe('CheckinDetailsComponent', () => {
    let spectator: SpectatorRouting<CheckinDetailsComponent>;
    /** Shared by every test, so reset before each component is created */
    const form = signal(guestForm());
    const state = {
        updateGuest: vi.fn(async () => undefined),
        checkinGuest: vi.fn(async () => null),
        form,
        event: signal<{ induction?: string }>({}),
        metadata: '',
    };
    const createComponent = createRoutingFactory({
        component: CheckinDetailsComponent,
        declarations: [mockComponent(IconComponent)],
        providers: [
            MockProvider(CheckinStateService, state as any),
            MockProvider(SettingsService, { get: vi.fn() }),
        ],
        imports: [FormFieldComponent, SpinnerComponent, FormsModule],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        settingSignal('induction_enabled', false).set(false);
        settingSignal('induction_details').set(undefined);
        settingSignal('induction_after_details', false).set(false);
        settingSignal('allow_user_photo', false).set(false);
        settingSignal('allow_printing_label').set(undefined);
        clearToasts();
        form.set(guestForm());
        state.metadata = '';
        state.event.set({});
        spectator = createComponent();
    });

    it('should disable browser autocomplete on every input', () => {
        const inputs = spectator.queryAll('input');

        expect(inputs.length).toBeGreaterThan(0);
        expect(
            inputs.every(
                (input) => input.getAttribute('autocomplete') === 'off',
            ),
        ).toBe(true);
    });

    it('should allow updating guest details', async () => {
        const service = spectator.inject(CheckinStateService);
        expect(service.updateGuest).not.toHaveBeenCalled();
        expect(service.checkinGuest).not.toHaveBeenCalled();
        spectator.click('button[next]');
        await new Promise((resolve) => setTimeout(resolve, 0));
        await spectator.fixture.whenStable();
        expect(service.updateGuest).toHaveBeenCalledTimes(1);
        expect(service.checkinGuest).toHaveBeenCalledTimes(1);
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'results',
        ]);
    });

    it.each([
        ['name', { name: '' }],
        ['email', { email: 'visitor' }],
    ])(
        'does not check in while the %s is missing or invalid',
        async (_, change) => {
            const service = spectator.inject(CheckinStateService);
            service.form.update((form) => ({ ...form, ...change }));

            await spectator.component.updateGuest();

            expect(service.updateGuest).not.toHaveBeenCalled();
            expect(service.checkinGuest).not.toHaveBeenCalled();
        },
    );

    it('waits for induction acceptance before checking in', async () => {
        settingSignal('induction_enabled', false).set(true);
        settingSignal('induction_details').set('Terms and conditions');
        settingSignal('induction_after_details', false).set(true);
        const service = spectator.inject(CheckinStateService);

        await spectator.component.updateGuest();

        expect(service.updateGuest).toHaveBeenCalledTimes(1);
        expect(service.checkinGuest).not.toHaveBeenCalled();
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'induction',
        ]);
    });

    it('checks in a visitor who already accepted the induction', async () => {
        settingSignal('induction_enabled', false).set(true);
        settingSignal('induction_details').set('Terms and conditions');
        settingSignal('induction_after_details', false).set(true);
        state.event.set({ induction: 'accepted' });

        await spectator.component.updateGuest();

        expect(state.checkinGuest).toHaveBeenCalledTimes(1);
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'results',
        ]);
    });

    it('shows the form again when saving guest details fails', async () => {
        const service = spectator.inject(CheckinStateService);
        vi.mocked(service.updateGuest).mockRejectedValueOnce(
            new Error('Save failed'),
        );

        await spectator.component.updateGuest();

        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'error', message: 'Save failed' }),
        );
        expect(service.checkinGuest).not.toHaveBeenCalled();
        expect(spectator.component.loading()).toBe(false);
    });

    it.each([
        [undefined, 'photo'],
        [false, 'results'],
    ])(
        'opens %s after check-in when photos are allowed and label printing is %s',
        async (allow_printing_label, page) => {
            settingSignal('allow_user_photo', false).set(true);
            settingSignal('allow_printing_label').set(allow_printing_label);

            await spectator.component.updateGuest();

            expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
                '/checkin',
                page,
            ]);
        },
    );

    it('stays on the form when check-in fails', async () => {
        const service = spectator.inject(CheckinStateService);
        vi.mocked(service.checkinGuest).mockRejectedValueOnce(
            new Error('Check-in failed'),
        );

        await spectator.component.updateGuest();

        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
        expect(spectator.component.loading()).toBe(false);
    });

    it('checks in a self-registered visitor without saving again', async () => {
        const service = spectator.inject(CheckinStateService);
        service.metadata = 'registered';

        await spectator.component.ngOnInit();

        await vi.waitFor(() =>
            expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
                '/checkin',
                'results',
            ]),
        );
        expect(service.updateGuest).not.toHaveBeenCalled();
        expect(service.checkinGuest).toHaveBeenCalledTimes(1);
    });

    it('returns to the scan page when no visitor is loaded', async () => {
        const service = spectator.inject(CheckinStateService);
        service.form.update((form) => ({ ...form, email: '' }));

        await spectator.component.ngOnInit();

        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'scan',
        ]);
    });
});
