import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem } from '@angular/cdk/menu';
import { Component, EnvironmentInjector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    clearToasts,
    dismissToast,
    notify,
    setNotifyLogging,
    toasts,
} from 'libs/common/src/lib/notifications';

import { ChipListComponent } from '../lib/controls/chip-list.component';
import { InlineNoteComponent } from '../lib/controls/inline-note.component';
import { installMenuEscapeGuard } from '../lib/controls/menu-escape';
import { OptionComponent } from '../lib/controls/option.component';
import { installRipple } from '../lib/controls/ripple';
import { SelectComponent } from '../lib/controls/select.component';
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
