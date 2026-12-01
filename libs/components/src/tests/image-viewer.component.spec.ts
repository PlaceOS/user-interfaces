import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';

vi.mock('@placeos/ts-client', { spy: true });

import { authority } from '@placeos/ts-client';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ImageViewerComponent } from '../lib/image-viewer.component';

const TEST_URL = 'https://images.example.com/photo.png';

describe('ImageViewerComponent', () => {
    let spectator: Spectator<ImageViewerComponent>;
    const createComponent = createComponentFactory({
        component: ImageViewerComponent,
        providers: [
            { provide: DIALOG_DATA, useValue: TEST_URL },
            { provide: DialogRef, useValue: { close: vi.fn() } },
        ],
    });

    beforeEach(() => {
        vi.mocked(authority).mockReturnValue({ id: 'test' } as any);
        spectator = createComponent();
    });

    it('should display the image passed as dialog data', () => {
        spectator.detectChanges();
        expect(spectator.query<HTMLImageElement>('img').src).toBe(TEST_URL);
    });
});
