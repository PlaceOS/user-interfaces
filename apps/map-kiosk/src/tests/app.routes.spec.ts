import {
    AuthorisedUserGuard,
    UnauthorisedComponent,
} from '@placeos/components';

import { routes } from '../app/app.routes';

describe('routes', () => {
    it('should require an authorised user for every lazy page', () => {
        const pages = routes.filter((route) => route.loadComponent);
        expect(pages.length).toBeGreaterThan(0);
        for (const page of pages) {
            expect(page.canActivate).toContain(AuthorisedUserGuard);
        }
    });

    it('should keep the unauthorised page open to every user', () => {
        // The guard sends denied users to this page, so a guard here would loop
        const page = routes.find((route) => route.path === 'unauthorised');
        expect(page?.component).toBe(UnauthorisedComponent);
        expect(page?.canActivate ?? []).not.toContain(AuthorisedUserGuard);
    });

    it('should send unknown paths to the setup page', () => {
        expect(routes.at(-1)).toEqual({ path: '**', redirectTo: 'bootstrap' });
    });
});
