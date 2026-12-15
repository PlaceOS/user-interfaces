import { Dialog } from '@angular/cdk/dialog';
import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { DayViewComponent } from './day-view.component';
import { EventBookModalComponent } from './event-book-modal.component';

function canLeaveRooms() {
    const meeting = inject(Dialog).openDialogs.find(
        (ref) => ref.componentInstance instanceof EventBookModalComponent,
    )?.componentInstance;
    return meeting instanceof EventBookModalComponent
        ? meeting.requestClose()
        : true;
}

export const ROUTES: Routes = [
    {
        path: '',
        component: DayViewComponent,
        canDeactivate: [canLeaveRooms],
        title: 'Room Bookings',
    },
    { path: '**', redirectTo: '' },
];
