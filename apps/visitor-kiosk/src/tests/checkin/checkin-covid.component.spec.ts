import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';

import { CheckinCovidComponent } from '../../app/checkin/checkin-covid.component';
import { CheckinStateService } from '../../app/checkin/checkin-state.service';

import { FormsModule } from '@angular/forms';
import { clearToasts, toasts } from '@placeos/common';
import { IconComponent } from '@placeos/components';
import { MockComponent } from 'ng-mocks';

describe('CheckinCovidComponent', () => {
    let spectator: SpectatorRouting<CheckinCovidComponent>;
    const createComponent = createRoutingFactory({
        component: CheckinCovidComponent,
        declarations: [MockComponent(IconComponent)],
        providers: [
            {
                provide: CheckinStateService,
                useValue: { updateGuest: vi.fn(), setError: vi.fn() },
            },
        ],
        imports: [FormsModule],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        spectator = createComponent();
    });

    it('asks for an answer to each question', async () => {
        spectator.component.symptoms.set('false');

        await spectator.component.confirm();

        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'Please select yes or no for each question',
            }),
        );
        expect(
            spectator.inject(CheckinStateService).updateGuest,
        ).not.toHaveBeenCalled();
    });

    it('sends a visitor with a risk to see reception', async () => {
        const state = spectator.inject(CheckinStateService);
        spectator.component.contact.set('true');
        spectator.component.symptoms.set('false');

        await spectator.component.confirm();

        expect(state.updateGuest).toHaveBeenCalledWith({
            covid: true,
            symptoms: false,
        });
        expect(state.setError).toHaveBeenCalledWith(
            expect.stringContaining('self-isolate'),
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'error',
        ]);
    });

    it('continues a visitor with no risk to the results', async () => {
        const state = spectator.inject(CheckinStateService);
        spectator.component.contact.set('false');
        spectator.component.symptoms.set('false');

        await spectator.component.confirm();

        expect(state.updateGuest).toHaveBeenCalledWith({
            covid: false,
            symptoms: false,
        });
        expect(state.setError).not.toHaveBeenCalled();
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'results',
        ]);
    });

    it('shows an error and stays on the page when the save fails', async () => {
        const state = spectator.inject(CheckinStateService);
        vi.mocked(state.updateGuest).mockRejectedValueOnce(new Error('500'));
        spectator.component.contact.set('false');
        spectator.component.symptoms.set('false');

        await spectator.component.confirm();

        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'error' }),
        );
        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
    });
});
