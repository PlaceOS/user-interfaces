import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { clearToasts, toasts } from '@placeos/common';
import { MockComponent } from 'ng-mocks';

import { CheckinPhotoComponent } from '../../app/checkin/checkin-photo.component';
import { CheckinStateService } from '../../app/checkin/checkin-state.service';
import { TakePhotoComponent } from '../../app/components/take-photo.component';

describe('CheckinPhotoComponent', () => {
    let spectator: SpectatorRouting<CheckinPhotoComponent>;
    const createComponent = createRoutingFactory({
        component: CheckinPhotoComponent,
        providers: [
            { provide: CheckinStateService, useValue: { setPhoto: vi.fn() } },
        ],
        overrideComponents: [
            [
                CheckinPhotoComponent,
                {
                    remove: { imports: [TakePhotoComponent] },
                    add: { imports: [MockComponent(TakePhotoComponent)] },
                },
            ],
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        spectator = createComponent();
    });

    it('saves the captured photo and shows the results', () => {
        spectator.triggerEventHandler('a-take-photo', 'captured', 'data:jpg');

        expect(
            spectator.inject(CheckinStateService).setPhoto,
        ).toHaveBeenCalledWith('data:jpg');
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'results',
        ]);
    });

    it('stays on the page and shows an error when the photo fails', () => {
        spectator.triggerEventHandler('a-take-photo', 'captured', null);

        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'Error saving image, please try again',
            }),
        );
        expect(
            spectator.inject(CheckinStateService).setPhoto,
        ).not.toHaveBeenCalled();
        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
    });

    it('shows the results when the visitor skips the photo', () => {
        spectator.triggerEventHandler('a-take-photo', 'back', undefined);

        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'results',
        ]);
    });
});
