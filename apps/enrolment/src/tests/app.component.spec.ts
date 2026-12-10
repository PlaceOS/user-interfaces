import { ErrorHandler } from '@angular/core';
import { provideRouter } from '@angular/router';
import { SwUpdate } from '@angular/service-worker';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    failInitialisation,
    initialisationComplete,
    isMock,
    setCurrentUser,
    settingSignal,
    SettingsService,
    StaffUser,
} from '@placeos/common';
import { type FakeSession, startFakePlaceClient } from '@placeos/common/tests';
import {
    configure,
    createAuthSession,
    type DomainAuthorityInput,
} from '@placeos/ts-client';
import {
    clearMockEndpoints,
    listMockedEndpoints,
} from '@placeos/ts-client/compat';
import { USER_DOMAIN } from '@placeos/users';
import { BehaviorSubject } from 'rxjs';

import { AppComponent } from '../app/app.component';

// The real `setupPlace` runs with a fake login session, so it makes no request
vi.mock('@placeos/ts-client', { spy: true });

const AUTHORITY: DomainAuthorityInput = {
    id: 'authority-1',
    domain: 'place.example.com',
    login_url: '/login?continue={{url}}',
};

describe('AppComponent', () => {
    let spectator: Spectator<AppComponent>;
    let fake: FakeSession;
    let error_handler: { handleError: ReturnType<typeof vi.fn> };
    let set_overrides: ReturnType<typeof vi.fn>;
    let fetch_mock: ReturnType<typeof vi.fn>;

    const createComponent = createComponentFactory({
        component: AppComponent,
        providers: [provideRouter([])],
        detectChanges: false,
    });

    const text = () =>
        spectator.element.textContent?.replace(/\s+/g, ' ').trim() ?? '';

    /** Start the app and wait until startup either fails or completes */
    async function start() {
        spectator.detectChanges();
        await vi.waitFor(() =>
            expect(
                spectator.component.initialisation_error() ||
                    initialisationComplete()(),
            ).toBeTruthy(),
        );
        spectator.detectChanges();
    }

    beforeEach(() => {
        // Reset the global startup state and keep Sentry from loading
        failInitialisation('');
        settingSignal('sentry_dsn').set('');
        localStorage.removeItem('mock');
        fetch_mock = vi.fn();
        vi.stubGlobal('fetch', fetch_mock);
        fake = startFakePlaceClient();
        // Only the calls of the test count
        vi.mocked(createAuthSession).mockClear();
        vi.mocked(configure).mockClear();
        clearMockEndpoints();
        error_handler = { handleError: vi.fn() };
        set_overrides = vi.fn();
        spectator = createComponent({
            providers: [
                { provide: ErrorHandler, useValue: error_handler },
                { provide: SwUpdate, useValue: { isEnabled: false } },
                {
                    provide: SettingsService,
                    useValue: {
                        initialised: new BehaviorSubject(true),
                        get: vi.fn(),
                        setOverrides: set_overrides,
                    },
                },
            ],
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
        localStorage.removeItem('mock');
    });

    it('should apply the enrolment domain config of the sign in authority', async () => {
        fake.signIn(
            { ...AUTHORITY, config: { enrolment: { theme: 'dark' } } },
            'token',
        );

        await start();

        expect(set_overrides).toHaveBeenCalledWith([{ theme: 'dark' }]);
        // Sign in loads the authority, so the app does not request it again
        expect(fetch_mock).not.toHaveBeenCalled();
        expect(initialisationComplete()()).toBe(true);
        expect(spectator.query('router-outlet')).toExist();
    });

    it('should show a connection error when the authority does not load', async () => {
        vi.mocked(fake.session.start).mockResolvedValue({
            ok: false,
            error: { kind: 'authority_unavailable', reason: 'offline' },
        });

        await start();

        expect(text()).toContain('Enrolment could not connect');
        expect(text()).toContain('Try again');
        expect(spectator.query('router-outlet')).not.toExist();
        expect(error_handler.handleError).toHaveBeenCalledTimes(1);
        expect(initialisationComplete()()).toBe(false);
    });

    it('should start the mock backend instead of asking the server in mock mode', async () => {
        localStorage.setItem('mock', 'true');

        await start();

        expect(fetch_mock).not.toHaveBeenCalled();
        // The mock backend registers its endpoints with ts-client
        expect(listMockedEndpoints().length).toBeGreaterThan(0);
        expect(isMock()).toBe(true);
        expect(set_overrides).toHaveBeenCalledWith([{}]);
        expect(initialisationComplete()()).toBe(true);
    });

    it.each([
        ['a list', ['theme']],
        ['a value', 'dark'],
    ])('should ignore an enrolment config that is %s', async (_, config) => {
        fake.signIn({ ...AUTHORITY, config: { enrolment: config } }, 'token');

        await start();

        expect(set_overrides).toHaveBeenCalledWith([{}]);
    });

    it('should take the internal user domain from the enrolment config', async () => {
        // Like the real service, `app.*` keys read the overrides without the
        // prefix, and only once the domain config overrides apply
        let overrides: { internal_user_domain?: string } = {};
        set_overrides.mockImplementation(([value]) => (overrides = value));
        vi.mocked(spectator.inject(SettingsService).get).mockImplementation(
            (key: string) =>
                key === 'app.internal_user_domain'
                    ? overrides.internal_user_domain
                    : undefined,
        );
        setCurrentUser(new StaffUser({ email: 'user@other.example' }));
        fake.signIn(
            {
                ...AUTHORITY,
                config: {
                    enrolment: { internal_user_domain: '@corp.example' },
                },
            },
            'token',
        );

        await start();

        expect(USER_DOMAIN).toBe('@corp.example');
    });

    it('should use the email domain of the user as the internal user domain', async () => {
        setCurrentUser(new StaffUser({ email: 'user@other.example' }));
        fake.signIn(AUTHORITY, 'token');

        await start();

        expect(USER_DOMAIN).toBe('@other.example');
    });

    it('should show an authentication error when sign in does not end', async () => {
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
        fake.signIn(AUTHORITY, null);
        vi.mocked(fake.session.start).mockReturnValue(new Promise(() => {}));
        spectator.detectChanges();

        await vi.advanceTimersByTimeAsync(10_000);
        await start();

        expect(text()).toContain('Enrolment could not authenticate');
        expect(spectator.query('router-outlet')).not.toExist();
        expect(error_handler.handleError).toHaveBeenCalledTimes(1);
        expect(initialisationComplete()()).toBe(false);
    });
});
