import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockDirective } from 'ng-mocks';

import {
    ControlStateService,
    RoomInput,
} from '../../app/control-state.service';
import { ZoomDirection } from '../../app/ui/camera-commands';
import { CameraTooltipComponent } from '../../app/ui/camera-tooltip.component';
import {
    JoystickComponent,
    JoystickPan,
    JoystickTilt,
} from '../../app/ui/joystick.component';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    BindingDirective,
    CustomTooltipData,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
} from '@placeos/components';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';

describe('CameraTooltipComponent', () => {
    let spectator: Spectator<CameraTooltipComponent>;
    const available_cameras = signal<unknown[]>([]);
    const selected_camera = signal<string | null>(null);
    const createComponent = createComponentFactory({
        component: CameraTooltipComponent,
        declarations: [
            MockDirective(BindingDirective),
            MockComponent(JoystickComponent),
            MockComponent(IconComponent),
        ],
        providers: [
            {
                provide: ControlStateService,
                useValue: {
                    id: 'sys-1',
                    available_cameras,
                    selected_camera,
                },
            },
            {
                provide: CustomTooltipData,
                useValue: { close: vi.fn() },
            },
        ],
        imports: [
            MockComponent(SelectComponent),
            MockComponent(OptionComponent),
            MockComponent(FormFieldComponent),
            FormsModule,
            CdkMenu,
            CdkMenuItem,
            CdkMenuTrigger,
        ],
    });

    let place: TestPlaceClient;

    /** Answer the module calls and return the spy of the calls */
    const mockExecute = () => {
        const execute = vi.fn(async () => null);
        place.useExecute(execute);
        return execute;
    };

    beforeEach(() => {
        available_cameras.set([]);
        selected_camera.set(null);
        place = startTestPlaceClient();
        spectator = createComponent();
    });

    it('should require a camera selection when selected_camera is null', () => {
        available_cameras.set([
            { id: 'cam1', name: 'Camera 1', mod: 'Camera_1' },
            { id: 'cam2', name: 'Camera 2', mod: 'Camera_2' },
        ]);
        spectator.detectChanges();
        expect(spectator.component.active_camera()).toBeUndefined();
    });

    it('should stop before moving so a released axis does not keep moving', async () => {
        const execute = mockExecute();
        spectator.component.active_camera.set({
            id: 'cam1',
            name: 'Camera 1',
            mod: 'Camera_1',
        } as RoomInput);
        spectator.component.pan = JoystickPan.Stop;
        spectator.component.tilt = JoystickTilt.Up;
        spectator.component.moveCamera();
        await new Promise((r) => setTimeout(r, 70));
        expect(execute.mock.calls).toEqual([
            ['stop', []],
            ['tilt', [JoystickTilt.Up]],
        ]);
    });

    it('should zoom while the zoom button is held', async () => {
        const execute = mockExecute();
        available_cameras.set([
            { id: 'cam1', name: 'Camera 1', mod: 'Camera_1' },
        ]);
        selected_camera.set('cam1');
        spectator.detectChanges();
        spectator.dispatchFakeEvent('button[zoom-in]', 'pointerdown');
        expect(execute).toHaveBeenCalledWith('zoom', [ZoomDirection.In]);
        spectator.dispatchFakeEvent('button[zoom-in]', 'pointerup');
        await new Promise((r) => setTimeout(r, 70));
        expect(execute).toHaveBeenLastCalledWith('zoom', [ZoomDirection.Stop]);
    });

    it('should highlight the last recalled preset', () => {
        mockExecute();
        available_cameras.set([
            { id: 'cam1', name: 'Camera 1', mod: 'Camera_1' },
        ]);
        selected_camera.set('cam1');
        spectator.component.presets.set(['Wide', 'Desk']);
        spectator.detectChanges();
        expect('button[preset].inverse').toHaveLength(2);
        spectator.component.recallPreset('Desk');
        spectator.detectChanges();
        expect('button[preset]:not(.inverse)').toHaveText('Desk');
    });

    it('should delete a preset of the active camera, but not the last one', () => {
        const execute = mockExecute();
        available_cameras.set([
            { id: 'cam1', name: 'Camera 1', mod: 'Camera_1' },
        ]);
        selected_camera.set('cam1');
        spectator.component.presets.set(['Wide']);
        spectator.detectChanges();
        expect('button[preset] + button').not.toExist();

        spectator.component.presets.set(['Wide', 'Desk']);
        spectator.detectChanges();
        spectator.click(spectator.queryAll('button[preset] + button')[1]);
        expect(place.modules()).toEqual(['sys-1|System_1']);
        expect(execute).toHaveBeenCalledWith('remove_preset', ['Desk', 'cam1']);
    });

    it('should show no presets when the camera index has no presets', () => {
        available_cameras.set([
            { id: 'cam1', name: 'Camera 1', mod: 'VidConf_1', index: '2' },
        ]);
        selected_camera.set('cam1');
        spectator.detectChanges();
        const binding = spectator.query(BindingDirective);
        binding?.modelChange.emit({ '1': ['Wide'] });
        spectator.detectChanges();
        expect(spectator.component.presets()).toEqual([]);
        expect('button[preset]').not.toExist();
        binding?.modelChange.emit({ '2': ['Desk'] });
        spectator.detectChanges();
        expect('button[preset]').toHaveText('Desk');
    });

    it('should clear the recalled preset when another control changes camera', () => {
        mockExecute();
        available_cameras.set([
            { id: 'cam1', name: 'Camera 1', mod: 'Camera_1' },
            { id: 'cam2', name: 'Camera 2', mod: 'Camera_2' },
        ]);
        selected_camera.set('cam1');
        spectator.detectChanges();
        spectator.component.recallPreset('Desk');
        selected_camera.set('cam2');
        spectator.detectChanges();
        expect(spectator.component.preset()).toBe('');
    });
});
