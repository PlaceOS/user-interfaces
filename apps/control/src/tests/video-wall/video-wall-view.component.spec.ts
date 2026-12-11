import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { mockComponent } from '@placeos/common/tests';
import { MockComponent, MockPipe, MockProvider, ngMocks } from 'ng-mocks';

import { clearToasts, toasts } from '@placeos/common';
import { IconComponent, TranslatePipe } from '@placeos/components';
import { ControlStateService } from '../../app/control-state.service';
import { TopbarHeaderComponent } from '../../app/topbar-header.component';
import { ControlConnectingComponent } from '../../app/ui/connecting.component';
import { NextMeetingComponent } from '../../app/ui/next-meeting.component';
import { SplashComponent } from '../../app/ui/splash.component';
import { VolumeControlComponent } from '../../app/ui/volume-control.component';
import { ControlVideoWallViewComponent } from '../../app/video-wall/video-wall-view.component';
import { VideoWallComponent } from '../../app/video-wall/video-wall.component';

const WALL = {
    name: 'Wall A',
    width: 100,
    height: 100,
    presets: { quad: 'Quad', single: 'Single' },
    preset: 'single',
    windows: {
        W1: { top: 0, left: 0, width: 50, height: 100 },
        W2: { top: 0, left: 50, width: 50, height: 100 },
    },
};

describe('ControlVideoWallViewComponent', () => {
    let spectator: SpectatorRouting<ControlVideoWallViewComponent>;
    let service: any;
    const createComponent = createRoutingFactory({
        component: ControlVideoWallViewComponent,
        params: { system: 'space-0' },
        declarations: [
            MockComponent(TopbarHeaderComponent),
            MockComponent(VideoWallComponent),
            MockComponent(ControlConnectingComponent),
            MockComponent(NextMeetingComponent),
            MockComponent(SplashComponent),
            MockComponent(VolumeControlComponent),
            mockComponent(IconComponent),
            MockPipe(TranslatePipe, (v) => v),
        ],
        providers: [
            MockProvider(ControlStateService, {
                system: signal({ connected: true, active: true }),
                system_id: signal('space-0'),
                available_inputs: signal([
                    { id: 'PC1', name: 'PC 1' },
                    { id: 'PC2', name: 'PC 2' },
                    { id: 'Mic1', name: 'Mic' },
                ] as any),
                output_data: signal([
                    { id: 'W1', source: 'PC1' },
                    { id: 'W2', source: 'PC2', locked: true },
                ] as any),
                mic_list: signal([{ id: 'Mic1' }] as any),
                video_walls: signal([WALL]),
                tabs: signal([]),
                has_master_audio: signal(true),
                setID: vi.fn(),
                setOutputSource: vi.fn(),
                setWallLayout: vi.fn(async () => true),
                unroute: vi.fn(async () => undefined),
            }),
        ],
    });

    beforeEach(() => {
        spectator = createComponent({ detectChanges: false });
        service = spectator.inject(ControlStateService);
        // The mock service is shared, so reset the state of each test
        vi.clearAllMocks();
        clearToasts();
        service.system.set({ connected: true, active: true });
        service.video_walls.set([WALL]);
        service.tabs.set([]);
        spectator.detectChanges();
    });

    it('should set the active system from the route', () => {
        expect(service.setID).toHaveBeenCalledWith('space-0');
    });

    it('should show the splash screen while the room is off', () => {
        service.system.set({ connected: true });
        spectator.detectChanges();
        expect('control-splash').toExist();
        expect('video-wall').not.toExist();
    });

    it('should show the active wall', () => {
        expect('topbar-header').toExist();
        expect(ngMocks.input('video-wall', 'wall')).toBe(WALL);
    });

    it('should list the sources without microphones, and select one', () => {
        expect(spectator.queryAll('[source]')).toHaveLength(2);
        spectator.click(spectator.queryAll('[source]')[1]);
        expect(service.setOutputSource).toHaveBeenCalledWith('PC2');
    });

    it('should show an error when the route of a selected source fails', async () => {
        service.setOutputSource.mockRejectedValueOnce({ msg: 'offline' });
        spectator.click(spectator.queryAll('[source]')[0]);
        await vi.waitFor(() =>
            expect(toasts()).toContainEqual(
                expect.objectContaining({ type: 'error' }),
            ),
        );
    });

    it('should switch between walls when the room has more than one', () => {
        expect('[wall-list]').not.toExist();
        const second = { ...WALL, name: 'Wall B' };
        service.video_walls.set([WALL, second]);
        spectator.detectChanges();
        spectator.click(spectator.queryAll('[wall-list] button')[1]);
        expect(ngMocks.input('video-wall', 'wall')).toBe(second);
    });

    it('should show the last wall when the open wall goes away', () => {
        const second = { ...WALL, name: 'Wall B' };
        const third = { ...WALL, name: 'Wall C' };
        service.video_walls.set([WALL, second, third]);
        spectator.detectChanges();
        spectator.click(spectator.queryAll('[wall-list] button')[2]);
        service.video_walls.set([WALL, second]);
        spectator.detectChanges();
        expect(ngMocks.input('video-wall', 'wall')).toBe(second);
    });

    it('should mark the active layout and change the layout', () => {
        const buttons = spectator.queryAll('[wall-presets] button');
        expect(buttons[1]).toHaveAttribute('aria-pressed', 'true');
        spectator.click(buttons[0]);
        expect(service.setWallLayout).toHaveBeenCalledWith('quad', 0);
    });

    it('should not change the layout again until the change completes', async () => {
        let done: (ok: boolean) => void = () => undefined;
        service.setWallLayout.mockImplementationOnce(
            () => new Promise<boolean>((resolve) => (done = resolve)),
        );
        const [quad, single] = spectator.queryAll<HTMLButtonElement>(
            '[wall-presets] button',
        );
        // Both clicks arrive before the view disables the buttons
        quad.click();
        single.click();
        expect(service.setWallLayout).toHaveBeenCalledTimes(1);
        spectator.detectChanges();
        expect(quad).toBeDisabled();
        expect(single).toBeDisabled();

        done(true);
        await vi.waitFor(() => {
            spectator.detectChanges();
            expect(
                spectator.queryAll('[wall-presets] button')[1],
            ).not.toBeDisabled();
        });
        spectator.click(spectator.queryAll('[wall-presets] button')[1]);
        expect(service.setWallLayout).toHaveBeenLastCalledWith('single', 0);
    });

    it('should clear the windows of the wall that are not locked', async () => {
        spectator.click('[clear-wall]');
        expect(service.unroute).toHaveBeenCalledTimes(1);
        expect(service.unroute).toHaveBeenCalledWith('W1');
    });

    it('should link to the video call only when the room has one', () => {
        expect('[video-call]').not.toExist();
        service.tabs.set([{ controls: 'vidconf-controls' }]);
        spectator.detectChanges();
        expect('[video-call]').toExist();
    });

    it('should show a message when the room has no video walls', () => {
        service.video_walls.set([]);
        spectator.detectChanges();
        expect('video-wall').not.toExist();
        expect(spectator.element).toContainText('APP.CONTROL.VIDEO_WALL_EMPTY');
    });
});
