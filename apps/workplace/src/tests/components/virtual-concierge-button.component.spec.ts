import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { settingSignal } from '@placeos/common';
import { FullscreenEmbedComponent } from '@placeos/components';
import { MockProvider } from 'ng-mocks';

import { Dialog } from '@angular/cdk/dialog';
import { GlobalPositionStrategy } from '@angular/cdk/overlay';
import { SidebarEmbedComponent } from '../../app/components/sidebar-embed.component';
import { VirtualConciergeButtonComponent } from '../../app/components/virtual-concierge-button.component';

describe('VirtualConciergeButtonComponent', () => {
    let spectator: Spectator<VirtualConciergeButtonComponent>;
    let open: any;

    const createComponent = createComponentFactory({
        component: VirtualConciergeButtonComponent,
        providers: [MockProvider(Dialog)],
    });

    const setUrl = (value: string) =>
        settingSignal('virtual_concierge.url', '').set(value);
    const setLegacyUrl = (value: string) =>
        settingSignal('virtual_concierge_url', '').set(value);
    const setIcon = (value: string) =>
        settingSignal('virtual_concierge.icon', '').set(value);
    const setDisplay = (value: 'fullscreen' | 'sidebar') =>
        settingSignal('virtual_concierge.display', 'fullscreen').set(value);
    const setSide = (value: 'left' | 'right') =>
        settingSignal('virtual_concierge.side', 'left').set(value);

    beforeEach(() => {
        setUrl('');
        setLegacyUrl('');
        setIcon('');
        setDisplay('fullscreen');
        setSide('left');
        spectator = createComponent();
        open = vi.fn();
        (spectator.inject(Dialog) as any).open = open;
    });

    it('hides the button when no virtual concierge url is configured', () => {
        spectator.detectChanges();
        expect(spectator.query('button')).not.toExist();
    });

    it('shows the button when a url is configured', () => {
        setUrl('https://concierge.example');
        spectator.detectChanges();
        expect(spectator.query('button')).toExist();
    });

    it('shows the configured image, or a default icon', () => {
        setUrl('https://concierge.example');
        spectator.detectChanges();
        expect(spectator.query('button icon')).toExist();
        expect(spectator.query('button img')).not.toExist();

        setIcon('assets/icons/concierge.png');
        spectator.detectChanges();
        expect(spectator.query('button img')).toHaveAttribute(
            'src',
            'assets/icons/concierge.png',
        );
        expect(spectator.query('button icon')).not.toExist();
    });

    it('falls back to the legacy url setting', () => {
        setLegacyUrl('https://legacy.example');
        spectator.detectChanges();
        expect(spectator.component.virtual_concierge_url()).toBe(
            'https://legacy.example',
        );
        expect(spectator.query('button')).toExist();
    });

    it('opens a fullscreen embed dialog by default', () => {
        setUrl('https://concierge.example');
        spectator.detectChanges();
        spectator.click('button');
        expect(open).toHaveBeenCalledWith(FullscreenEmbedComponent, {
            data: 'https://concierge.example',
        });
    });

    it('opens a left-docked sidebar embed dialog when configured for sidebar display', () => {
        setUrl('https://concierge.example');
        setDisplay('sidebar');
        setSide('left');
        spectator.detectChanges();
        spectator.click('button');

        expect(open).toHaveBeenCalledWith(
            SidebarEmbedComponent,
            expect.objectContaining({
                data: { url: 'https://concierge.example', side: 'left' },
                width: '28rem',
                positionStrategy: expect.any(GlobalPositionStrategy),
                panelClass: [
                    'sidebar-embed-dialog',
                    'sidebar-embed-dialog-left',
                ],
            }),
        );
    });

    it('anchors the sidebar dialog to the right when docked right', () => {
        setUrl('https://concierge.example');
        setDisplay('sidebar');
        setSide('right');
        spectator.detectChanges();
        spectator.click('button');

        expect(open).toHaveBeenCalledWith(
            SidebarEmbedComponent,
            expect.objectContaining({
                data: { url: 'https://concierge.example', side: 'right' },
                positionStrategy: expect.any(GlobalPositionStrategy),
                panelClass: [
                    'sidebar-embed-dialog',
                    'sidebar-embed-dialog-right',
                ],
            }),
        );
    });
});
