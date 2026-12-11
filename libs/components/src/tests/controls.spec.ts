import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem } from '@angular/cdk/menu';
import { Component, EnvironmentInjector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
    clearToasts,
    dismissToast,
    notify,
    setNotifyLogging,
    toasts,
} from 'libs/common/src/lib/notifications';

import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from '../lib/controls/autocomplete.component';
import { ChipListComponent } from '../lib/controls/chip-list.component';
import { InlineNoteComponent } from '../lib/controls/inline-note.component';
import { installMenuEscapeGuard } from '../lib/controls/menu-escape';
import { OptionComponent } from '../lib/controls/option.component';
import { installRipple } from '../lib/controls/ripple';
import { SelectComponent } from '../lib/controls/select.component';
import { TabsComponent } from '../lib/controls/tabs.component';
import { attachToastOutlet } from '../lib/controls/toast-outlet';
import { TooltipDirective } from '../lib/controls/tooltip.directive';

describe('ChipListComponent', () => {
    it('should remove one item for a held Backspace', () => {
        const chips =
            TestBed.createComponent(ChipListComponent).componentInstance;
        chips.value.set(['a', 'b', 'c']);
        const input = document.createElement('input');
        const backspace = (repeat: boolean) =>
            chips.onKeydown(
                new KeyboardEvent('keydown', { key: 'Backspace', repeat }),
                input,
            );
        backspace(false);
        backspace(true);
        backspace(true);
        expect(chips.value()).toEqual(['a', 'b']);
    });
});

@Component({
    template: `
        <app-select placeholder="Level" [attr.aria-label]="label()">
            <app-option value="1">One</app-option>
        </app-select>
    `,
    imports: [SelectComponent, OptionComponent],
})
class LabelledSelectComponent {
    public readonly label = signal<string | null>(null);
}

@Component({
    template: `
        <app-select placeholder="Building" value="">
            <app-option value="">All buildings</app-option>
            <app-option value="b1">Building 1</app-option>
        </app-select>
        <app-select placeholder="Charge code">
            <app-option class="hidden"></app-option>
            <app-option value="c1">Code 1</app-option>
        </app-select>
    `,
    imports: [SelectComponent, OptionComponent],
})
class EmptyValueSelectComponent {}

describe('SelectComponent', () => {
    it('should show an option with an empty value instead of the placeholder', async () => {
        const fixture = TestBed.createComponent(EmptyValueSelectComponent);
        await fixture.whenStable();
        fixture.detectChanges();
        const [building, code] =
            fixture.nativeElement.querySelectorAll('app-select');
        expect(building.querySelector('.select-placeholder')).toBeNull();
        expect(building.textContent).toContain('All buildings');
        // An option without a label still leaves the placeholder
        expect(code.querySelector('.select-placeholder')).not.toBeNull();
    });

    it('should keep a label that the page sets after the placeholder', async () => {
        const fixture = TestBed.createComponent(LabelledSelectComponent);
        const select = () =>
            fixture.nativeElement.querySelector('app-select') as HTMLElement;
        await fixture.whenStable();
        expect(select().getAttribute('aria-label')).toBe('Level');
        fixture.componentInstance.label.set('Floor level');
        await fixture.whenStable();
        // A later render must not write the placeholder again
        fixture.detectChanges();
        expect(select().getAttribute('aria-label')).toBe('Floor level');
    });
});

@Component({
    template: `
        <app-select
            placeholder="Rooms"
            multiple
            [compareWith]="byId"
            [formControl]="rooms"
        >
            <app-option [value]="{ id: 'r1' }">Room 1</app-option>
            <app-option [value]="{ id: 'r2' }">Room 2</app-option>
        </app-select>
        <app-select
            placeholder="Level"
            [formControl]="level"
            (selectionChange)="changes.push($event.value)"
        >
            <app-option value="L1">Level 1</app-option>
            <app-option value="L2">Level 2</app-option>
        </app-select>
    `,
    imports: [SelectComponent, OptionComponent, ReactiveFormsModule],
})
class FormSelectComponent {
    public readonly rooms = new FormControl<{ id: string }[]>([]);
    public readonly level = new FormControl<string | null>(null);
    public readonly changes: unknown[] = [];
    public readonly byId = (a: unknown, b: unknown) =>
        (a as { id: string })?.id === (b as { id: string })?.id;
}

