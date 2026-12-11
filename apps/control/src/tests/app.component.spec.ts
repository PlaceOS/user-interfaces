import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { PlaceOS_Service, RemoteSetupService } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import {
    GlobalBannerComponent,
    GlobalLoadingComponent,
} from '@placeos/components';
import { MockProvider } from 'ng-mocks';

import { AppComponent } from '../app/app.component';

describe('AppComponent', () => {
    let spectator: SpectatorRouting<AppComponent>;
    const createComponent = createRoutingFactory({
        component: AppComponent,
        declarations: [
            mockComponent(GlobalBannerComponent),
            mockComponent(GlobalLoadingComponent),
        ],
        providers: [
            MockProvider(PlaceOS_Service, {
                init: vi.fn().mockResolvedValue(undefined),
            }),
            MockProvider(RemoteSetupService, { start: vi.fn() }),
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should start PlaceOS once and remote setup for the control app', () => {
        const placeos = spectator.inject(PlaceOS_Service);
        expect(placeos.init).toHaveBeenCalledTimes(1);
        expect(placeos.init).toHaveBeenCalledWith({ allow_mdm_restart: true });
        expect(
            spectator.inject(RemoteSetupService).start,
        ).toHaveBeenCalledExactlyOnceWith(
            expect.objectContaining({ app: 'control' }),
        );
    });
});
