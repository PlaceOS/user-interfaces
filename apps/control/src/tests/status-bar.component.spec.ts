import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { mockComponent, mockDirective } from '@placeos/common/tests';
import { MockComponent, MockPipe, MockProvider, ngMocks } from 'ng-mocks';
import { ControlStateService } from '../app/control-state.service';

import {
    BindingDirective,
    IconComponent,
    MediaDurationPipe,
    TranslatePipe,
} from '@placeos/components';
import { ControlStatusBarComponent } from '../app/status-bar.component';
import { VolumeControlComponent } from '../app/ui/volume-control.component';

describe('ControlStatusBarComponent', () => {
    let spectator: Spectator<ControlStatusBarComponent>;
    const capture_list = signal([]);
    const has_master_audio = signal<boolean | undefined>(true);
    const createComponent = createComponentFactory({
        component: ControlStatusBarComponent,
        declarations: [
            mockComponent(IconComponent),
            mockDirective(BindingDirective),
            MockPipe(MediaDurationPipe),
            MockPipe(TranslatePipe, (v) => v),
            MockComponent(VolumeControlComponent),
        ],
        providers: [
            MockProvider(ControlStateService, {
                capture_list,
                has_master_audio,
            }),
        ],
    });

    beforeEach(() => {
        capture_list.set([]);
        has_master_audio.set(true);
        vi.clearAllMocks();
        spectator = createComponent();
    });

    it('should show recording details', async () => {
        expect('[recording]').not.toExist();
        const service = spectator.inject(ControlStateService);
        (service as any).capture_list.set([{ mod: 'Capture' }]);
        spectator.detectChanges();
        expect('[recording]').toExist();
    });

    it('should allow pausing and resuming recordings', async () => {
        const service = spectator.inject(ControlStateService);
        (service as any).capture_list.set([{ mod: 'Capture' }]);
        spectator.detectChanges();
        expect('[place-action="start"]').toExist();
        expect('[place-action="pause"]').not.toExist();
        spectator.component.rec_status = 'playing';
        spectator.detectChanges();
        expect('[place-action="start"]').not.toExist();
        expect('[place-action="pause"]').toExist();
    });

    it('should hide the master volume only when the room has no master audio', () => {
        const service = spectator.inject(ControlStateService);
        (service as any).has_master_audio.set(undefined);
        spectator.detectChanges();
        expect('control-volume').toExist();
        (service as any).has_master_audio.set(false);
        spectator.detectChanges();
        expect('control-volume').not.toExist();
    });

    it('should send recording commands to the bound capture module', () => {
        const service = spectator.inject(ControlStateService);
        (service as any).capture_list.set([{ mod: 'Recorder_1' }]);
        spectator.detectChanges();
        expect(ngMocks.input('[place-action="start"]', 'mod')).toBe(
            'Recorder_1',
        );
    });
});
