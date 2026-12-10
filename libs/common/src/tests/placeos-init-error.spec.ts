import { Clipboard } from '@angular/cdk/clipboard';
import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { SwUpdate } from '@angular/service-worker';
import { Subject } from 'rxjs';

import { clearCacheCheck, setInitReloadHandler } from '../lib/application';
import { GoogleAnalyticsService } from '../lib/google-analytics.service';
import { HotkeysService } from '../lib/hotkeys.service';
import { LocaleService } from '../lib/locale.service';
import { MapsPeopleService } from '../lib/mapspeople.service';
import { OrganisationService } from '../lib/org/organisation.service';
import { PlaceOS_Service } from '../lib/placeos.service';
import { SettingsService } from '../lib/settings.service';
import { type FakeSession, startFakePlaceClient } from './fake-session';

vi.mock('@placeos/ts-client', { spy: true });

describe('PlaceOS current user timeout', () => {
    let service: PlaceOS_Service;
    let fake: FakeSession;
    let error_handler: { handleError: ReturnType<typeof vi.fn> };
    let reload: ReturnType<typeof vi.fn<() => void>>;

    beforeEach(() => {
        fake = startFakePlaceClient();
        // The authority loaded, so the client is online, but there is no token
        fake.signIn();
        fake.setCredential(null);
        reload = vi.fn<() => void>();
        setInitReloadHandler(reload);
        error_handler = { handleError: vi.fn() };
        TestBed.configureTestingModule({
            providers: [
                PlaceOS_Service,
                { provide: ErrorHandler, useValue: error_handler },
                { provide: Router, useValue: { events: new Subject() } },
                { provide: SettingsService, useValue: { get: () => null } },
                ...[
                    Clipboard,
                    ActivatedRoute,
                    SwUpdate,
                    GoogleAnalyticsService,
                    HotkeysService,
                    LocaleService,
                    MapsPeopleService,
                    OrganisationService,
                ].map((provide) => ({ provide, useValue: {} })),
            ],
        });
        service = TestBed.inject(PlaceOS_Service);
    });

    afterEach(() => {
        service.ngOnDestroy();
        clearCacheCheck();
    });

    it('does not report or reload while the login page loads', () => {
        vi.spyOn(fake.session, 'status').mockReturnValue({
            kind: 'redirecting',
            url: 'https://example.com/login',
        });

        service['onInitError'](new Error('Current user loading timed out.'));

        expect(error_handler.handleError).not.toHaveBeenCalled();
        expect(reload).not.toHaveBeenCalled();
    });

    it('does not report, but reloads, after the sign in failed', () => {
        vi.spyOn(fake.session, 'status').mockReturnValue({
            kind: 'signed_out',
            error: { kind: 'frame_failed', reason: 'timeout' },
        });

        service['onInitError'](new Error('Current user loading timed out.'));

        expect(error_handler.handleError).not.toHaveBeenCalled();
        expect(reload).toHaveBeenCalledOnce();
    });

    it('reports and reloads when the session is not redirecting', () => {
        const error = new Error('Current user loading timed out.');

        service['onInitError'](error);

        expect(error_handler.handleError).toHaveBeenCalledExactlyOnceWith(
            error,
        );
        expect(reload).toHaveBeenCalledOnce();
    });
});
