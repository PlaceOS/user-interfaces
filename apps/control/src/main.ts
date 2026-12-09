import {
    enableProdMode,
    ErrorHandler,
    isDevMode,
    provideZonelessChangeDetection,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
    provideRouter,
    Routes,
    withHashLocation,
    withNavigationErrorHandler,
    withViewTransitions,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import {
    LazySentryErrorHandler,
    reloadOnChunkLoadError,
} from '@placeos/common';

import {
    AuthorisedUserGuard,
    provideControls,
    UnauthorisedComponent,
} from '@placeos/components';

import { AppComponent } from './app/app.component';
import { onPageTransitionCreated } from './app/page-transitions';
import { tabbedRouteMatcher } from './app/tabbed-view/tabbed-route';
import { environment } from './environments/environment';

if (environment.production) {
    enableProdMode();
}

const routes: Routes = [
    { path: 'unauthorised', component: UnauthorisedComponent },
    {
        path: 'bootstrap',
        loadComponent: () =>
            import('./app/bootstrap.component').then(
                (m) => m.BootstrapComponent,
            ),
        canActivate: [AuthorisedUserGuard],
    },
    {
        path: 'panel/:system',
        loadComponent: () =>
            import('./app/main-view.component').then(
                (m) => m.ControlMainViewComponent,
            ),
        canActivate: [AuthorisedUserGuard],
    },
    {
        matcher: tabbedRouteMatcher,
        loadComponent: () =>
            import('./app/tabbed-view/tabbed-view.component').then(
                (m) => m.ControlTabbedViewComponent,
            ),
        canActivate: [AuthorisedUserGuard],
    },
    {
        path: 'video-wall/:system',
        loadComponent: () =>
            import('./app/video-wall/video-wall-view.component').then(
                (m) => m.ControlVideoWallViewComponent,
            ),
        canActivate: [AuthorisedUserGuard],
    },
    {
        path: 'panel/:system/call',
        loadComponent: () =>
            import('./app/video-call/video-call-view.component').then(
                (m) => m.ControlVideoCallViewComponent,
            ),
        canActivate: [AuthorisedUserGuard],
    },
    { path: '**', redirectTo: 'bootstrap' },
];

bootstrapApplication(AppComponent, {
    providers: [
        provideControls(),
        provideZonelessChangeDetection(),
        provideRouter(
            routes,
            withHashLocation(),
            withNavigationErrorHandler((e) => reloadOnChunkLoadError(e.error)),
            // Page change animations are in styles.css
            withViewTransitions({
                skipInitialTransition: true,
                onViewTransitionCreated: onPageTransitionCreated,
            }),
        ),
        provideServiceWorker('ngsw-worker.js', {
            enabled: !isDevMode() && environment.service_worker,
            registrationStrategy: 'registerWhenStable:30000',
        }),
        {
            provide: ErrorHandler,
            useClass: LazySentryErrorHandler,
        },
    ],
}).catch((err) => console.error(err));