describe('SelectComponent with a form control', () => {
    async function setup() {
        const fixture = TestBed.createComponent(FormSelectComponent);
        await fixture.whenStable();
        const [rooms, level] = Array.from<HTMLElement>(
            fixture.nativeElement.querySelectorAll('app-select'),
        );
        /** Click the option with the text in the open panel of the select */
        const pick = async (select: HTMLElement, text: string) => {
            const panel = document.getElementById(
                select.getAttribute('aria-controls')!,
            )!;
            Array.from(panel.querySelectorAll<HTMLElement>('app-option'))
                .find((option) => option.textContent!.trim() === text)!
                .click();
            await fixture.whenStable();
        };
        const key = async (select: HTMLElement, key: string) => {
            const event = new KeyboardEvent('keydown', {
                key,
                bubbles: true,
                cancelable: true,
            });
            select.dispatchEvent(event);
            await fixture.whenStable();
            return event;
        };
        return {
            fixture,
            form: fixture.componentInstance,
            rooms,
            level,
            pick,
            key,
        };
    }

    it('should pick one value, close and tell the form', async () => {
        const { fixture, form, level, pick } = await setup();
        level.click();
        await fixture.whenStable();
        expect(level.getAttribute('aria-expanded')).toBe('true');

        await pick(level, 'Level 2');

        expect(form.level.value).toBe('L2');
        expect(form.level.touched).toBe(true);
        expect(form.changes).toEqual(['L2']);
        expect(level.getAttribute('aria-expanded')).toBe('false');
        expect(level.textContent).toContain('Level 2');
    });

    it('should toggle values in a multiple select and keep it open', async () => {
        const { fixture, form, rooms, pick } = await setup();
        // compareWith matches a value from the form to its option
        form.rooms.setValue([{ id: 'r2' }]);
        rooms.click();
        await fixture.whenStable();

        await pick(rooms, 'Room 1');
        expect(form.rooms.value).toEqual([{ id: 'r2' }, { id: 'r1' }]);
        await pick(rooms, 'Room 2');
        expect(form.rooms.value).toEqual([{ id: 'r1' }]);

        expect(rooms.getAttribute('aria-expanded')).toBe('true');
        expect(rooms.textContent).toContain('Room 1');
        expect(rooms.textContent).not.toContain('Room 2');
    });

    it('should open from the keyboard, but not while the form disables it', async () => {
        const { fixture, form, level, key } = await setup();
        form.level.disable();
        await fixture.whenStable();
        level.click();
        await key(level, 'ArrowDown');
        expect(level.getAttribute('aria-expanded')).toBe('false');
        expect(level.getAttribute('tabindex')).toBe('-1');

        form.level.enable();
        await key(level, 'ArrowDown');
        expect(level.getAttribute('aria-expanded')).toBe('true');
        // Escape closes the select, not the dialog that it is in
        const dialog_escapes = vi.fn();
        fixture.nativeElement.addEventListener('keydown', dialog_escapes);
        const escape = await key(level, 'Escape');
        expect(escape.defaultPrevented).toBe(true);
        expect(dialog_escapes).not.toHaveBeenCalled();
        expect(level.getAttribute('aria-expanded')).toBe('false');
    });
});

@Component({
    template: `
        <input name="text" [appAutocomplete]="names" [formControl]="text" />
        <app-autocomplete #names="appAutocomplete">
            @for (name of options(); track name) {
                <app-option [value]="name">{{ name }}</app-option>
            }
        </app-autocomplete>
        <input name="user" [appAutocomplete]="users" [formControl]="user" />
        <app-autocomplete #users="appAutocomplete" [displayWith]="userName">
            <app-option [value]="{ name: 'Ada' }">Ada Lovelace</app-option>
        </app-autocomplete>
    `,
    imports: [
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        ReactiveFormsModule,
    ],
})
class AutocompleteHostComponent {
    public readonly options = signal(['Alpha', 'Beta']);
    public readonly text = new FormControl('');
    public readonly user = new FormControl('');
    public readonly userName = (user: { name: string }) => user.name;
}

