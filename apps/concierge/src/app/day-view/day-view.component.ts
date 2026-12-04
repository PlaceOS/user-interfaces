import { Component } from '@angular/core';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { RoomBookingsComponent } from './room-bookings.component';

@Component({
    selector: '[app-new-dayview]',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="relative flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <room-bookings></room-bookings>
            </main>
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                background-color: var(--base-100);
            }

            @media print {
                :host {
                    display: none;
                }
            }
        `,
    ],
    imports: [ApplicationSidebarComponent, RoomBookingsComponent],
})
export class DayViewComponent {}
