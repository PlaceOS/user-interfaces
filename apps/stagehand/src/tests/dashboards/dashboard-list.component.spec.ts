import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';

import { mockData } from '@placeos/common/tests';
import { IconComponent, SimpleTableComponent } from '@placeos/components';
import { AlertDashboard } from '@placeos/ts-client';
import { DashboardListComponent } from '../../app/dashboards/dashboard-list.component';
import { DashboardsService } from '../../app/dashboards/dashboards.service';

describe('DashboardListComponent', () => {
    let spectator: SpectatorRouting<DashboardListComponent>;
    let service: any;

    const create_component = createRoutingFactory({
        component: DashboardListComponent,
        shallow: true,
        declarations: [
            MockComponent(SimpleTableComponent),
            MockComponent(IconComponent),
        ],
        providers: [MockProvider(DashboardsService)],
    });

    function build() {
        spectator = create_component({
            providers: [MockProvider(DashboardsService, service)],
        });
        return spectator;
    }

    beforeEach(() => {
        service = {
            dashboard_list: signal([
                { id: 'dash-1', name: 'Lobby', enabled: true },
                { id: 'dash-2', name: 'Cafe', enabled: false },
            ]),
            dashboard_alert_map: signal<Record<string, unknown[]>>({}),
            loading: signal<string[]>([]),
            loadDashboards: vi.fn(),
            loadDashboardAlerts: vi.fn().mockResolvedValue(undefined),
            removeDashboard: vi.fn(),
            removeDashboardAlert: vi.fn(),
        };
    });

    it('should load the dashboards on init', () => {
        build();

        expect(service.loadDashboards).toHaveBeenCalled();
    });

    it('should feed the dashboard list into the table', () => {
        build();
        const table = spectator.query(SimpleTableComponent);

        expect(table.data).toEqual(service.dashboard_list());
    });

    it('should expand a dashboard row and load its alerts when toggled open', async () => {
        build();

        await spectator.component.toggleChildren({ id: 'dash-1' } as any);

        expect(service.loadDashboardAlerts).toHaveBeenCalledWith('dash-1');
        expect(spectator.component.show_children()).toEqual({ 'dash-1': true });
    });

    it('should close the open row when another one opens', async () => {
        build();
        spectator.component.show_children.set({ 'dash-1': true });

        await spectator.component.toggleChildren(
            mockData(AlertDashboard, { id: 'dash-2' }),
        );

        expect(spectator.component.show_children()).toEqual({ 'dash-2': true });
    });

    it('should collapse an already-open dashboard row without reloading alerts', async () => {
        build();
        spectator.component.show_children.set({ 'dash-1': true });

        await spectator.component.toggleChildren({ id: 'dash-1' } as any);

        expect(service.loadDashboardAlerts).not.toHaveBeenCalled();
        expect(spectator.component.show_children()).toEqual({
            'dash-1': false,
        });
    });

    it('should load the alerts before the row expander opens a dashboard', async () => {
        let finish_load: () => void = () => undefined;
        service.loadDashboardAlerts.mockReturnValue(
            new Promise<void>((resolve) => (finish_load = resolve)),
        );
        build();

        spectator.component.onExpand({ 'dash-2': true });

        expect(service.loadDashboardAlerts).toHaveBeenCalledWith('dash-2');
        expect(spectator.component.show_children()).toEqual({});
        finish_load();
        await vi.waitFor(() =>
            expect(spectator.component.show_children()).toEqual({
                'dash-2': true,
            }),
        );
    });

    it('should show the progress bar only while loading', () => {
        build();
        expect(spectator.query('app-progress-bar')?.classList).toContain(
            'opacity-0',
        );

        service.loading.set(['DASHBOARD_LIST']);
        spectator.detectChanges();

        expect(spectator.query('app-progress-bar')?.classList).not.toContain(
            'opacity-0',
        );
    });
});
