import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import {
    setCurrentUser,
    settingSignal,
    SettingsService,
    StaffUser,
} from '@placeos/common';
import { mockComponent, mockDirective } from '@placeos/common/tests';
import {
    AuthenticatedImageDirective,
    IconComponent,
    UserAvatarComponent,
    UserControlsSidebarComponent,
} from '@placeos/components';
import { PaymentsService } from '@placeos/payments';
import { MockProvider, ngMocks } from 'ng-mocks';

import { NavLayoutService } from '../../app/components/nav-layout.service';
import { SidebarComponent } from '../../app/components/sidebar.component';

describe('SidebarComponent', () => {
    let spectator: SpectatorRouting<SidebarComponent>;
    const createComponent = createRoutingFactory({
        component: SidebarComponent,
        providers: [
            MockProvider(SettingsService, { value: vi.fn() }),
            MockProvider(PaymentsService, { is_enabled: signal(false) }),
        ],
        declarations: [
            mockComponent(IconComponent),
            mockComponent(UserAvatarComponent),
            mockComponent(UserControlsSidebarComponent),
            mockDirective(AuthenticatedImageDirective),
        ],
    });

    const features = settingSignal<string[]>('features', []);
    const menu_embeds = settingSignal('menu_embeds', []);

    beforeEach(() => {
        features.set([]);
        menu_embeds.set([]);
        setCurrentUser(new StaffUser({ id: 'me', groups: ['staff'] }));
        spectator = createComponent();
    });

    it('links to home, the enabled features and the menu embeds', () => {
        features.set(['desks', 'explore']);
        menu_embeds.set([{ id: 'wiki', name: 'Wiki', url: 'https://a.b' }]);
        spectator.detectChanges();
        const names = spectator
            .queryAll('nav a')
            .map((el) => el.getAttribute('name'));
        expect(names).toEqual([
            'nav-home',
            'nav-desks',
            'nav-explore',
            'nav-embed-wiki',
        ]);
    });

    it('opens the user controls from the user section', () => {
        const controls = ngMocks.findInstance(UserControlsSidebarComponent);
        const open = vi.spyOn(controls, 'open');
        spectator.click('[name="user-section"]');
        expect(open).toHaveBeenCalled();
    });
});

describe('NavLayoutService', () => {
    const sidebar_nav = settingSignal('sidebar_nav', false);

    beforeEach(() => sidebar_nav.set(false));
    afterEach(() => vi.useRealTimers());

    it('shows the sidebar only with the setting and a topbar on the page', () => {
        vi.useFakeTimers();
        const service = TestBed.inject(NavLayoutService);
        const removeTopbar = service.addTopbar();
        expect(service.show_sidebar()).toBe(false);
        sidebar_nav.set(true);
        expect(service.show_sidebar()).toBe(true);
        removeTopbar();
        removeTopbar();
        // The removal waits, so the next page can add its topbar
        expect(service.show_sidebar()).toBe(true);
        vi.advanceTimersByTime(200);
        expect(service.show_sidebar()).toBe(false);
    });
});
