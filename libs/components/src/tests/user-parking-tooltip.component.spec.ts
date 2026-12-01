import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';
import { LocaleService, SettingsService } from '@placeos/common';
import { clearToasts, toasts } from 'libs/common/src/lib/notifications';
import { of } from 'rxjs';

import { CustomTooltipData } from '../lib/custom-tooltip.component';
import { UserParkingTooltipComponent } from '../lib/user-parking-tooltip.component';

describe('UserParkingTooltipComponent', () => {
    let spectator: Spectator<UserParkingTooltipComponent>;
    const settings = {
        initialised: of(true),
        get: vi.fn(() => 'ABC-123'),
        saveUserSetting: vi.fn(),
    };
    const tooltip = { data: null, close: vi.fn() };
    const createComponent = createComponentFactory({
        component: UserParkingTooltipComponent,
        providers: [
            { provide: SettingsService, useValue: settings },
            { provide: CustomTooltipData, useValue: tooltip },
            { provide: LocaleService, useValue: { get: (key: string) => key } },
            provideNoopAnimations(),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        settings.get.mockReturnValue('ABC-123');
        spectator = createComponent();
    });

    afterEach(() => {
        clearToasts();
    });

    it('should load the saved plate number on init', async () => {
        await spectator.fixture.whenStable();
        expect(settings.get).toHaveBeenCalledWith('plate_number');
        expect(spectator.component.plate_number()).toBe('ABC-123');
    });

    it('should save the plate number and close the tooltip', async () => {
        await spectator.fixture.whenStable();
        spectator.component.plate_number.set('XYZ-789');
        spectator.click('button[btn]');
        expect(settings.saveUserSetting).toHaveBeenCalledWith(
            'plate_number',
            'XYZ-789',
        );
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success' }),
        );
        expect(tooltip.close).toHaveBeenCalled();
    });

    it('should clear the saved plate number when the field is empty', async () => {
        settings.get.mockReturnValue('ABC123');
        await spectator.fixture.whenStable();
        spectator.component.plate_number.set('');
        spectator.click('button[btn]');
        expect(settings.saveUserSetting).toHaveBeenCalledWith(
            'plate_number',
            '',
        );
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success' }),
        );
        expect(tooltip.close).toHaveBeenCalled();
    });
});
