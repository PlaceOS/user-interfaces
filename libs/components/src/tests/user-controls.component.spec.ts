import { signal } from '@angular/core';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';
import {
    LocaleService,
    OrganisationService,
    SettingsService,
    StaffUser,
    WorktimePreference,
    setCurrentUser,
    settingSignal,
    user_groups_loaded,
} from '@placeos/common';
import { groups, users } from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { format } from 'date-fns';

// The real user store drives `currentUser()`; only the session and the
// users API are stubbed. `hasNewVersion` has no exported test hook, so the
// component's own getter is overridden per-instance where the update state
// matters.
vi.mock('@placeos/ts-client', { spy: true });

import { Dialog } from '@angular/cdk/dialog';
import { SupportTicketModalComponent } from 'libs/form-fields/src/lib/support-ticket-modal.component';
import { ChangelogService } from '../lib/changelog.service';
import { UserControlsComponent } from '../lib/user-controls.component';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from './test-place-client';

describe('UserControlsComponent', () => {
    let spectator: Spectator<UserControlsComponent>;
    let place: TestPlaceClient;
    const settings = {
        get: vi.fn<(key: string) => unknown>(() => null),
        saveUserSetting: vi.fn(),
        signal: (name: string, default_value: unknown) =>
            settingSignal(name, default_value),
    };
    const test_user = new StaffUser({
        id: 'user-1',
        name: 'Alice Tester',
        email: 'alice@test.com',
        groups: ['staff'],
    });
    const changelog = {
        available: signal(false).asReadonly(),
        view: vi.fn(),
    };
    const createComponent = createComponentFactory({
        component: UserControlsComponent,
        providers: [
            { provide: SettingsService, useValue: settings },
            {
                provide: OrganisationService,
                useValue: {
                    active_building: signal({
                        name: 'Test Building',
                        display_name: 'Test Building',
                    }),
                    active_region: signal(null),
                    region_list: signal([]),
                },
            },
            {
                provide: LocaleService,
                useValue: { locale: 'en', get: (key: string) => key },
            },
            { provide: ChangelogService, useValue: changelog },
            provideNoopAnimations(),
        ],
    });

    function findButtonWithIcon(icon: string): Element {
        return spectator
            .queryAll('button')
            .find((button) => button.textContent.includes(icon));
    }

    beforeEach(() => {
        vi.clearAllMocks();
        place = startTestPlaceClient();
        settings.get.mockReturnValue(null);
        setCurrentUser(test_user);
        settingSignal('features', []).set([]);
        settingSignal('locales', []).set([]);
        settingSignal('allow_accessibility_changes', true).set(true);
        settingSignal('show_changelog', true).set(true);
        settingSignal('desks.height_enabled', false).set(false);
        settingSignal('use_region', false).set(false);
        settingSignal('disable_building_select', false).set(false);
        spectator = createComponent();
    });

    it("should display the current user's details", () => {
        expect(spectator.query('[avatar]').textContent).toContain(
            'Alice Tester',
        );
        expect(spectator.query('[avatar]').textContent).toContain(
            'alice@test.com',
        );
    });

    it('should log the user out on sign out', () => {
        spectator.click('button.inverse');
        expect(place.logout).toHaveBeenCalled();
    });

    it('should disable the changelog action when no changelog is deployed', () => {
        expect('button[disabled]').toExist();
    });

    it('should only show the new version button when an update exists', () => {
        expect(spectator.queryAll('.mb-4 button')).toHaveLength(1);
        Object.defineProperty(spectator.component, 'has_new_version', {
            get: () => true,
            configurable: true,
        });
        spectator.detectChanges();
        expect(spectator.queryAll('.mb-4 button')).toHaveLength(2);
    });

    it('should open the support ticket modal when feature enabled', () => {
        expect(findButtonWithIcon('support_agent')).toBeFalsy();
        settingSignal('features', []).set(['support-ticket']);
        spectator.detectChanges();
        const open_spy = vi
            .spyOn(Dialog.prototype, 'open')
            .mockReturnValue(null);
        spectator.click(findButtonWithIcon('support_agent'));
        expect(open_spy).toHaveBeenCalledWith(SupportTicketModalComponent);
    });

    it('should open external support link when configured', () => {
        settingSignal('features', []).set(['support-ticket']);
        spectator.detectChanges();
        settings.get.mockImplementation((key: string) =>
            key === 'app.external_support_url'
                ? 'https://support.example.com'
                : null,
        );
        const window_spy = vi
            .spyOn(window, 'open')
            .mockImplementation(() => null);
        spectator.click(findButtonWithIcon('support_agent'));
        expect(window_spy).toHaveBeenCalledWith(
            'https://support.example.com',
            '_blank',
            'noopener,noreferrer',
        );
        window_spy.mockRestore();
    });

    it('should allow hiding the building selector', () => {
        expect(findButtonWithIcon('business')).toBeTruthy();
        expect(spectator.element.textContent).toContain('Test Building');
        settingSignal('disable_building_select', false).set(true);
        spectator.detectChanges();
        expect(findButtonWithIcon('business')).toBeFalsy();
    });

    it("should show today's work location when wfh feature enabled", () => {
        expect(spectator.element.textContent).not.toContain(
            "Today's Work Location",
        );
        setCurrentUser(
            new StaffUser({
                ...test_user,
                work_preferences: [
                    {
                        day_of_week: new Date().getDay(),
                        blocks: [
                            { start_time: 0, end_time: 24, location: 'wfo' },
                        ],
                    },
                ] as any,
            }),
        );
        settingSignal('features', []).set(['wfh']);
        spectator = createComponent();
        expect(spectator.element.textContent).toContain(
            "Today's Work Location",
        );
        expect(spectator.element.textContent).toContain('business');
    });

    it("should save today's work location as a work override", async () => {
        const day = new Date().getDay();
        setCurrentUser(
            new StaffUser({
                ...test_user,
                work_preferences: [
                    {
                        day_of_week: day,
                        blocks: [
                            { start_time: 0, end_time: 24, location: 'wfo' },
                        ],
                    },
                ],
            } as any),
        );
        vi.mocked(users.update).mockResolvedValue(mockReply({} as any));
        vi.mocked(users.current).mockResolvedValue(mockReply(test_user as any));
        vi.mocked(groups.current).mockResolvedValue(mockReply([]));
        spectator = createComponent();
        // The save reloads the user and its groups 300 ms later from a
        // module timer. Run that reload in this test, so that it does not
        // run in a later test.
        vi.useFakeTimers({ toFake: ['setTimeout'] });
        try {
            await spectator.component.setLocation('wfh');
            await vi.advanceTimersByTimeAsync(300);
            await vi.waitFor(() => expect(groups.current).toHaveBeenCalled());
            await vi.waitFor(() => expect(user_groups_loaded()).toBe(true));
        } finally {
            vi.useRealTimers();
            vi.mocked(users.current).mockReset();
            vi.mocked(groups.current).mockReset();
        }
        const today = format(Date.now(), 'yyyy-MM-dd');
        const { body } = vi.mocked(users.update).mock.calls[0][0];
        expect(body).toMatchObject({
            work_overrides: { [today]: { blocks: [{ location: 'wfh' }] } },
        });
        expect(settings.saveUserSetting).not.toHaveBeenCalled();
    });

    it("should update today's work location when the user reloads", async () => {
        const day = new Date().getDay() as WorktimePreference['day_of_week'];
        const prefs = (location: string) =>
            new StaffUser({
                ...test_user,
                work_preferences: [
                    {
                        day_of_week: day,
                        blocks: [{ start_time: 0, end_time: 24, location }],
                    },
                ],
            });
        setCurrentUser(prefs('wfo'));
        settingSignal('features', []).set(['wfh']);
        spectator = createComponent();
        expect(spectator.element.textContent).toContain(
            'COMMON.WORK_HOURS_OFFICE',
        );
        setCurrentUser(prefs('wfh'));
        // No manual change detection, as in a zoneless app
        await spectator.fixture.whenStable();
        expect(spectator.element.textContent).toContain(
            'COMMON.WORK_HOURS_HOME',
        );
    });

    it('should mark the help button as a popup trigger', () => {
        settingSignal('features', []).set(['help']);
        spectator.detectChanges();
        const trigger = findButtonWithIcon('help');
        expect(trigger.getAttribute('aria-haspopup')).toBe('dialog');
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
    });
});
