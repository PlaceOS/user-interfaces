import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent } from 'ng-mocks';

import { clearToasts, toasts } from '@placeos/common';
import { FormFieldComponent, IconComponent } from '@placeos/components';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import { ControlStateService } from '../../app/control-state.service';
import { DialpadComponent } from '../../app/ui/dialpad.component';
import { PhoneDiallingTooltipComponent } from '../../app/ui/phone-dialling-tooltip.component';

describe('PhoneDiallingTooltipComponent', () => {
    let place: TestPlaceClient;
    let spectator: Spectator<PhoneDiallingTooltipComponent>;
    let execute: ReturnType<
        typeof vi.fn<(method: string, args: readonly unknown[]) => unknown>
    >;
    const createComponent = createComponentFactory({
        component: PhoneDiallingTooltipComponent,
        declarations: [
            MockComponent(DialpadComponent),
            MockComponent(IconComponent),
        ],
        providers: [
            {
                provide: ControlStateService,
                useValue: {
                    id: 'sys-1',
                    system: signal<unknown>({}),
                },
            },
        ],
        imports: [MockComponent(FormFieldComponent), FormsModule],
    });

    beforeEach(() => {
        place = startTestPlaceClient();
        execute = vi.fn().mockResolvedValue(null);
        place.useExecute(execute);
        spectator = createComponent();
    });

    it('should send the dialpad character to the System module on input', async () => {
        await spectator.component.handleInput('5');
        expect(place.modules()).toContain('sys-1|System_1');
        expect(execute).toHaveBeenCalledWith('qsc_dial_pad', ['5']);
    });

    it('should dial, hangup and clear via the System module', async () => {
        await spectator.component.dialPhone();
        expect(execute).toHaveBeenCalledWith('qsc_dial_makecall', []);
        await spectator.component.hangup();
        expect(execute).toHaveBeenCalledWith('qsc_dial_hangup', []);
        await spectator.component.clear();
        expect(execute).toHaveBeenCalledWith('qsc_dial_pad_clear', []);
    });

    it('should show an error and not reject when a dial command fails', async () => {
        clearToasts();
        execute.mockRejectedValue(new Error('offline'));
        await expect(spectator.component.handleInput('5')).resolves.toBe(false);
        await expect(spectator.component.dialPhone()).resolves.toBe(false);
        expect(toasts().filter((_) => _.type === 'error')).toHaveLength(2);
    });

    it('should show the dial button when the phone is idle', () => {
        const service = spectator.inject(ControlStateService);
        (service.system as any).set({});
        spectator.detectChanges();
        expect('button[btn]:not(.inverse)').toExist();
        expect('button[btn].inverse').not.toExist();
    });

    it('should show the hangup button when off-hook or ringing', () => {
        const service = spectator.inject(ControlStateService);
        (service.system as any).set({ offhook: true });
        spectator.detectChanges();
        expect('button[btn].inverse').toExist();
        spectator.click('button[btn].inverse');
        expect(execute).toHaveBeenCalledWith('qsc_dial_hangup', []);
    });

    it('should show a clear button only when a phone number is present', () => {
        const service = spectator.inject(ControlStateService);
        (service.system as any).set({});
        spectator.detectChanges();
        expect('button[icon]').not.toExist();
        (service.system as any).set({ phone: '12345' });
        spectator.detectChanges();
        expect('button[icon]').toExist();
        spectator.click('button[icon]');
        expect(execute).toHaveBeenCalledWith('qsc_dial_pad_clear', []);
    });
});
