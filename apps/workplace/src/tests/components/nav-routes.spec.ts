import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { setCurrentUser, settingSignal, StaffUser } from '@placeos/common';
import { PaymentsService } from '@placeos/payments';
import { MockProvider } from 'ng-mocks';

import { navRoutes } from '../../app/components/nav-routes';

describe('navRoutes', () => {
    const features = settingSignal<string[]>('features', []);
    const feature_groups = settingSignal<Record<string, string[]>>(
        'feature_groups',
        {},
    );
    const menu_embeds = settingSignal<unknown[]>('menu_embeds', []);
    const payments_enabled = signal(false);

    /** Links that the current user can see */
    function visibleRoutes() {
        TestBed.configureTestingModule({
            providers: [
                MockProvider(PaymentsService, { is_enabled: payments_enabled }),
            ],
        });
        return TestBed.runInInjectionContext(() => navRoutes()).visible_routes;
    }

    const ids = (routes: ReturnType<typeof visibleRoutes>) =>
        routes().map((route) => route.id);

    beforeEach(() => {
        features.set([]);
        feature_groups.set({});
        menu_embeds.set([]);
        payments_enabled.set(false);
        setCurrentUser(new StaffUser({ id: 'me', groups: ['staff'] }));
    });

    afterEach(() => {
        features.set([]);
        feature_groups.set({});
        menu_embeds.set([]);
    });

    it('hides a feature that feature_groups limits to other user groups', () => {
        features.set(['desks', 'spaces']);
        feature_groups.set({ desks: ['desk-users'] });
        const routes = visibleRoutes();
        expect(ids(routes)).toEqual(['home', 'spaces']);

        setCurrentUser(
            new StaffUser({ id: 'me', groups: ['staff', 'desk-users'] }),
        );
        expect(ids(routes)).toEqual(['home', 'desks', 'spaces']);
    });

    it('shows payments only when the building has a payment driver', () => {
        features.set(['payments']);
        const routes = visibleRoutes();
        expect(ids(routes)).toEqual(['home']);

        payments_enabled.set(true);
        expect(ids(routes)).toEqual(['home', 'payments']);
    });

    it('routes embeds to the embedded page, or to the url when external', () => {
        menu_embeds.set([
            { id: 'wiki page', name: 'Wiki', url: 'https://wiki.example' },
            {
                id: 'portal',
                name: 'Portal',
                url: 'https://portal.example',
                external: true,
            },
            { id: '', name: 'No ID', url: 'https://a.example' },
            { id: 'no-url', name: 'No URL' },
            { id: 'no-name', url: 'https://b.example' },
        ]);
        const embeds = visibleRoutes()()
            .filter((route) => route.embed)
            .map(({ id, route, url, external }) => ({
                id,
                route,
                url,
                external,
            }));

        expect(embeds).toEqual([
            {
                id: 'embed-wiki page',
                route: '/embedded/wiki%20page',
                url: undefined,
                external: false,
            },
            {
                id: 'embed-portal',
                route: 'https://portal.example',
                url: 'https://portal.example',
                external: true,
            },
        ]);
    });
});
