import { HashMap } from '@placeos/common';
import { registerMockEndpoint } from '@placeos/ts-client/compat';

import { registerMockAlerts } from '../lib/api/alerts.mock';
import { endpoint } from './endpoints';

vi.mock('@placeos/ts-client/compat');

const BASE = '/api/engine/v2';

describe('registerMockAlerts', () => {
    beforeEach(() => {
        vi.mocked(registerMockEndpoint).mockClear();
        registerMockAlerts();
    });

    // Write requests save the alerts to the mock session
    afterEach(() => localStorage.clear());

    it('should list only the alerts of the dashboard asked for', () => {
        const other = endpoint<HashMap>(
            'POST',
            `${BASE}/alert_dashboards`,
        )({
            body: { name: 'Other' },
        });
        const added = endpoint<HashMap>(
            'POST',
            `${BASE}/alerts`,
        )({
            body: { name: 'Other alert', alert_dashboard_id: other.id },
        });
        const ids = (alerts: HashMap[]) => alerts.map((alert) => alert.id);

        expect(
            ids(
                endpoint<HashMap[]>(
                    'GET',
                    `${BASE}/alerts`,
                )({
                    query_params: { alert_dashboard_id: other.id },
                }),
            ),
        ).toEqual([added.id]);
        expect(
            ids(
                endpoint<HashMap[]>(
                    'GET',
                    `${BASE}/alert_dashboards/:id/alerts`,
                )({
                    route_params: { id: other.id },
                }),
            ),
        ).toEqual([added.id]);
        expect(ids(endpoint<HashMap[]>('GET', `${BASE}/alerts`)())).toEqual([
            'alert-offline',
            'alert-occupancy',
            added.id,
        ]);
    });
});
