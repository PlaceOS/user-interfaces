import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { settingSignal, SettingsService } from '@placeos/common';
import { MockComponent, MockDirective, MockProvider } from 'ng-mocks';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    AuthenticatedImageDirective,
    IconComponent,
    VirtualKeyboardComponent,
} from '@placeos/components';
import { WelcomeComponent } from '../app/welcome.component';

describe('WelcomeComponent', () => {
    let spectator: SpectatorRouting<WelcomeComponent>;
    /** Level that the kiosk settings post. Shared, so reset before each test */
    const posted_level = signal('');
    const createComponent = createRoutingFactory({
        component: WelcomeComponent,
        // Use the real router, so links show their target URL
        stubsEnabled: false,
        providers: [
            MockProvider(SettingsService, {
                get: vi.fn(),
                listen: ((key: string) =>
                    key === 'KIOSK.level'
                        ? posted_level
                        : signal('')) as SettingsService['listen'],
            }),
        ],
        imports: [
            MockDirective(CdkMenu),
            MockDirective(CdkMenuItem),
            MockDirective(CdkMenuTrigger),
        ],
        declarations: [
            MockComponent(IconComponent),
            MockDirective(AuthenticatedImageDirective),
        ],
    });

    const actions = () =>
        spectator.queryAll('a[btn]').map((el) => el.getAttribute('href'));

    beforeEach(() => {
        window.PLACEOS_PUBLIC_MODE = false;
        localStorage.clear();
        VirtualKeyboardComponent.enabled = false;
        settingSignal('allow_self_registration').set(undefined);
        settingSignal('hide_explore').set(undefined);
        posted_level.set('');
    });

    it('shows separate check-in and checkout actions', () => {
        spectator = createComponent();
        expect(actions()).toEqual(['/checkin', '/checkout']);
    });

    it('shows the register action only when self-registration is allowed', () => {
        settingSignal('allow_self_registration').set(true);
        spectator = createComponent();
        expect(actions()).toEqual(['/checkin', '/checkout', '/register']);
    });

    it('shows the explore action for the level saved on the kiosk', () => {
        localStorage.setItem('KIOSK.level', 'lvl-1');
        spectator = createComponent();
        expect(actions()).toContain('/explore/lvl-1');
    });

    it('hides the explore action when the setting turns it off', () => {
        localStorage.setItem('KIOSK.level', 'lvl-1');
        settingSignal('hide_explore').set(true);
        spectator = createComponent();
        expect(actions()).toEqual(['/checkin', '/checkout']);
    });

    it('explores a new level when the kiosk settings post one', () => {
        localStorage.setItem('KIOSK.level', 'lvl-1');
        spectator = createComponent();
        expect(actions()).toContain('/explore/lvl-1');

        posted_level.set('lvl-2');
        spectator.detectChanges();

        expect(actions()).toContain('/explore/lvl-2');
        expect(actions()).not.toContain('/explore/lvl-1');
    });

    it('saves the on-screen keyboard choice from the URL', () => {
        spectator = createComponent({ queryParams: { osk: 'true' } });
        expect(localStorage.getItem('OSK.enabled')).toBe('true');
        expect(VirtualKeyboardComponent.enabled).toBe(true);
    });

    it('should show public mode blocker when enabled', () => {
        spectator = createComponent();
        window.PLACEOS_PUBLIC_MODE = true;
        spectator.detectChanges();
        expect(spectator.query('h2')?.textContent?.trim()).toBe(
            'Public mode is enabled',
        );
    });
});
