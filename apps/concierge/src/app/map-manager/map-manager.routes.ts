import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { OrganisationService } from '@placeos/common';
import { unsavedChangesGuard } from '../ui/unsaved-changes.guard';
import { MapManagementService } from './map-management.service';
import { MapManagerComponent } from './map-manager.component';

/**
 * Sends a visit to the 3D page of a level to the list of maps when
 * converting maps to 3D is turned off. The setting can come from the
 * organisation or the building, so it is read once those have loaded.
 */
export const convert3dGuard: CanActivateFn = async () => {
    const manager = inject(MapManagementService);
    const router = inject(Router);
    await inject(OrganisationService).waitUntilInitialised();
    return (
        manager.can_convert_3d() || router.createUrlTree(['/map-management'])
    );
};

export const ROUTES: Routes = [
    { path: '', component: MapManagerComponent, title: 'Map Management' },
    {
        path: ':level_id/3d',
        title: 'Map Management',
        loadComponent: () =>
            import('./map-3d-page.component').then((m) => m.Map3DPageComponent),
        canActivate: [convert3dGuard],
        canDeactivate: [unsavedChangesGuard],
    },
    {
        path: ':level_id',
        title: 'Map Management',
        loadComponent: () =>
            import('./map-editor-page.component').then(
                (m) => m.MapEditorPageComponent,
            ),
        canDeactivate: [unsavedChangesGuard],
    },
];
