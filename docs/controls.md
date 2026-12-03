# Shared controls

The applications do not use Angular Material. Use the controls in `libs/components/src/lib/controls` and the Angular CDK. Import the controls from `@placeos/components`. In `libs/components`, use a relative import.

The styles of the controls are in `shared/styles/application.css`, in the "Shared Controls" section. Tailwind utilities override them.

Do not add `@angular/material` again.

## Setup

Each application calls `provideControls()` in its providers. It does two things:

- It turns on the `ripple` attribute.
- It shows the toasts that `notify()` makes. The toast code loads with the first toast.

The `styles` of each application build include `@angular/cdk/overlay-prebuilt.css` and `@angular/cdk/a11y-prebuilt.css`.

## Controls

| Need | Use |
| --- | --- |
| Outlined form field | `<app-form-field>` (`FormFieldComponent`) |
| Drop-down list | `<app-select>` with `<app-option>` (`SelectComponent`, `OptionComponent`) |
| Custom text of a closed select | `<app-select-trigger>` (`SelectTriggerDirective`) |
| Suggestions for an input | `<app-autocomplete>` and `[appAutocomplete]` (`AutocompleteComponent`, `AutocompleteTriggerDirective`) |
| List of text items | `<app-chip-list>` (`ChipListComponent`) |
| Chips for other values | `.chip`, `.chip-text` and `.chip-action` elements |
| Tabs | `<app-tabs>` (`TabsComponent`), or `nav.tabs` with `a.tab` router links |
| Short help text | `[appTooltip]` (`TooltipDirective`). For rich content, use `[customTooltip]` |
| Busy indicator | `<app-spinner>` (`SpinnerComponent`) or `<app-progress-bar>` (`ProgressBarComponent`) |
| Info, warning or error message in the page | `<app-inline-note>` (`InlineNoteComponent`) |
| Press effect | `ripple` attribute. No import is necessary |
| Dialog | CDK `Dialog`, `DialogRef` and `DIALOG_DATA` from `@angular/cdk/dialog` |
| Dialog close button | `[appDialogClose]` (`DialogCloseDirective`) |
| Dialog heading | `[appDialogTitle]` (`DialogTitleDirective`) |
| Sheet at the bottom of the screen | `BottomSheet` service. It returns a CDK `DialogRef` |
| Menu | CDK menu: `[cdkMenuTriggerFor]`, `cdkMenu` and `cdkMenuItem` from `@angular/cdk/menu` |
| Notification | `notify()`, `notifySuccess()`, `notifyError()`, `notifyWarn()` and `notifyInfo()` from `@placeos/common` |
| Checkbox | `<input type="checkbox">` |
| On/off switch | `<input type="checkbox" role="switch">` |
| Radio buttons | `<input type="radio">` in an element with `role="radiogroup"` |
| Slider | `<input type="range">` |

## Form fields

Put the input, textarea or `app-select` directly in the `app-form-field`. Put the label in a `<label for>` above the field.

```html
<label for="title">{{ 'FORM.TITLE' | translate }}</label>
<app-form-field>
    <input id="title" formControlName="title" />
    <icon suffix>edit</icon>
    <div error>{{ 'FORM.TITLE_ERROR' | translate }}</div>
</app-form-field>
```

- The `[error]` element shows when the control is touched and not valid. The `[hint]` element shows at other times.
- The field gets the error state from the `ng-touched` and `ng-invalid` classes, or from a `[formField]` signal form control.
- The `no-subscript` class removes the space below the field.
- Other classes: `white`, `white-faded` and `rounded`.

## Select

```html
<app-form-field>
    <app-select [(ngModel)]="level" [placeholder]="'FORM.LEVEL' | translate">
        @for (item of levels(); track item.id) {
            <app-option [value]="item.id">{{ item.name }}</app-option>
        }
    </app-select>
</app-form-field>
```

- `multiple` makes the value an array.
- `[compareWith]` compares an option value with the selected value.
- `(selectionChange)` gives `{ value }`.
- An element with the `select-search` attribute shows above the options. The arrow keys, Enter, Escape and Tab in its input go to the select.
- Enter and Space click the active option. A `(click)` handler on an `app-option` runs for the keyboard and for the mouse.

## Autocomplete

```html
<input [appAutocomplete]="auto" [(ngModel)]="search" />
<app-autocomplete #auto="appAutocomplete" (optionSelected)="pick($event.value)">
    @for (user of users(); track user.id) {
        <app-option [value]="user">{{ user.name }}</app-option>
    }
</app-autocomplete>
```

Enter clicks the active option, as for a select. When the user picks an option, the input gets the text of a text or number value. Set `[displayWith]` to write other text. The model of the input does not get an object value. Use `(optionSelected)` for an object value.

## Inline notes

```html
<app-inline-note type="warning" icon="cloud_off">
    {{ 'ALERTS.NOT_CONNECTED' | translate }}
</app-inline-note>
```

- `type` is `info` (the default), `warning` or `error`. It sets the colours from the theme.
- `icon` sets the icon on the coloured panel. When it is empty, the note uses the icon of the type.
- The note does not announce itself. For a message that changes while the page is open, put it in an element with `role="status"`.

## Dialogs

```ts
const ref = this._dialog.open<Result, Data, MyModalComponent>(MyModalComponent, {
    data,
});
const result = await lastValueFrom(ref.closed);
```

- The type arguments are in the order result, data, component.
- `ref.closed` emits the result once. It emits `undefined` when the user closes the dialog with Escape or the backdrop.
- Style the dialog surface with `.cdk-dialog-container`. A `panelClass` goes on the overlay pane.

## Menus

```html
<button [cdkMenuTriggerFor]="menu" [cdkMenuPosition]="menu_positions">…</button>
<ng-template #menu>
    <div cdkMenu>
        <button cdkMenuItem (click)="edit()">…</button>
    </div>
</ng-template>
```

The default position is below the trigger. `MENU_POSITIONS_END` and `MENU_POSITIONS_ABOVE` change the side. For data in the menu, use `[cdkMenuTriggerData]` and `let-` variables on the `ng-template`.

## Notifications

`notify()` adds a toast to the `toasts` signal. Not more than 3 toasts show at a time. A toast closes after 5 seconds. Set `{ duration: 0 }` to keep it until the user closes it.

In tests, read `toasts()` and call `clearToasts()` between tests. Call `setNotifyLogging(false)` to stop the console log.
