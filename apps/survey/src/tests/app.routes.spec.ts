import { PlatformLocation } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { LocaleService } from '@placeos/common';

import { appConfig } from '../app/app.config';
import { NotFoundComponent } from '../app/not-found.component';
import { SurveyComponent } from '../app/survey.component';

// Uses the real app router config. No outlet renders, so a navigation loads
// the route components but does not create them.
describe('app routes', () => {
    let router: Router;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                ...appConfig.providers,
                { provide: LocaleService, useValue: { locale: 'en' } },
            ],
        });
        router = TestBed.inject(Router);
    });

    afterEach(() => {
        location.hash = '';
    });

    /** Navigate, then give the route and component that matched. */
    async function matched(url: string) {
        await router.navigateByUrl(url);
        const route = router.routerState.snapshot.root.firstChild;
        return {
            url: router.url,
            path: route?.routeConfig?.path,
            id: route?.params['id'],
            component: route?.component,
        };
    }

    it('should open a survey from its ID', async () => {
        expect(await matched('/survey-1')).toEqual({
            url: '/survey-1',
            path: ':id',
            id: 'survey-1',
            component: SurveyComponent,
        });
        // Shared survey links use hash routes
        expect(TestBed.inject(PlatformLocation).hash).toBe('#/survey-1');
    });

    it('should open a survey from the survey/:id path', async () => {
        expect(await matched('/survey/survey-1')).toEqual({
            url: '/survey/survey-1',
            path: 'survey/:id',
            id: 'survey-1',
            component: SurveyComponent,
        });
    });

    it.each(['/a/b/c', '/'])('should redirect %s to not-found', async (url) => {
        expect(await matched(url)).toEqual({
            url: '/not-found',
            path: 'not-found',
            id: undefined,
            component: NotFoundComponent,
        });
    });
});
