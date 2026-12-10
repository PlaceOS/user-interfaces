import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';

import { SettingsService } from '@placeos/common';
import { DeskHeightPresetsComponent } from '../lib/desk-height-presets.component';

describe('DeskHeightPresetsComponent', () => {
    let spectator: Spectator<DeskHeightPresetsComponent>;

    const settings_mock = {
        get: vi.fn(),
        saveUserSetting: vi.fn(),
    };

    const createComponent = createComponentFactory({
        component: DeskHeightPresetsComponent,
        providers: [{ provide: SettingsService, useValue: settings_mock }],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        settings_mock.get.mockReturnValue(undefined);
    });

    it('should load stored heights from settings', () => {
        settings_mock.get.mockImplementation((name: string) =>
            name === 'desk_sitting_height' ? 65 : 110,
        );
        spectator = createComponent();
        expect(spectator.component.desk_sitting_height()).toBe(65);
        expect(spectator.component.desk_standing_height()).toBe(110);
        expect(spectator.component.not_set()).toBe(false);
    });

    it('should fallback to default heights when none are stored', () => {
        spectator = createComponent();
        expect(spectator.component.desk_sitting_height()).toBe(71);
        expect(spectator.component.desk_standing_height()).toBe(101);
        expect(spectator.component.not_set()).toBe(true);
    });

    it('should warn about unset heights when closable', () => {
        spectator = createComponent();
        expect('.bg-warning').not.toExist();
        spectator.component.show_close.set(true);
        spectator.detectChanges();
        expect('.bg-warning').toExist();
    });

    it('should save heights and emit close on save', () => {
        spectator = createComponent({ props: { show_close: true } });
        const spy = vi.fn();
        spectator.component.close.subscribe(spy);
        spectator.component.desk_sitting_height.set(72.5);
        spectator.component.desk_standing_height.set(105);
        spectator.click('button[btn]');
        expect(settings_mock.saveUserSetting).toHaveBeenCalledWith(
            'desk_sitting_height',
            72.5,
        );
        expect(settings_mock.saveUserSetting).toHaveBeenCalledWith(
            'desk_standing_height',
            105,
        );
        expect(spy).toHaveBeenCalled();
    });

    it('should save a height and update its label as the slider moves', () => {
        spectator = createComponent();
        const slider = spectator.query<HTMLInputElement>(
            '#desk-sitting-height',
        );
        slider.value = '72.5';
        spectator.dispatchFakeEvent(slider, 'input');

        expect(settings_mock.saveUserSetting).toHaveBeenCalledWith(
            'desk_sitting_height',
            72.5,
        );
        expect(slider.nextElementSibling).toHaveExactTrimmedText('72.5cm');
        // Whole heights keep one decimal place
        expect(
            spectator.query('#desk-standing-height').nextElementSibling,
        ).toHaveExactTrimmedText('101.0cm');
    });
});
