import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { settingSignal } from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { of } from 'rxjs';
import type { Mock } from 'vitest';

import { Dialog } from '@angular/cdk/dialog';
import {
    CAMERA_SNAPSHOT_TITLE_ID,
    CameraSnapshotModalComponent,
} from '../app/camera-snapshot-modal.component';
import { DashboardsService } from '../app/dashboards/dashboards.service';
import { RemoteSupportComponent } from '../app/remote-support.component';
import { RoomScanDialogComponent } from '../app/room-scan-dialog.component';
import { SupportService } from '../app/support.service';

const room = (over: Record<string, any> = {}) => ({
    id: 'sys-1',
    name: 'alpha',
    display_name: 'Alpha Room',
    zones: ['bld-1'],
    created_at: 0,
    camera_feeds: [] as { name: string; url: string }[],
    ...over,
});

describe('RemoteSupportComponent', () => {
    let spectator: Spectator<RemoteSupportComponent>;
    let region_id: ReturnType<typeof signal<string>>;
    let building_id: any;
    let dashboard_alerts: any;
    let space_list: any;
    let dialog_open: Mock;
    let navigate: Mock;
    let dashboards: Record<string, any>;
    /** Query params the route opens with */
    const query_params: Record<string, string> = {};

    const createComponent = createComponentFactory({
        component: RemoteSupportComponent,
        shallow: true,
        detectChanges: false,
        // Render nothing: these tests exercise the component's signals, computeds
        // and methods, not its (heavy) template with the sidebar + data table.
        overrideComponents: [
            [RemoteSupportComponent, { set: { template: '' } }],
        ],
        providers: [
            MockProvider(DashboardsService, {}),
            MockProvider(SupportService, {}),
            MockProvider(Dialog, {}),
            MockProvider(Router, {}),
            MockProvider(ActivatedRoute, {
                snapshot: { queryParams: query_params },
            } as any),
        ],
    });

    beforeEach(() => {
        region_id = signal('');
        building_id = signal('');
        dashboard_alerts = signal<unknown[]>([]);
        space_list = signal<unknown[]>([]);
        dialog_open = vi.fn();
        navigate = vi.fn();
        for (const key in query_params) delete query_params[key];
        dashboards = {
            region_id,
            building_id,
            dashboard_alerts,
            setDashboard: vi.fn(),
            listenForDashboardAlerts: vi.fn(),
            applyLocationParams: vi.fn(),
            location_query_params: signal({ region: 'all' }),
        };
        spectator = createComponent({
            providers: [
                { provide: DashboardsService, useValue: dashboards },
                { provide: SupportService, useValue: { space_list } },
                { provide: Dialog, useValue: { open: dialog_open } },
                { provide: Router, useValue: { navigate } },
            ],
        });
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    describe('camera snapshot refresh', () => {
        const timestamp = () => spectator.component.snapshot_timestamp();

        beforeEach(() => {
            vi.useFakeTimers();
            settingSignal('snapshot_interval', 10_000).set(10_000);
        });

        it('should refresh every interval, with up to a second of jitter, while hovered', () => {
            spectator.component.setHovering(true);
            TestBed.tick();
            const first = timestamp();
            vi.advanceTimersByTime(9_999);
            expect(timestamp()).toBe(first);
            vi.advanceTimersByTime(1_001);
            expect(timestamp()).not.toBe(first);
        });

        it('should refresh three times less often while not hovered', () => {
            TestBed.tick();
            const first = timestamp();
            vi.advanceTimersByTime(29_999);
            expect(timestamp()).toBe(first);
            vi.advanceTimersByTime(1_001);
            expect(timestamp()).not.toBe(first);
        });
    });

    it('should read the first camera feed url for a space', () => {
        expect(
            spectator.component.cameraSnapshotFeed({
                camera_feeds: [
                    { name: 'Front', url: 'http://one' },
                    { name: 'Rear', url: 'http://two' },
                ],
            }),
        ).toBe('http://one');
        expect(spectator.component.cameraSnapshotFeed({})).toBe('');
    });

    it('should track per-room status, only storing real changes', () => {
        const space = room() as any;
        spectator.component.setStatus(space, 'busy');
        expect(spectator.component.status()['sys-1']).toBe('busy');
        const previous_ref = spectator.component.status();
        spectator.component.setStatus(space, 'busy');
        // unchanged value must not replace the map reference
        expect(spectator.component.status()).toBe(previous_ref);
    });

    it('should show the booking status of each room as text and a colour', () => {
        const status = (id: string) => [
            spectator.component.statusText(id),
            spectator.component.statusChip(id),
        ];
        spectator.component.setStatus(room({ id: 'a' }) as any, 'free');
        spectator.component.setStatus(room({ id: 'b' }) as any, 'busy');
        spectator.component.setStatus(room({ id: 'c' }) as any, 'pending');
        expect(status('a')).toEqual(['Available', 'var(--success)']);
        expect(status('b')).toEqual(['In Use', 'var(--error)']);
        expect(status('c')).toEqual(['Pending', 'var(--warn)']);
        // a room with no status yet
        expect(status('d')).toEqual(['No status', 'var(--base-content)']);
    });

    it('should set and clear the current and next booking for a room', () => {
        const space = room() as any;
        const current = { id: 'evt-1', title: 'Standup' } as any;
        const next = { id: 'evt-2', title: 'Review' } as any;
        spectator.component.setCurrentBooking(space, current);
        spectator.component.setNextBooking(space, next);
        expect(spectator.component.current()['sys-1']).toBe(current);
        expect(spectator.component.next()['sys-1']).toBe(next);
        const before = spectator.component.current();
        const before_next = spectator.component.next();

        spectator.component.setCurrentBooking(space, null);
        expect(spectator.component.current()['sys-1']).toBeUndefined();
        // a new map, so the template sees the booking end
        expect(spectator.component.current()).not.toBe(before);
        expect(spectator.component.next()['sys-1']).toBe(next);

        spectator.component.setNextBooking(space, null);
        expect(spectator.component.next()['sys-1']).toBeUndefined();
        expect(spectator.component.next()).not.toBe(before_next);
    });

    it('should mirror the support service space list into the room list', () => {
        space_list.set([room({ id: 'a' }), room({ id: 'b' })]);
        TestBed.flushEffects();
        expect(spectator.component.room_list().map((r) => r.id)).toEqual([
            'a',
            'b',
        ]);
    });

    it('should scope zone rooms to the selected region or building', () => {
        spectator.component.room_list.set([
            room({ id: 'a', zones: ['rgn-1', 'bld-1'] }),
            room({ id: 'b', zones: ['rgn-1', 'bld-2'] }),
            room({ id: 'c', zones: ['rgn-2', 'bld-3'] }),
        ] as any);
        const ids = () => spectator.component.zone_rooms().map((r) => r.id);
        expect(ids()).toEqual(['a', 'b', 'c']);

        region_id.set('rgn-1');
        expect(ids()).toEqual(['a', 'b']);

        // a building picked narrows the region to it
        building_id.set('bld-2');
        expect(ids()).toEqual(['b']);
    });

    it('should open with the filters and location in the URL, listening for disconnected devices', () => {
        Object.assign(query_params, {
            search: 'board',
            state: 'issues',
            region: 'rgn-1',
        });
        spectator.component.ngOnInit();
        expect(spectator.component.search_term()).toBe('board');
        expect(spectator.component.state()).toBe('issues');
        expect(dashboards.applyLocationParams).toHaveBeenCalledWith(
            query_params,
        );
        // no dashboard, so the alerts are the disconnected devices
        expect(dashboards.setDashboard).toHaveBeenCalledWith('');
        expect(dashboards.listenForDashboardAlerts).toHaveBeenCalledWith(true);
    });

    it('should keep the search, state and location in the URL', async () => {
        spectator.component.ngOnInit();
        spectator.component.search_term.set('board');
        spectator.component.state.set('issues');
        TestBed.tick();
        // the URL changes after the page transition
        await vi.waitFor(() => expect(navigate).toHaveBeenCalled());
        expect(navigate).toHaveBeenLastCalledWith(
            [],
            expect.objectContaining({
                queryParams: {
                    search: 'board',
                    state: 'issues',
                    region: 'all',
                },
                replaceUrl: true,
            }),
        );
    });

    it('should attach matching alerts to each room and de-duplicate them', () => {
        spectator.component.room_list.set([
            room({ id: 'a' }),
            room({ id: 'b' }),
        ] as any);
        dashboard_alerts.set([
            { id: 'al-1', location: 'a', severity: 'critical' },
            { id: 'al-1', location: 'a', severity: 'critical' },
            { id: 'al-2', location: 'b', severity: 'warning' },
        ]);
        const data = spectator.component.room_data();
        expect(data.find((r) => r.id === 'a')?.issues).toHaveLength(2);
        // room_alerts de-duplicates by id across rooms
        expect(spectator.component.room_alerts().map((a) => a.id)).toEqual([
            'al-1',
            'al-2',
        ]);
    });

    it('should filter rooms by the selected state', () => {
        spectator.component.room_list.set([
            room({ id: 'a', name: 'a', display_name: 'A' }),
            room({ id: 'b', name: 'b', display_name: 'B' }),
        ] as any);
        spectator.component.setStatus(room({ id: 'a' }) as any, 'busy');
        spectator.component.setStatus(room({ id: 'b' }) as any, 'free');

        spectator.component.state.set('in_use');
        expect(spectator.component.filtered_rooms().map((r) => r.id)).toEqual([
            'a',
        ]);

        spectator.component.state.set('available');
        expect(spectator.component.filtered_rooms().map((r) => r.id)).toEqual([
            'b',
        ]);
    });

    it('should keep the room list when a status comes in and no state is picked', () => {
        spectator.component.room_list.set([room({ id: 'a' })] as any);
        const rooms = spectator.component.filtered_rooms();
        spectator.component.setStatus(room({ id: 'a' }) as any, 'busy');
        expect(spectator.component.filtered_rooms()).toBe(rooms);
    });

    it('should filter rooms by search term over name and display name', () => {
        spectator.component.room_list.set([
            room({ id: 'a', name: 'boardroom', display_name: 'Boardroom' }),
            room({ id: 'b', name: 'kitchen', display_name: 'Kitchen' }),
        ] as any);
        spectator.component.search_term.set('board');
        expect(spectator.component.filtered_rooms().map((r) => r.id)).toEqual([
            'a',
        ]);
    });

    it('should search rooms that have no display name', () => {
        spectator.component.room_list.set([
            room({ id: 'a', name: 'boardroom', display_name: undefined }),
        ] as any);
        // a term the name misses, so the display name is checked too
        spectator.component.search_term.set('kitchen');
        expect(spectator.component.filtered_rooms()).toEqual([]);
    });

    it('should filter rooms that only have issues when state is `issues`', () => {
        spectator.component.room_list.set([
            room({ id: 'a' }),
            room({ id: 'b' }),
        ] as any);
        dashboard_alerts.set([
            { id: 'al-1', location: 'a', severity: 'warning' },
        ]);
        spectator.component.state.set('issues');
        expect(spectator.component.filtered_rooms().map((r) => r.id)).toEqual([
            'a',
        ]);
    });

    it('shows a critical issue ahead of lower-severity issues in a room', () => {
        spectator.component.room_list.set([room({ id: 'a' })] as any);
        dashboard_alerts.set([
            { id: 'al-1', location: 'a', severity: 'medium' },
            { id: 'al-2', location: 'a', severity: 'critical' },
        ]);

        expect(
            spectator.component
                .room_data()[0]
                .issues.map((issue) => issue.severity),
        ).toEqual(['critical', 'medium']);
    });

    it('should sort alert columns by number of alerts', () => {
        expect(spectator.component.alert_sort([1, 2], [1, 2, 3])).toBe(-1);
        expect(spectator.component.alert_sort([], [1])).toBe(-1);
        expect(spectator.component.alert_sort([1, 2], [1])).toBe(1);
    });

    it('should open the camera snapshot dialog with the room feed data', () => {
        const space = room({
            camera_feeds: [{ name: 'Front', url: 'http://feed' }],
            camera_url: 'http://manage',
            display_name: 'Alpha Room',
        }) as any;
        spectator.component.openCameraSnapshot(space);
        expect(dialog_open).toHaveBeenCalledWith(CameraSnapshotModalComponent, {
            ariaLabelledBy: CAMERA_SNAPSHOT_TITLE_ID,
            data: {
                camera_feeds: [{ name: 'Front', url: 'http://feed' }],
                camera_url: 'http://manage',
                room_name: 'Alpha Room',
            },
        });
    });

    it('should show the controls of the room that the scan finds', async () => {
        const space = room();
        dialog_open.mockReturnValue({ closed: of(space) });
        const show = vi
            .spyOn(spectator.component.links, 'show')
            .mockResolvedValue();
        await spectator.component.scanRoomCode();
        expect(dialog_open).toHaveBeenCalledWith(RoomScanDialogComponent);
        expect(show).toHaveBeenCalledWith(
            spectator.component.links.controlUrl(space as any),
            'Alpha Room',
        );
    });

    it('should show nothing when the scan is closed', async () => {
        dialog_open.mockReturnValue({ closed: of(undefined) });
        const show = vi.spyOn(spectator.component.links, 'show');
        await spectator.component.scanRoomCode();
        expect(show).not.toHaveBeenCalled();
    });
});
