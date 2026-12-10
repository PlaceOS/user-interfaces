import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { mockComponent } from '@placeos/common/tests';
import { MockPipe } from 'ng-mocks';

import { clearToasts, toasts } from '@placeos/common';
import { IconComponent, TranslatePipe } from '@placeos/components';
import { ControlStateService } from '../../app/control-state.service';
import { VideoWallComponent } from '../../app/video-wall/video-wall.component';

const WALL = {
    name: 'Main',
    width: 3840,
    height: 2160,
    windows: {
        Wall1: { top: 0, left: 0, width: 1920, height: 2160 },
        Wall2: { top: 0, left: 1920, width: 1920, height: 1080 },
        Wall3: { top: 1080, left: 1920, width: 1920, height: 1080 },
    },
};

describe('VideoWallComponent', () => {
    let spectator: Spectator<VideoWallComponent>;
    let service: any;
    /** Size callback of the resize observer of the wall space */
    let resize: (entries: unknown[]) => void;
    const createComponent = createComponentFactory({
        component: VideoWallComponent,
        declarations: [
            mockComponent(IconComponent),
            MockPipe(TranslatePipe, (v) => v),
        ],
        providers: [
            {
                provide: ControlStateService,
                useFactory: () => ({
                    output_data: signal([
                        { id: 'Wall1', name: 'Left', source: 'PC1' },
                        { id: 'Wall2', name: 'Top right' },
                        { id: 'Wall3', name: 'Bottom right', locked: true },
                    ]),
                    available_inputs: signal([
                        { id: 'PC1', name: 'PC 1', type: 'PC' },
                    ]),
                    active_output: signal(''),
                    audio_following: signal(undefined),
                    setOutput: vi.fn(),
                    unroute: vi.fn(async () => undefined),
                    followAudio: vi.fn(),
                }),
            },
        ],
    });

    beforeEach(() => {
        vi.stubGlobal(
            'ResizeObserver',
            class {
                constructor(callback: (entries: unknown[]) => void) {
                    resize = callback;
                }
                observe() {}
                disconnect() {}
            },
        );
        vi.clearAllMocks();
        clearToasts();
        spectator = createComponent({ props: { wall: WALL } });
        service = spectator.inject(ControlStateService);
        resize([{ contentRect: { width: 800, height: 900 } }]);
        spectator.detectChanges();
    });

    afterEach(() => vi.unstubAllGlobals());

    it('should fit the wall to the space and keep its aspect ratio', () => {
        const wall = spectator.query<HTMLElement>('[wall]');
        expect(wall.style.width).toBe('800px');
        expect(wall.style.height).toBe('450px');
    });

    it('should place each window and show its source', () => {
        const windows = spectator.queryAll('[wall-window]');
        expect(windows).toHaveLength(3);
        expect(windows[0]).toContainText('PC 1');
        expect(windows[0].querySelector('.sr-only')).toHaveText('Left:');
        expect(windows[1]).toContainText('APP.CONTROL.VIDEO_WALL_TAP');
        expect(windows[1]).toHaveClass('border-dashed');
        const frame = windows[1].closest<HTMLElement>('.absolute.p-1');
        expect(frame.style.left).toBe('50%');
        expect(frame.style.width).toBe('50%');
        expect(frame.style.height).toBe('50%');
    });

    it('should route the selected input to a tapped window', () => {
        spectator.click(spectator.queryAll('[wall-window]')[1]);
        expect(service.setOutput).toHaveBeenCalledWith('Wall2');
    });

    it('should show an error when the route of a tapped window fails', async () => {
        service.setOutput.mockRejectedValueOnce({ msg: 'offline' });
        spectator.click(spectator.queryAll('[wall-window]')[1]);
        await vi.waitFor(() =>
            expect(toasts()).toContainEqual(
                expect.objectContaining({ type: 'error' }),
            ),
        );
    });

    it('should not route to a locked window', () => {
        expect(spectator.queryAll('[wall-window]')[2]).toBeDisabled();
    });

    it('should clear a window that shows a source', () => {
        expect(spectator.queryAll('[clear]')).toHaveLength(1);
        spectator.click('[clear]');
        expect(service.unroute).toHaveBeenCalledWith('Wall1');
        expect(service.setOutput).not.toHaveBeenCalled();
    });

    it('should show audio buttons only when the room can follow audio', () => {
        expect('[audio]').not.toExist();
        service.audio_following.set('Wall1');
        spectator.detectChanges();
        expect('[audio]').toHaveAttribute('aria-pressed', 'true');
        expect(spectator.queryAll('[wall-window]')[0]).toHaveClass(
            'border-primary!',
        );
        spectator.click('[audio]');
        expect(service.followAudio).toHaveBeenCalledWith('Wall1');
    });

    it('should highlight a window that waits for an input', () => {
        service.active_output.set('Wall2');
        spectator.detectChanges();
        expect(spectator.queryAll('[wall-window]')[1]).toHaveClass(
            'border-primary!',
        );
    });
});