describe('AutocompleteComponent', () => {
    async function setup() {
        const fixture = TestBed.createComponent(AutocompleteHostComponent);
        await fixture.whenStable();
        const input = (name: string) =>
            fixture.nativeElement.querySelector(
                `input[name=${name}]`,
            ) as HTMLInputElement;
        const key = async (element: HTMLElement, key: string) => {
            // The CDK key manager reads the key code
            const keyCode = { ArrowDown: 40, Enter: 13, Escape: 27 }[key];
            const event = new KeyboardEvent('keydown', {
                key,
                keyCode,
                bubbles: true,
                cancelable: true,
            });
            element.dispatchEvent(event);
            await fixture.whenStable();
            return event;
        };
        const focus = async (element: HTMLElement) => {
            element.dispatchEvent(new Event('focus'));
            await fixture.whenStable();
        };
        return { fixture, host: fixture.componentInstance, input, key, focus };
    }

    it('should write the picked option into the input and its form control', async () => {
        const { host, input, key, focus } = await setup();
        const text = input('text');
        await focus(text);
        expect(text.getAttribute('aria-expanded')).toBe('true');

        await key(text, 'ArrowDown');
        await key(text, 'ArrowDown');
        await key(text, 'Enter');

        expect(text.value).toBe('Beta');
        expect(host.text.value).toBe('Beta');
        expect(text.getAttribute('aria-expanded')).toBe('false');
    });

    it('should write the text from displayWith for an object value', async () => {
        const { fixture, host, input, focus } = await setup();
        const user = input('user');
        await focus(user);
        document
            .getElementById(user.getAttribute('aria-controls')!)!
            .querySelector<HTMLElement>('app-option')!
            .click();
        await fixture.whenStable();

        expect(user.value).toBe('Ada');
        expect(host.user.value).toBe('Ada');
    });

    it('should leave Escape to the dialog while there are no suggestions', async () => {
        const { fixture, host, input, key, focus } = await setup();
        const text = input('text');
        const dialog_escapes = vi.fn();
        fixture.nativeElement.addEventListener('keydown', dialog_escapes);
        host.options.set([]);
        await fixture.whenStable();
        await focus(text);
        expect(text.getAttribute('aria-expanded')).toBe('false');
        expect((await key(text, 'Escape')).defaultPrevented).toBe(false);
        expect(dialog_escapes).toHaveBeenCalledTimes(1);

        host.options.set(['Alpha']);
        await fixture.whenStable();
        expect(text.getAttribute('aria-expanded')).toBe('true');
        expect((await key(text, 'Escape')).defaultPrevented).toBe(true);
        expect(dialog_escapes).toHaveBeenCalledTimes(1);
        expect(text.getAttribute('aria-expanded')).toBe('false');
    });
});

@Component({
    template: `<app-tabs
        [labels]="['Day', 'Week', 'Month']"
        [(selectedIndex)]="index"
    />`,
    imports: [TabsComponent],
})
class TabsHostComponent {
    public index = 0;
}

describe('TabsComponent', () => {
    it('should select a tab on click and move through the tabs with the keyboard', async () => {
        const fixture = TestBed.createComponent(TabsHostComponent);
        await fixture.whenStable();
        const list: HTMLElement =
            fixture.nativeElement.querySelector('app-tabs');
        const tabs = Array.from(
            list.querySelectorAll<HTMLElement>('[role=tab]'),
        );
        /** Press a key on the focused tab, as a user does */
        const key = async (key: string) => {
            const event = new KeyboardEvent('keydown', {
                key,
                bubbles: true,
                cancelable: true,
            });
            document.activeElement!.dispatchEvent(event);
            await fixture.whenStable();
            return event;
        };
        /** Index of the selected tab, after checking that focus and tab order follow it */
        const selected = () => {
            const index = fixture.componentInstance.index;
            expect(document.activeElement).toBe(tabs[index]);
            expect(tabs.map((tab) => tab.tabIndex)).toEqual(
                tabs.map((_, i) => (i === index ? 0 : -1)),
            );
            expect(tabs[index].getAttribute('aria-selected')).toBe('true');
            return index;
        };

        tabs[2].focus();
        tabs[2].click();
        await fixture.whenStable();
        expect(selected()).toBe(2);

        // The arrows wrap at the ends and move the focus with the selection
        await key('ArrowRight');
        expect(selected()).toBe(0);
        await key('ArrowLeft');
        expect(selected()).toBe(2);
        await key('Home');
        expect(selected()).toBe(0);
        await key('End');
        expect(selected()).toBe(2);

        expect((await key('a')).defaultPrevented).toBe(false);
        expect(fixture.componentInstance.index).toBe(2);
    });
});

@Component({
    template: `
        <app-inline-note type="warning">Down</app-inline-note>
        <app-inline-note type="error" icon="block">Blocked</app-inline-note>
    `,
    imports: [InlineNoteComponent],
})
class InlineNotesComponent {}

describe('InlineNoteComponent', () => {
    it('should colour the panel by type and use the icon of the type by default', async () => {
        const fixture = TestBed.createComponent(InlineNotesComponent);
        await fixture.whenStable();
        fixture.detectChanges();
        const [warning, error] = fixture.nativeElement.querySelectorAll(
            'app-inline-note',
        ) as HTMLElement[];
        const panel = (note: HTMLElement) =>
            note.querySelector('icon')!.parentElement!;
        expect(panel(warning).classList).toContain('bg-warning');
        expect(warning.querySelector('icon')!.textContent).toContain('warning');
        expect(panel(error).classList).toContain('bg-error');
        expect(error.querySelector('icon')!.textContent).toContain('block');
        expect(error.textContent).toContain('Blocked');
    });
});

