import { Clipboard } from '@angular/cdk/clipboard';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    clearToasts,
    i18n,
    OrganisationService,
    toasts,
} from '@placeos/common';
import { MockComponent, MockProvider } from 'ng-mocks';
import { of } from 'rxjs';

import { RichTextInputComponent } from '@placeos/form-fields';
import { EmailTemplateManageComponent } from '../../app/email-templates/email-template-manage.component';
import { EmailTemplatesStateService } from '../../app/email-templates/email-templates-state.service';

describe('EmailTemplateManageComponent', () => {
    let spectator: Spectator<EmailTemplateManageComponent>;
    const saveTemplate = vi.fn(() => Promise.resolve());
    const loadTemplate = vi.fn(() => Promise.resolve(null));
    const navigate = vi.fn();
    const clipboard_copy = vi.fn();
    const template_groups = signal<unknown[]>([]);
    let param_map: any;

    const createComponent = createComponentFactory({
        component: EmailTemplateManageComponent,
        detectChanges: false,
        declarations: [MockComponent(RichTextInputComponent)],
        providers: [
            MockProvider(EmailTemplatesStateService, {
                template_groups,
                saveTemplate,
                loadTemplate,
            } as any),
            MockProvider(OrganisationService, {
                building_list: signal([{ id: 'bld-1' }]),
            } as any),
            MockProvider(Router, { navigate }),
            MockProvider(Clipboard, { copy: clipboard_copy }),
            MockProvider(ActivatedRoute, {
                get paramMap() {
                    return param_map;
                },
                snapshot: { paramMap: convertToParamMap({}) },
            } as any),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        template_groups.set([]);
        param_map = of(convertToParamMap({}));
        spectator = createComponent();
    });

    afterEach(() => {
        clearToasts();
    });

    it('loads plain-text bodies as editable text and prefers saved HTML', async () => {
        const text = 'Hi <Guest> & team\n%{booking_ref}';
        loadTemplate.mockResolvedValueOnce({ text, html: '' } as any);
        await spectator.component['_loadTemplate']('template-1');
        expect(spectator.component.model().html).toBe(
            'Hi &lt;Guest&gt; &amp; team<br>\n%{booking_ref}',
        );

        const html = '<p>Hi <b>%{guest_name}</b></p>';
        loadTemplate.mockResolvedValueOnce({ text, html } as any);
        await spectator.component['_loadTemplate']('template-2');
        expect(spectator.component.model().html).toBe(html);
    });

    it('keeps form interactions on the editor route', () => {
        spectator.detectChanges();
        const form = spectator.query('form');
        expect(
            Array.from(form.querySelectorAll('button')).every(
                (button) => button.type === 'button',
            ),
        ).toBe(true);
        const submit = new Event('submit', { bubbles: true, cancelable: true });
        form.dispatchEvent(submit);
        expect(submit.defaultPrevented).toBe(true);
        expect(saveTemplate).not.toHaveBeenCalled();
        expect(navigate).not.toHaveBeenCalled();
    });

    it('should copy a placeholder token and notify', () => {
        spectator.component.copyField('booking_ref');
        expect(clipboard_copy).toHaveBeenCalledWith('%{booking_ref}');
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success' }),
        );
    });

    it('should resolve the active trigger from the template groups', () => {
        template_groups.set([
            {
                name: 'Bookings',
                items: [{ id: 'created', name: 'Created' }],
            },
        ]);
        spectator.component.model.update((m) => ({
            ...m,
            trigger: 'created',
        }));

        expect(spectator.component.active_trigger()).toEqual(
            expect.objectContaining({ id: 'created', name: 'Created' }),
        );
    });

    it('should show an error, not reject, when no building is set', async () => {
        await expect(spectator.component.save()).resolves.toBeUndefined();

        expect(saveTemplate).not.toHaveBeenCalled();
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: i18n('COMMON.BUILDING_REQUIRED'),
            }),
        );
    });

    it('should show the saving state while the template saves', async () => {
        let finish: () => void = () => undefined;
        saveTemplate.mockReturnValueOnce(
            new Promise<void>((resolve) => (finish = resolve)),
        );
        spectator.component.model.update((m) => ({ ...m, zone_id: 'bld-1' }));
        spectator.detectChanges();

        const saving = spectator.component.save();
        spectator.detectChanges();
        expect(spectator.query('app-spinner')).toBeTruthy();
        // The page behind the overlay
        const page = spectator.element.firstElementChild as HTMLElement;
        expect(page.inert).toBe(true);

        finish();
        await saving;
        spectator.detectChanges();
        expect(spectator.query('app-spinner')).toBeFalsy();
    });

    it('should save the template with extracted text and navigate away', async () => {
        spectator.component.model.update((m) => ({
            ...m,
            subject: 'Subject',
            html: '<p>Body</p>',
            zone_id: 'bld-1',
        }));

        await spectator.component.save();

        expect(saveTemplate).toHaveBeenCalledWith(
            expect.objectContaining({
                subject: 'Subject',
                html: '<p>Body</p>',
                text: 'Body',
                zone_id: 'bld-1',
            }),
            undefined,
        );
        expect(navigate).toHaveBeenCalledWith(['/email-templates']);
    });

    it('should pass the previous zone when the building changes', async () => {
        spectator.component.template.set({
            id: 'template-1',
            zone_id: 'bld-0',
        } as any);
        spectator.component.model.update((m) => ({
            ...m,
            zone_id: 'bld-1',
            html: '<p>x</p>',
            subject: 'S',
        }));

        await spectator.component.save();

        expect(saveTemplate).toHaveBeenCalledWith(expect.anything(), 'bld-0');
    });
});
