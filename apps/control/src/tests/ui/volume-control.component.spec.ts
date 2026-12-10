import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { mockComponent } from '@placeos/common/tests';
import { MockPipe } from 'ng-mocks';

import { IconComponent, TranslatePipe } from '@placeos/components';
import { ControlStateService } from '../../app/control-state.service';
import { VolumeControlComponent } from '../../app/ui/volume-control.component';

describe('VolumeControlComponent', () => {
    let spectator: Spectator<VolumeControlComponent>;
    let service: any;
    const createComponent = createComponentFactory({
        component: VolumeControlComponent,
        declarations: [
            mockComponent(IconComponent),
            MockPipe(TranslatePipe, (v) => v),
        ],
        providers: [
            {
                provide: ControlStateService,
                useFactory: () => ({
                    system: signal<any>({ volume: 40 }),
                    setVolume: vi.fn(),
                    setMute: vi.fn(),
                }),
            },
        ],
    });

    beforeEach(() => {
        spectator = createComponent();
        service = spectator.inject(ControlStateService);
    });

    it('should name the mute button and expose its state', () => {
        expect('button[mute]').toHaveAttribute(
            'aria-label',
            'APP.CONTROL.MUTE',
        );
        expect('button[mute]').toHaveAttribute('aria-pressed', 'false');
        service.system.set({ mute: true });
        spectator.detectChanges();
        expect('button[mute]').toHaveAttribute('aria-pressed', 'true');
    });

    it('should toggle the mute state when the mute button is pressed', () => {
        spectator.click('button[mute]');
        expect(service.setMute).toHaveBeenLastCalledWith(true);
        service.system.set({ mute: true });
        spectator.click('button[mute]');
        expect(service.setMute).toHaveBeenLastCalledWith(false);
    });

    it('should set the volume from the slider, and unmute while muted', () => {
        const slider = spectator.query<HTMLInputElement>('input[type=range]');
        expect(slider.value).toBe('40');
        service.system.set({ mute: true, volume: 20 });
        slider.value = '30';
        spectator.dispatchFakeEvent(slider, 'input');
        expect(service.setMute).toHaveBeenCalledWith(false);
        expect(service.setVolume).toHaveBeenCalledWith(30);
    });
});
