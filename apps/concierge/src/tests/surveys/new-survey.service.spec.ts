import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { clearToasts, toasts } from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { NEVER, of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import { mockData } from '@placeos/common/tests';
import { mockReply } from '@placeos/ts-client/compat';
import { SurveyQuestion, surveys_questions } from '@placeos/ts-client/staff';
import { NewSurveyService } from '../../app/surveys/new-survey.service';
import { QuestionModalComponent } from '../../app/surveys/question-modal.component';

vi.mock('@placeos/ts-client/staff', { spy: true });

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
        vi.mocked(surveys_questions.destroy).mockResolvedValue(mockReply(''));
        dialog_open = vi.fn(() => ({ closed: of(true) }));
        spectator = createService({
            providers: [MockProvider(Dialog, { open: dialog_open })],
        });
    });

    afterEach(() => {
        clearToasts();
    });

    it('should open the question modal when editing a question', () => {
        const question = mockData(SurveyQuestion, { id: 3, title: 'Q' });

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

        await spectator.service.removeQuestion({ id: 5 });

        expect(surveys_questions.destroy).toHaveBeenCalledWith({ id: 5 });
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success', action: 'OK' }),
        );
    });
});
