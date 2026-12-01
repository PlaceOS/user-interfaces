import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent } from 'ng-mocks';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { FullscreenEmbedComponent } from '../lib/fullscreen-embed.component';
import { IconComponent } from '../lib/icon.component';
import { SafePipe } from '../lib/safe.pipe';

describe('FullscreenEmbedComponent', () => {
    let spectator: Spectator<FullscreenEmbedComponent>;

    const createComponent = createComponentFactory({
        component: FullscreenEmbedComponent,
        imports: [SafePipe],
        declarations: [MockComponent(IconComponent)],
        providers: [{ provide: DIALOG_DATA, useValue: '' }],
    });

    const create = (url: string) =>
        (spectator = createComponent({
            providers: [{ provide: DIALOG_DATA, useValue: url }],
        }));

    it('renders an iframe pointing at the embedded url', () => {
        create('https://embed.example/portal');
        spectator.detectChanges();
        const iframe = spectator.query('iframe');
        expect(iframe).toExist();
        expect(iframe.getAttribute('src')).toBe('https://embed.example/portal');
    });
});
