vi.mock('@placeos/ts-client', { spy: true });

import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { StaffUser } from '@placeos/common';
import { User, users } from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { MockComponent, MockProvider } from 'ng-mocks';

import { DialogRef } from '@angular/cdk/dialog';
import { mockData } from 'libs/common/src/tests/mock-data';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SelectUserModalComponent } from '../lib/select-user-modal.component';

describe('SelectUserModalComponent', () => {
    let spectator: Spectator<SelectUserModalComponent>;
    const close_fn = vi.fn();
    const createComponent = createComponentFactory({
        component: SelectUserModalComponent,
        declarations: [MockComponent(IconComponent)],
        providers: [MockProvider(DialogRef, { close: close_fn })],
        imports: [FormFieldComponent, FormsModule],
    });

    beforeEach(() => close_fn.mockClear());

    it('should list matching users and close with the chosen one', async () => {
        vi.mocked(users.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(User, {
                        id: 'u1',
                        name: 'Jim',
                        email: 'jim@place.tech',
                    }),
                ],
            }),
        );
        spectator = createComponent();
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        expect(spectator.query('main button')).toHaveText('jim@place.tech');
        spectator.click('main button');
        const [user] = close_fn.mock.calls[0];
        expect(user).toBeInstanceOf(StaffUser);
        expect(user.id).toBe('u1');
    });

    it('should show the empty state when the user search fails', async () => {
        vi.mocked(users.query).mockRejectedValue(new Error('nope'));
        spectator = createComponent();
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        expect('main button').not.toExist();
        expect(spectator.component.users()).toEqual([]);
    });

    it('should query users with the typed search', async () => {
        const pat = mockData(User, {
            id: 'u2',
            name: 'Pat',
            email: 'pat@place.tech',
        });
        const queryUsers = vi
            .mocked(users.query)
            .mockImplementation(async (input) =>
                mockPage({ data: input?.q ? [pat] : [] }),
            );
        spectator = createComponent();
        await spectator.fixture.whenStable();
        spectator.typeInElement('Pat', 'input');
        await vi.waitFor(() => {
            spectator.detectChanges();
            expect(spectator.query('main button')).toHaveText('pat@place.tech');
        });
        expect(queryUsers).toHaveBeenLastCalledWith(
            { q: 'Pat' },
            { signal: expect.any(AbortSignal) },
        );
    });
});
