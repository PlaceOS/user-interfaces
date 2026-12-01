import { signal } from '@angular/core';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { clearToasts, OrganisationService, toasts } from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { NEVER, of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { SurveyService } from '../../app/surveys/survey.service';

vi.mock('@placeos/ts-client', { spy: true });

const { Survey } = ts_client;

/** Fake dialog ref shaped for `openConfirmModal` driven via Dialog. */
const makeConfirmRef = (reason: string) => ({
    componentInstance: { event: NEVER, loading: { set: vi.fn() } },
    closed: of({ reason }),
    close: vi.fn(),
});

describe('SurveyService', () => {
    let spectator: SpectatorService<SurveyService>;
    let building_list: ReturnType<typeof signal<unknown[] | null>>;
    let dialog_open: any;

    const createService = createServiceFactory({
        service: SurveyService,
        providers: [
            MockProvider(Dialog, { open: vi.fn() }),
            MockProvider(OrganisationService, {
                waitUntilInitialised: vi.fn(() => Promise.resolve()),
                building_list: null,
            }),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        vi.mocked(ts_client.removeSurvey).mockResolvedValue(undefined as never);
        dialog_open = vi.fn(() => ({ closed: of(true) }));
        building_list = signal<unknown[] | null>(null);
        const org: unknown = {
            waitUntilInitialised: vi.fn(() => Promise.resolve()),
            building_list,
        };
        spectator = createService({
            providers: [
                MockProvider(OrganisationService, org),
                MockProvider(Dialog, { open: dialog_open }),
            ],
        });
    });

    afterEach(() => {
        clearToasts();
    });

    it('should filter surveys by the active building', () => {
        spectator.service.survey_list.set([
            new Survey({ id: 1, building_id: 'bld-1' }),
            new Survey({ id: 2, building_id: 'bld-2' }),
        ]);
        spectator.service.setBuilding('bld-1');

        expect(spectator.service.building_surveys().map((s) => s.id)).toEqual([
            1,
        ]);
    });

    it('should remove a survey after confirmation and notify', async () => {
        const ref = makeConfirmRef('done');
        dialog_open.mockReturnValue(ref);

        await spectator.service.removeSurvey(new Survey({ id: 7 }));

        expect(ts_client.removeSurvey).toHaveBeenCalledWith('7');
        expect(ref.close).toHaveBeenCalled();
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success', action: 'OK' }),
        );
    });

    it('should close the dialog and show the error when removal fails', async () => {
        const ref = makeConfirmRef('done');
        dialog_open.mockReturnValue(ref);
        vi.mocked(ts_client.removeSurvey).mockRejectedValueOnce(
            new Error('Server down'),
        );

        await spectator.service.removeSurvey(new Survey({ id: 7 }));

        expect(ref.close).toHaveBeenCalled();
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: expect.stringContaining('Server down'),
                action: 'OK',
            }),
        );
    });

    it('should not remove a survey when confirmation is cancelled', async () => {
        dialog_open.mockReturnValue(makeConfirmRef('cancel'));

        await spectator.service.removeSurvey(new Survey({ id: 7 }));

        expect(ts_client.removeSurvey).not.toHaveBeenCalled();
        expect(toasts()).toEqual([]);
    });

    it('should load surveys at start and answers only on request, six at a time', async () => {
        const surveys = Array.from(
            { length: 10 },
            (_, i) => new Survey({ id: i, building_id: 'bld-1' }),
        );
        vi.mocked(ts_client.querySurveys).mockResolvedValue(surveys);
        let active = 0;
        let max_active = 0;
        vi.mocked(ts_client.queryAnswers).mockImplementation(
            async ({ survey_id }: any) => {
                max_active = Math.max(max_active, ++active);
                await new Promise((resolve) => setTimeout(resolve, 5));
                active--;
                return [{ id: survey_id, survey_id }];
            },
        );
        vi.mocked(ts_client.query).mockClear();
        // The service waits 300ms after start before it loads
        building_list.set([{ id: 'bld-1' }]);

        await vi.waitFor(() =>
            expect(spectator.service.survey_list()).toHaveLength(10),
        );
        expect(ts_client.queryAnswers).not.toHaveBeenCalled();
        expect(ts_client.query).not.toHaveBeenCalled();

        await spectator.service.loadAnswers();
        await spectator.service.loadAnswers();

        expect(ts_client.queryAnswers).toHaveBeenCalledTimes(10);
        expect(max_active).toBe(6);
        expect(spectator.service.answer_list()).toHaveLength(10);
    });
});
