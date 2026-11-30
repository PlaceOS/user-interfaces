import { Injector } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';

import { User } from '@placeos/common';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { UserFormComponent } from '../lib/user-form.component';
import { generateUserForm } from '../lib/user.utilities';

describe('UserFormComponent', () => {
    let spectator: Spectator<UserFormComponent>;
    const createComponent = createComponentFactory({
        component: UserFormComponent,
        imports: [FormFieldComponent],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should show form fields', () => {
        expect('form').not.toExist();
        spectator.setInput({
            form: generateUserForm(new User({}), spectator.inject(Injector)),
        });
        spectator.detectChanges();
        expect('form').toExist();
        // Signal-forms' `[formField]` rewrites the native `name` attribute to
        // the field path, so assert the rendered fields via stable selectors.
        expect('label[for="name"]').toExist();
        expect('label[for="email"]').toExist();
        expect('label[for="org"]').toExist();
        expect('label[for="phone"]').toExist();
        expect(spectator.queryAll('app-form-field input').length).toBe(4);
        expect(spectator.queryAll('input[type=checkbox]').length).toBe(2);
    });

    it('should only flag a field error once the invalid field is touched', () => {
        const form = generateUserForm(new User(), spectator.inject(Injector));
        spectator.setInput({ form });
        spectator.detectChanges();
        expect(spectator.component.hasError('email')).toBe(false);
        expect('label[for="email"].error').not.toExist();
        form.email().markAsTouched();
        spectator.detectChanges();
        expect(spectator.component.hasError('email')).toBe(true);
        expect('label[for="email"].error').toExist();
        expect(spectator.component.hasError('phone')).toBe(false);
    });
});
