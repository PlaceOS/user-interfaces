import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { OrganisationService, SettingsService } from '@placeos/common';
import { mockComponent, mockDirective } from '@placeos/common/tests';
import { MockProvider } from 'ng-mocks';
import {
    ControlStateService,
    RoomInput,
    SystemState,
} from '../app/control-state.service';

import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    AuthenticatedImageDirective,
    CustomTooltipComponent,
    IconComponent,
} from '@placeos/components';
import { TopbarHeaderComponent } from '../app/topbar-header.component';
import { ActionModalComponent } from '../app/ui/action-modal.component';
import { PowerTooltipComponent } from '../app/ui/power-tooltip.component';
import { VideoCallStateService } from '../app/video-call/video-call-state.service';

describe('TopbarHeaderComponent', () => {
    let spectator: Spectator<TopbarHeaderComponent>;
    let can_change_room = true;
    const dialog_close = vi.fn();
    const system = signal<SystemState>({});
    const microphones = signal<unknown[]>([]);
    const camera_list = signal<Partial<RoomInput>[]>([]);
    const join_modes = signal<Record<string, { name: string }>>({});
    const joined = signal<{ room_ids: string[] } | null>(null);
    const hide_join_button = signal(false);
    const join_status = signal<[boolean, boolean]>([false, false]);
    const speaker_track = signal<boolean | null>(null);
    const lighting_scenes = signal<unknown[]>([]);
    const lighting_levels = signal<unknown[] | undefined>(undefined);
    const help_items = signal<unknown[] | null>(null);
    const createComponent = createComponentFactory({
        component: TopbarHeaderComponent,
        declarations: [
            mockComponent(IconComponent),
            mockComponent(CustomTooltipComponent),
            mockDirective(AuthenticatedImageDirective),
        ],
        providers: [
            MockProvider(SettingsService, { get: vi.fn(), theme: 'light' }),
            MockProvider(OrganisationService, {
                active_building: signal({} as any),
            }),
            MockProvider(ControlStateService, {
                system,
                mic_list: signal([]),
                microphones,
                camera_list,
                lights: signal([]),
                blinds: signal([]),
                lighting_scenes,
                lighting_levels,
                joined,
                join_modes,
                join_status,
                hide_join_button,
                help_items,
                room_accessories: signal([]),
                powerOff: vi.fn(),
                changeRoom: vi.fn(),
                canChangeRoom: vi.fn(() => can_change_room),
            } as any),
            MockProvider(Dialog, {
                open: vi.fn(() => ({ close: dialog_close })) as any,
            }),
            MockProvider(VideoCallStateService, {
                call: signal(null),
                connected: signal(null),
                speaker_track,
            }),
        ],
        imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger],
    });

    beforeEach(() => {
        can_change_room = true;
        system.set({});
        microphones.set([]);
        camera_list.set([]);
        join_modes.set({});
        joined.set(null);
        hide_join_button.set(false);
        join_status.set([false, false]);
        speaker_track.set(null);
        lighting_scenes.set([]);
        lighting_levels.set(undefined);
        help_items.set(null);
        vi.clearAllMocks();
        vi.useFakeTimers();
    });

    afterEach(() => vi.useRealTimers());

    it('should open change room after holding the logo', () => {
        spectator = createComponent();
        spectator.component.startHold();
        vi.advanceTimersByTime(3000);
        expect(
            spectator.inject(ControlStateService).changeRoom,
        ).toHaveBeenCalled();
    });

    it('should not change room when the logo is released early', () => {
        spectator = createComponent();
        spectator.component.startHold();
        vi.advanceTimersByTime(2000);
        spectator.component.cancelHold();
        vi.advanceTimersByTime(2000);
        expect(
            spectator.inject(ControlStateService).changeRoom,
        ).not.toHaveBeenCalled();
    });

    it('should show each action only when the room supports it', () => {
        spectator = createComponent();
        const action = (id: string) =>
            spectator.component.action_list().find((_) => _.id === id);
        expect(action('phone').show).toBe(false);
        expect(action('join').show).toBe(false);
        expect(action('camera').show).toBe(false);
        expect(action('mics').show).toBe(false);

        system.set({ dial_bindings: {}, ringing: true });
        join_modes.set({ a: { name: 'A' }, b: { name: 'B' } });
        joined.set({ room_ids: ['r1', 'r2'] });
        camera_list.set([{ id: 'cam-1' }]);
        microphones.set([{ name: 'Lectern' }]);
        expect(action('phone')).toMatchObject({ show: true, enabled: true });
        expect(action('join')).toMatchObject({ show: true, enabled: true });
        expect(action('camera').show).toBe(true);
        expect(action('mics').show).toBe(true);

        // The codec moves the camera itself while speaker tracking
        speaker_track.set(true);
        hide_join_button.set(true);
        expect(action('camera').show).toBe(false);
        expect(action('join').show).toBe(false);
    });

    it('should not change room on a fixed device', () => {
        can_change_room = false;
        spectator = createComponent();
        spectator.component.startHold();
        vi.advanceTimersByTime(3000);
        expect(
            spectator.inject(ControlStateService).changeRoom,
        ).not.toHaveBeenCalled();
    });

    it('should show the lighting and help actions when the room has them', () => {
        spectator = createComponent();
        const shown = (id: string) =>
            spectator.component.action_list().find((_) => _.id === id).show;
        expect(shown('lighting_scenes')).toBe(false);
        expect(shown('lighting_levels')).toBe(false);
        expect(shown('help')).toBe(false);

        lighting_scenes.set([{ id: 1, name: 'Bright' }]);
        lighting_levels.set([]);
        help_items.set([{ id: 'wifi' }]);
        expect(shown('lighting_scenes')).toBe(true);
        expect(shown('lighting_levels')).toBe(true);
        expect(shown('help')).toBe(true);
    });

    it('should open a popup action in a fullscreen dialog', () => {
        spectator = createComponent();
        spectator.component.openAction({ id: 'power', name: 'Power' });
        expect(spectator.inject(Dialog).open).toHaveBeenCalledWith(
            ActionModalComponent,
            expect.objectContaining({
                panelClass: 'fullscreen-dialog',
                ariaLabelledBy: 'action-modal-title',
                data: { title: 'Power', component: PowerTooltipComponent },
            }),
        );
    });

    it('should run a direct action without a dialog', () => {
        spectator = createComponent();
        const action = vi.fn();
        spectator.component.openAction({ id: 'help', name: 'Help', action });
        expect(action).toHaveBeenCalled();
        expect(spectator.inject(Dialog).open).not.toHaveBeenCalled();
    });

    it('should close the action dialog with the topbar', () => {
        spectator = createComponent();
        spectator.component.openAction({ id: 'power', name: 'Power' });
        spectator.fixture.destroy();
        expect(dialog_close).toHaveBeenCalled();
    });

    it('should only offer join and power on a locked secondary room', () => {
        system.set({ dial_bindings: {} });
        join_modes.set({ a: { name: 'A' }, b: { name: 'B' } });
        join_status.set([true, true]);
        spectator = createComponent();
        /** Stack level of an action. 99 shows it above the lockout overlay */
        const level = (id: string) =>
            spectator.query(`button[type="${id}"]`).parentElement.style.zIndex;
        /** Actions in the phone menu */
        const menuItems = () =>
            spectator
                .queryAll('[cdkMenuItem]', { root: true })
                .map((_) => _.getAttribute('type'));
        const trigger = () =>
            spectator.query<HTMLElement>('button[aria-haspopup]');
        expect(level('join')).toBe('');
        expect(trigger().style.zIndex).toBe('');
        spectator.click(trigger());
        expect(menuItems()).toEqual(['phone', 'join', 'power']);
        spectator.click(trigger());

        join_status.set([false, true]);
        spectator.detectChanges();
        expect(level('join')).toBe('99');
        expect(level('power')).toBe('99');
        expect(level('phone')).toBe('');
        expect(trigger().style.zIndex).toBe('99');
        spectator.click(trigger());
        expect(menuItems()).toEqual(['join', 'power']);
    });
});
