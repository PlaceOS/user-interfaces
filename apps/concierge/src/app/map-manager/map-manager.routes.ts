import { inject, Injector } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { firstValueWhere, OrganisationService } from '@placeos/common';
import { unsavedChangesGuard } from '../ui/unsaved-changes.guard';
import { MapManagementService } from './map-management.service';
import { MapManagerComponent } from './map-manager.component';

/**
 * Guard that sends a visit to the list of maps unless a setting allows the
 * page. The setting can come from the building, whose settings take effect a
 * moment after the organisation has loaded, so the guard waits for them.
 */
function settingGuard(
    allowed: (manager: MapManagementService) => boolean,
): CanActivateFn {
    return async () => {
        const manager = inject(MapManagementService);
        const router = inject(Router);
        const org = inject(OrganisationService);
        const injector = inject(Injector);
        await org.waitUntilInitialised();
        await firstValueWhere(
            org.active_settings_ready,
            (ready) => ready,
            injector,
        );
        return allowed(manager) || router.createUrlTree(['/map-management']);
    };
}

/** Closes the 3D page of a level when converting maps to 3D is turned off */
export const convert3dGuard = settingGuard((manager) =>
    manager.can_convert_3d(),
);

/** Closes the wayfinding page of a level when wayfinding is turned off */
export const wayfindingGuard = settingGuard((manager) => manager.wayfinding());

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
        path: ':level_id/wayfinding',
        title: 'Map Management',
        loadComponent: () =>
            import('./wayfinding-page.component').then(
                (m) => m.WayfindingPageComponent,
            ),
        canActivate: [wayfindingGuard],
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
