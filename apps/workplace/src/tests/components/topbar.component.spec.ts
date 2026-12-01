import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import {
    Building,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import { mockComponent, mockDirective } from '@placeos/common/tests';
import { MockProvider } from 'ng-mocks';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    AuthenticatedImageDirective,
    CustomTooltipComponent,
    IconComponent,
    UserAvatarComponent,
} from '@placeos/components';
import { GlobalSearchComponent } from '../../app/components/global-search.component';
import { TopMenuComponent } from '../../app/components/top-menu.component';
import { TopbarComponent } from '../../app/components/topbar.component';

describe('TopbarComponent', () => {
    let spectator: SpectatorRouting<TopbarComponent>;
    const createComponent = createRoutingFactory({
        component: TopbarComponent,
        providers: [
            MockProvider(SettingsService, {
                get: vi.fn(),
                value: vi.fn(),
                theme_signal: signal(''),
            }),
            MockProvider(OrganisationService, {
                active_building: signal(new Building()),
                active_region: signal(null),
                region_list: signal([]),
                building: new Building(),
            }),
        ],
        imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger],
        declarations: [
            mockComponent(UserAvatarComponent),
            mockComponent(IconComponent),
            mockComponent(GlobalSearchComponent),
            mockComponent(TopMenuComponent),
            mockComponent(CustomTooltipComponent),
            mockDirective(AuthenticatedImageDirective),
        ],
    });

    beforeEach(() => {
        // The settings mock is shared by every test in the file
        vi.resetAllMocks();
        spectator = createComponent();
    });

    it('should render global search', () => {
        expect('global-search').toExist();
        const settings = spectator.inject(SettingsService);
        settings.get.mockImplementation((x) =>
            x.includes('search') ? false : null,
        );
        spectator.detectChanges();
        expect('global-search').not.toExist();
    });

    it('should render page title', () => {
        expect('[name="nav-logo"] span').not.toExist();
        const settings = spectator.inject(SettingsService);
        settings.value.mockImplementation(() => 'An interesting title');
        spectator.detectChanges();
        expect('[name="nav-logo"] span').toExist();
        expect('[name="nav-logo"] span').toContainText('An interesting title');
    });

    it('should show the user avatar in the user controls', () =>
        expect('user-controls-sidebar a-user-avatar').toExist());
});
