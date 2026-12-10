import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { ShortURL } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { UrlListComponent } from '../../app/url-management/url-list.component';
import { UrlManagementService } from '../../app/url-management/url-management.service';

describe('UrlListComponent', () => {
    let spectator: Spectator<UrlListComponent>;
    let manager: any;

    const createComponent = createComponentFactory({
        component: UrlListComponent,
        providers: [
            MockProvider(UrlManagementService, {
                url_list: signal([]),
                qr_codes: signal({}),
                editURL: vi.fn(),
                removeURL: vi.fn(),
                loadQrCode: vi.fn(),
            }),
        ],
    });

    beforeEach(() => {
        spectator = createComponent({ detectChanges: false });
        manager = spectator.inject(UrlManagementService);
    });

    const url = (id: string, name: string) =>
        ({
            id,
            name,
            uri: `https://example.com/${name}`,
            description: '',
        }) as ShortURL;

    it('should load the QR code of the row that the user picks', () => {
        const lobby = url('uri-abc123', 'lobby');
        const kitchen = url('uri-def456', 'kitchen');
        manager.url_list.set([lobby, kitchen]);
        spectator.detectChanges();

        const row = spectator
            .query('a[href="https://example.com/kitchen"]')
            ?.closest('[role="row"]');
        const qr_button = Array.from(
            row?.querySelectorAll('button') ?? [],
        ).find((button) => button.textContent?.trim() === 'qr_code');
        qr_button?.click();

        expect(manager.loadQrCode).toHaveBeenCalledTimes(1);
        expect(manager.loadQrCode).toHaveBeenCalledWith(kitchen);
    });
});