@Component({ template: 'Dialog' })
class EmptyDialogComponent {}

describe('attachToastOutlet', () => {
    let announce: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        setNotifyLogging(false);
        announce = vi
            .spyOn(TestBed.inject(LiveAnnouncer), 'announce')
            .mockResolvedValue();
        attachToastOutlet(TestBed.inject(EnvironmentInjector));
    });

    afterEach(() => {
        clearToasts();
        setNotifyLogging(true);
    });

    it('should not announce a toast again when a newer toast closes', () => {
        notify('error', 'Lasting', 'Reload', undefined, { duration: 0 });
        TestBed.tick();
        notify('success', 'Saved');
        TestBed.tick();
        dismissToast(toasts()[1].id);
        TestBed.tick();
        expect(announce).toHaveBeenCalledTimes(2);
    });

    it('should move the toasts above a dialog that opens after them', () => {
        notify('error', 'Lasting', 'Reload', undefined, { duration: 0 });
        TestBed.tick();
        TestBed.inject(Dialog).open(EmptyDialogComponent);
        const host = document.querySelector('.toast-pane')!.parentElement!;
        expect(host.parentElement!.lastElementChild).toBe(host);
    });
});

describe('installRipple', () => {
    it('should show the ripple without a new child element', () => {
        installRipple(document);
        const button = document.createElement('button');
        button.setAttribute('ripple', '');
        button.innerHTML = '<span>Label</span><span>Box</span>';
        document.body.append(button);
        button.lastElementChild!.dispatchEvent(
            new MouseEvent('pointerdown', { bubbles: true }),
        );
        // A new last child would change `space-x-*` margins during the press
        expect(button.classList).toContain('rippling');
        expect(button.children).toHaveLength(2);
        button.remove();
    });
});

@Component({
    template: `
        <button add [appTooltip]="text()">Add</button>
        <button menu aria-haspopup="menu" appTooltip="More">Menu</button>
    `,
    imports: [TooltipDirective],
})
class TooltipHostComponent {
    public readonly text = signal('+1');
}

describe('TooltipDirective', () => {
    it('should change the text while the tooltip shows', async () => {
        const fixture = TestBed.createComponent(TooltipHostComponent);
        await fixture.whenStable();
        fixture.nativeElement
            .querySelector('[add]')
            .dispatchEvent(new MouseEvent('mouseenter'));
        const panel = () => document.querySelector('.tooltip-panel');
        expect(panel()?.textContent).toBe('+1');
        fixture.componentInstance.text.set('+10');
        await fixture.whenStable();
        expect(panel()?.textContent).toBe('+10');
    });

    it('should stay after a press, unless the press opens a popup', async () => {
        const fixture = TestBed.createComponent(TooltipHostComponent);
        await fixture.whenStable();
        const press = (selector: string) => {
            const button = fixture.nativeElement.querySelector(selector);
            button.dispatchEvent(new MouseEvent('mouseenter'));
            button.dispatchEvent(new MouseEvent('pointerdown'));
            return document.querySelector('.tooltip-panel')?.textContent;
        };
        expect(press('[add]')).toBe('+1');
        fixture.nativeElement
            .querySelector('[add]')
            .dispatchEvent(new MouseEvent('mouseleave'));
        expect(press('[menu]')).toBeUndefined();
    });
});

@Component({
    template: `
        <button close>Close</button>
        <div cdkMenu><button cdkMenuItem>Edit</button></div>
    `,
    imports: [CdkMenu, CdkMenuItem],
})
class MenuDialogComponent {}

describe('installMenuEscapeGuard', () => {
    // Before the first dialog, as provideControls() does at startup
    beforeEach(() => installMenuEscapeGuard(document));

    /** Whether Escape on an element of a dialog with a menu closes the dialog. */
    function escapeClosesDialog(selector: string) {
        const ref = TestBed.inject(Dialog).open(MenuDialogComponent);
        TestBed.tick();
        let closed = false;
        ref.closed.subscribe(() => (closed = true));
        document.querySelector(selector)!.dispatchEvent(
            new KeyboardEvent('keydown', {
                key: 'Escape',
                keyCode: 27,
                bubbles: true,
                cancelable: true,
            }),
        );
        const result = closed;
        ref.close();
        return result;
    }

    it('should keep the dialog open when Escape is for a menu in it', () => {
        expect(escapeClosesDialog('[cdkMenuItem]')).toBe(false);
    });

    it('should still close the dialog on Escape outside a menu', () => {
        expect(escapeClosesDialog('[close]')).toBe(true);
    });
});
