import { NavigationEnd, Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { PlaceOS_Service, settingSignal } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import {
    ChatComponent,
    GlobalBannerComponent,
    GlobalLoadingComponent,
    VirtualKeyboardComponent,
} from '@placeos/components';
import { MockProvider } from 'ng-mocks';
import type { Mock } from 'vitest';
import { AppComponent } from '../app/app.component';

describe('AppComponent', () => {
    let spectator: SpectatorRouting<AppComponent>;
    let placeos: {
        init: Mock<PlaceOS_Service['init']>;
        setInitialToken: Mock<PlaceOS_Service['setInitialToken']>;
    };

    const createComponent = createRoutingFactory({
        component: AppComponent,
        detectChanges: false,
        declarations: [
            mockComponent(GlobalBannerComponent),
            mockComponent(GlobalLoadingComponent),
            mockComponent(ChatComponent),
        ],
    });

    function setLocationHref(path: string) {
        window.history.replaceState({}, '', path);
    }

    beforeEach(() => {
        localStorage.clear();
        VirtualKeyboardComponent.enabled = false;
        settingSignal<boolean>('chat.enabled', false).set(false);
        settingSignal<number>('inactivity_timeout_secs', 120).set(120);
        setLocationHref('/');
        placeos = { init: vi.fn(), setInitialToken: vi.fn() };
        spectator = createComponent({
            providers: [MockProvider(PlaceOS_Service, placeos)],
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        setLocationHref('/');
    });

    it('should initialise the PlaceOS service on init', () => {
        spectator.component.ngOnInit();
        expect(placeos.init).toHaveBeenCalled();
    });

    it('should enable the virtual keyboard when OSK is enabled in storage', () => {
        localStorage.setItem('OSK.enabled', 'true');
        spectator.component.ngOnInit();
        expect(VirtualKeyboardComponent.enabled).toBe(true);
    });

    it('should disable the virtual keyboard when OSK is not enabled', () => {
        VirtualKeyboardComponent.enabled = true;
        localStorage.setItem('OSK.enabled', 'false');
        spectator.component.ngOnInit();
        expect(VirtualKeyboardComponent.enabled).toBe(false);
    });

    it('should not set an initial token when not in public mode', () => {
        setLocationHref('/?access_token=abc123');
        spectator.component.ngOnInit();
        expect(placeos.setInitialToken).not.toHaveBeenCalled();
    });

    it('should set the initial token from the URL when in public mode', () => {
        setLocationHref('/?public=true&access_token=abc123');
        spectator.component.ngOnInit();
        expect(placeos.setInitialToken).toHaveBeenCalledWith('abc123');
    });

    it('should not set an initial token in public mode when none is present', () => {
        setLocationHref('/?public=true');
        spectator.component.ngOnInit();
        expect(placeos.setInitialToken).not.toHaveBeenCalled();
    });

    it('should render the chat component only when chat is enabled', async () => {
        spectator.detectChanges();
        expect(spectator.query('global-chat')).toBeFalsy();
        settingSignal<boolean>('chat.enabled', false).set(true);
        spectator.detectChanges();
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        expect(spectator.query('global-chat')).toBeTruthy();
    });

    it('warns the visitor before the idle reset and stays when they continue', () => {
        vi.useFakeTimers();
        const url = '/checkin/details';
        Object.defineProperty(spectator.inject(Router), 'url', {
            configurable: true,
            value: url,
        });
        spectator.detectChanges();
        spectator.emitRouterEvent(new NavigationEnd(1, url, url));
        vi.advanceTimersByTime(100_000);
        spectator.detectChanges();
        expect(spectator.query('p[announce]')).toBeTruthy();

        spectator.click('button[btn]');
        spectator.detectChanges();

        expect(spectator.query('p[announce]')).toBeNull();
        // Past the first reset time, but not the restarted one
        vi.advanceTimersByTime(100_000);
        spectator.detectChanges();
        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
        expect(spectator.query('p[announce]')).toBeTruthy();
    });
});
