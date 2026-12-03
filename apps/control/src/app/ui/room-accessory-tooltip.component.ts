import { Component, computed, inject } from '@angular/core';
import {
    CustomTooltipData,
    IconComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { execCommand } from '../exec-command';
import { popupColumnClasses } from './popup-columns';

import { ControlStateService } from '../control-state.service';

@Component({
    selector: 'room-accessory-tooltip',
    template: `
        <div
            class="bg-base-100 my-2 flex flex-col items-center space-y-2 overflow-x-hidden overflow-y-auto rounded-sm p-2 shadow-sm max-sm:my-0 max-sm:flex-1 max-sm:rounded-none max-sm:shadow-none sm:max-h-[65vh]"
        >
            <h3
                class="bg-base-200 sticky top-0 z-20 w-full rounded-sm px-4 py-2 text-xl font-medium shadow-[0_-0.5rem_0_var(--base-100)] max-sm:hidden"
            >
                {{ 'APP.CONTROL.ACCESSORIES' | translate }}
            </h3>
            @if (list()?.length) {
                <div class="grid w-full gap-2" [class]="columns()">
                    @for (item of list(); track item) {
                        <div
                            class="border-base-300 flex w-full min-w-[20rem] items-center space-x-2 rounded-sm border p-2 max-sm:min-w-0"
                        >
                            <div class="flex-1 pr-8 pl-2 font-medium">
                                {{ item.name }}
                            </div>
                            @for (ctrl of item.controls; track ctrl) {
                                <button
                                    state
                                    icon
                                    ripple
                                    class="border-primary text-primary rounded-sm border border-solid"
                                    (click)="
                                        performAction(item.name, ctrl.name)
                                    "
                                    [attr.aria-label]="ctrl.name"
                                    [appTooltip]="ctrl.name"
                                >
                                    <icon aria-hidden="true">{{
                                        ctrl.icon
                                    }}</icon>
                                </button>
                            }
                        </div>
                    }
                </div>
            } @else {
                <div class="flex items-center justify-center p-8">
                    <p>{{ 'APP.CONTROL.ACCESSORIES_EMPTY' | translate }}</p>
                </div>
            }
        </div>
    `,
    styles: [``],
    imports: [TranslatePipe, IconComponent, TooltipDirective],
})
export class RoomAccessoryTooltipComponent {
    private _state = inject(ControlStateService);
    private _tooltip = inject(CustomTooltipData);

    public readonly list = this._state.room_accessories;
    /** Grid column classes. One column for each 5 accessories, up to 3 */
    public readonly columns = computed(() =>
        popupColumnClasses(this.list()?.length ?? 0, 5),
    );
    /** Close the tooltip */
    public readonly close = () => this._tooltip.close();

    public get id(): string {
        return this._state.id;
    }

    public performAction(name: string, method: string) {
        return execCommand(this.id, 'System', 'accessory_exec', [name, method]);
    }
}
