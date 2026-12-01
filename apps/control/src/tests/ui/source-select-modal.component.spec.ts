import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { mockComponent } from '@placeos/common/tests';
import { IconComponent } from '@placeos/components';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { SourceSelectModalComponent } from '../../app/ui/source-select-modal.component';
import { SourceSelectComponent } from '../../app/ui/source-select.component';

describe('SourceSelectModalComponent', () => {
    let spectator: Spectator<SourceSelectModalComponent>;
    const createComponent = createComponentFactory({
        component: SourceSelectModalComponent,
        declarations: [
            mockComponent(SourceSelectComponent),
            mockComponent(IconComponent),
        ],
        providers: [
            {
                provide: DIALOG_DATA,
                useValue: {
                    output: {},
                },
            },
            { provide: DialogRef, useValue: { close: vi.fn() } },
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should close on source changes', () => {
        expect('source-select').toExist();
        spectator.dispatchFakeEvent('source-select', 'source');
        expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
    });
});
