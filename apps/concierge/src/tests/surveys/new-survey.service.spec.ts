import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { clearToasts, toasts } from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { NEVER, of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { NewSurveyService } from '../../app/surveys/new-survey.service';
import { QuestionModalComponent } from '../../app/surveys/question-modal.component';

vi.mock('@placeos/ts-client', { spy: true });

const { SurveyQuestion } = ts_client;

describe('NewSurveyService', () => {
    let spectator: SpectatorService<NewSurveyService>;
    let dialog_open: any;

    const createService = createServiceFactory({
        service: NewSurveyService,
        providers: [MockProvider(Dialog, { open: vi.fn() })],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        vi.mocked(ts_client.removeQuestion).mockResolvedValue(
            undefined as never,
        );
        dialog_open = vi.fn(() => ({ closed: of(true) }));
        spectator = createService({
            providers: [MockProvider(Dialog, { open: dialog_open })],
        });
    });

    afterEach(() => {
        clearToasts();
    });

    it('should open the question modal when editing a question', () => {
        const question = new SurveyQuestion({ id: 3, title: 'Q' });

        spectator.service.editQuestion(question);

        expect(dialog_open).toHaveBeenCalledWith(QuestionModalComponent, {
            data: question,
        });
    });

    it('should remove a question after confirmation and notify', async () => {
        dialog_open.mockReturnValue({
            componentInstance: { event: NEVER, loading: { set: vi.fn() } },
            closed: of({ reason: 'done' }),
            close: vi.fn(),
        });

        await spectator.service.removeQuestion(new SurveyQuestion({ id: 5 }));

        expect(ts_client.removeQuestion).toHaveBeenCalledWith('5');
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success', action: 'OK' }),
        );
    });
});
