import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { IconComponent, SimpleTableComponent } from '@placeos/components';
import { systems } from '@placeos/ts-client';
import { fromV1Mock } from '@placeos/ts-client/compat';
import { MockComponent, MockProvider } from 'ng-mocks';
import type { Mock } from 'vitest';

import { AlertsComponent } from '../app/alerts.component';
import type { Alert } from '../app/dashboards/broker-alerts';
import { DashboardsService } from '../app/dashboards/dashboards.service';
import { StagehandPageComponent } from '../app/ui/stagehand-page.component';

vi.mock('@placeos/ts-client', { spy: true });

const make_alert = (overrides: Record<string, unknown> = {}) => ({
    id: 'a-1',
    severity: 'critical',
    type: 'display',
    location: 'sys-1',
    device: '',
    subject: 'Issue',
    body: 'Body',
    status: 'open',
    timestamp: 0,
    ...overrides,
});

describe('AlertsComponent', () => {
    let spectator: Spectator<AlertsComponent>;
    let dashboard_alerts: ReturnType<typeof signal<unknown[]>>;
    let dashboard_list: ReturnType<typeof signal<unknown[]>>;
    let region_id: ReturnType<typeof signal<string>>;
    let building_id: ReturnType<typeof signal<string>>;
    let router: { navigate: Mock };
    let route: unknown;
    let dashboards_service: any;

    const create_component = createComponentFactory({
        component: AlertsComponent,
        detectChanges: false,
        declarations: [
            MockComponent(StagehandPageComponent),
            MockComponent(IconComponent),
        ],
    });

    const build = (query_params: Record<string, string> = {}, id = null) => {
        vi.mocked(systems.show).mockImplementation(
            fromV1Mock(() => Promise.resolve(null), ['sys_id', '...']),
        );
        dashboard_alerts = signal<unknown[]>([]);
        dashboard_list = signal<unknown[]>([]);
        region_id = signal('');
        building_id = signal('');
        router = { navigate: vi.fn() };
        route = {
            snapshot: {
                queryParams: query_params,
                paramMap: { get: vi.fn(() => id) },
            },
        };
        dashboards_service = {
            dashboard_alerts,
            broker_down: signal(false),
            dashboard_list,
            region_id,
            building_id,
            loadDashboards: vi.fn(),
            setDashboard: vi.fn(() => Promise.resolve()),
            listenForDashboardAlerts: vi.fn(),
            applyLocationParams: vi.fn(),
            location_query_params: signal({ region: 'all' }),
        };
        return create_component({
            providers: [
                { provide: Router, useValue: router },
                { provide: ActivatedRoute, useValue: route },
                MockProvider(DashboardsService, dashboards_service),
            ],
        });
    };

    it('should count alerts by severity and status', () => {
        spectator = build();
        dashboard_alerts.set([
            make_alert({ id: '1', severity: 'critical', status: 'open' }),
            make_alert({ id: '2', severity: 'high', status: 'open' }),
            make_alert({ id: '3', severity: 'medium', status: 'closed' }),
            make_alert({ id: '4', severity: 'low', status: 'open' }),
        ]);
        expect(spectator.component.critical_alerts()).toBe(1);
        expect(spectator.component.warning_alerts()).toBe(1);
        expect(spectator.component.open_alerts()).toBe(3);
    });

    it('should filter the alert list by severity, device type and status', () => {
        spectator = build();
        dashboard_alerts.set([
            make_alert({
                id: '1',
                severity: 'critical',
                type: 'display',
                status: 'open',
            }),
            make_alert({
                id: '2',
                severity: 'high',
                type: 'audio',
                status: 'closed',
            }),
            make_alert({
                id: '3',
                severity: 'critical',
                type: 'audio',
                status: 'open',
            }),
        ]);

        spectator.component.severity.set('critical');
        expect(spectator.component.filtered_alerts().map((a) => a.id)).toEqual([
            '1',
            '3',
        ]);

        spectator.component.device_type.set('audio');
        expect(spectator.component.filtered_alerts().map((a) => a.id)).toEqual([
            '3',
        ]);

        spectator.component.severity.set('');
        spectator.component.device_type.set('');
        spectator.component.status.set('closed');
        expect(spectator.component.filtered_alerts().map((a) => a.id)).toEqual([
            '2',
        ]);
    });

    it('sorts issues by subject, devices by name and severity by rank', () => {
        spectator = build();
        dashboard_alerts.set([
            make_alert({
                id: '1',
                subject: 'Warm',
                device: 'Amp',
                severity: 'high',
            }),
            make_alert({
                id: '2',
                subject: 'Audio',
                device: 'Zoom',
                severity: 'low',
            }),
            make_alert({
                id: '3',
                subject: 'Offline',
                device: 'Mic',
                severity: 'critical',
            }),
        ]);
        spectator.detectChanges();
        const table = spectator.query(SimpleTableComponent<Alert>);
        const subjects = () => table.data_view().map((row) => row.subject);

        spectator.click('#column-subject button');
        expect(subjects()).toEqual(['Audio', 'Offline', 'Warm']);
        spectator.click('#column-device button');
        expect(subjects()).toEqual(['Warm', 'Offline', 'Audio']);
        spectator.click('#column-severity button');
        expect(subjects()).toEqual(['Audio', 'Warm', 'Offline']);
    });

    it('should show the loading state until the first alert arrives', () => {
        spectator = build();
        // waiting for first alert and empty list -> loading
        expect(spectator.component.show_alert_list_loading()).toBe(true);
        dashboard_alerts.set([make_alert()]);
        expect(spectator.component.show_alert_list_loading()).toBe(false);
    });

    it('updates the location sort when system names arrive', async () => {
        spectator = build();
        vi.mocked(systems.show).mockImplementation(
            fromV1Mock(
                (id: string) =>
                    Promise.resolve(
                        id === 'sys-1'
                            ? { id, name: 'room-1', display_name: 'Studio' }
                            : { id, name: 'room-2' },
                    ),
                ['sys_id', '...'],
            ),
        );
        dashboard_alerts.set([
            make_alert({ location: 'sys-1' }),
            make_alert({ id: 'a-2', location: 'sys-2' }),
        ]);
        expect(spectator.component.locationName('sys-1')).toBe('');
        spectator.detectChanges();
        spectator.click('#column-location button');
        const table = spectator.query(SimpleTableComponent<Alert>);
        expect(table.data_view()[0].location).toBe('sys-1');
        await vi.waitFor(() =>
            expect(spectator.component.locationName('sys-1')).toBe('Studio'),
        );
        expect(spectator.component.locationName('sys-2')).toBe('room-2');
        expect(table.data_view()[0].location).toBe('sys-2');
    });

    it('should link each alert to the control page of its system', async () => {
        spectator = build();
        vi.mocked(systems.show).mockImplementation(
            fromV1Mock(
                (id: string) =>
                    Promise.resolve(
                        id === 'sys-1'
                            ? {
                                  id,
                                  name: 'room-1',
                                  support_url: '/panel/#/sys-1',
                              }
                            : { id, name: 'room-2' },
                    ),
                ['sys_id', '...'],
            ),
        );
        dashboard_alerts.set([
            make_alert({ location: 'sys-1' }),
            make_alert({ id: 'a-2', location: 'sys-2' }),
        ]);
        TestBed.tick();
        await vi.waitFor(() =>
            expect(spectator.component.alertRoom('sys-1')).toEqual({
                id: 'sys-1',
                support_url: '/panel/#/sys-1',
            }),
        );
        expect(spectator.component.alertRoom('sys-2')).toEqual({
            id: 'sys-2',
            support_url: undefined,
        });
    });

    it('should ask for each location name once', async () => {
        spectator = build();
        vi.mocked(systems.show).mockClear();
        dashboard_alerts.set([make_alert()]);
        TestBed.tick();
        dashboard_alerts.set([make_alert(), make_alert({ id: 'a-2' })]);
        TestBed.tick();
        await Promise.resolve();
        dashboard_alerts.set([make_alert()]);
        TestBed.tick();
        expect(systems.show).toHaveBeenCalledTimes(1);
    });

    it('should load the filters and location from the query parameters on init', () => {
        const params = {
            search: 'projector',
            severity: 'critical',
            device_type: 'display',
            status: 'open',
            region: 'region-1',
            building: 'building-1',
        };
        spectator = build(params);
        spectator.component.ngOnInit();
        expect(spectator.component.search()).toBe('projector');
        expect(spectator.component.severity()).toBe('critical');
        expect(spectator.component.device_type()).toBe('display');
        expect(spectator.component.status()).toBe('open');
        expect(dashboards_service.applyLocationParams).toHaveBeenCalledWith(
            params,
        );
        expect(dashboards_service.loadDashboards).toHaveBeenCalled();
    });

    it('should keep the filters and location in the URL', async () => {
        spectator = build({ search: 'projector' });
        // the first tick runs ngOnInit
        TestBed.tick();
        spectator.component.severity.set('critical');
        TestBed.tick();
        // the URL changes after the page transition
        await vi.waitFor(() => expect(router.navigate).toHaveBeenCalled());
        expect(router.navigate).toHaveBeenLastCalledWith([], {
            relativeTo: route,
            queryParams: {
                search: 'projector',
                severity: 'critical',
                device_type: undefined,
                status: undefined,
                region: 'all',
            },
            replaceUrl: true,
        });
    });

    it('should open on the dashboard in the route and listen for its alerts', async () => {
        vi.useFakeTimers();
        spectator = build({}, 'dash-3');
        spectator.component.ngOnInit();
        await vi.advanceTimersByTimeAsync(300);

        expect(dashboards_service.setDashboard).toHaveBeenCalledTimes(1);
        expect(dashboards_service.setDashboard).toHaveBeenCalledWith('dash-3');
        expect(spectator.component.dashboard()).toBe('dash-3');
        expect(
            dashboards_service.listenForDashboardAlerts,
        ).toHaveBeenCalledWith(true);
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    it('should open on the disconnected devices when the route has no dashboard', async () => {
        vi.useFakeTimers();
        spectator = build();
        spectator.component.ngOnInit();
        await vi.advanceTimersByTimeAsync(300);

        expect(dashboards_service.setDashboard).toHaveBeenCalledTimes(1);
        expect(dashboards_service.setDashboard).toHaveBeenCalledWith('');
        expect(
            dashboards_service.listenForDashboardAlerts,
        ).toHaveBeenCalledWith(true);
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    it('should stop showing the loading state when no alert arrives in 15 seconds', async () => {
        vi.useFakeTimers();
        spectator = build();
        spectator.component.ngOnInit();
        await vi.advanceTimersByTimeAsync(300);
        await vi.advanceTimersByTimeAsync(14_999);
        expect(spectator.component.show_alert_list_loading()).toBe(true);

        await vi.advanceTimersByTimeAsync(1);
        expect(spectator.component.show_alert_list_loading()).toBe(false);
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    it('should navigate to the selected dashboard, keeping the filters, then show its alerts', async () => {
        vi.useFakeTimers();
        spectator = build();
        spectator.component.setDashboard('dash-9');
        await vi.advanceTimersByTimeAsync(99);
        expect(router.navigate).not.toHaveBeenCalledWith(
            ['/alerts', 'dash-9'],
            expect.anything(),
        );

        await vi.advanceTimersByTimeAsync(1);
        expect(router.navigate).toHaveBeenCalledWith(['/alerts', 'dash-9'], {
            queryParamsHandling: 'preserve',
        });
        // listen only once the dashboard has loaded
        let loaded = () => {};
        dashboards_service.setDashboard.mockImplementation(
            () => new Promise<void>((resolve) => (loaded = resolve)),
        );
        await vi.advanceTimersByTimeAsync(300);
        expect(dashboards_service.setDashboard).toHaveBeenCalledWith('dash-9');
        expect(
            dashboards_service.listenForDashboardAlerts,
        ).not.toHaveBeenCalled();

        loaded();
        await vi.advanceTimersByTimeAsync(0);
        expect(spectator.component.dashboard()).toBe('dash-9');
        expect(
            dashboards_service.listenForDashboardAlerts,
        ).toHaveBeenCalledWith(true);
        vi.clearAllTimers();
        vi.useRealTimers();
    });
});
