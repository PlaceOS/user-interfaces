import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    FullscreenModalShellComponent,
    SettingsToggleComponent,
    TranslatePipe,
} from '@placeos/components';
import { SignageGroupPermission } from '../signage-context.service';

/** Labels of the group permission bits, in display order */
export const GROUP_PERMISSION_FLAGS = [
    {
        key: 'read',
        label: 'SIGNAGE_MANAGER.PERM_READ',
        value: SignageGroupPermission.Read,
    },
    {
        key: 'create',
        label: 'SIGNAGE_MANAGER.PERM_CREATE',
        value: SignageGroupPermission.Create,
    },
    {
        key: 'update',
        label: 'SIGNAGE_MANAGER.PERM_UPDATE',
        value: SignageGroupPermission.Update,
    },
    {
        key: 'delete',
        label: 'COMMON.DELETE',
        value: SignageGroupPermission.Delete,
    },
    {
        key: 'operate',
        label: 'SIGNAGE_MANAGER.PERM_OPERATE',
        value: SignageGroupPermission.Operate,
    },
    {
        key: 'approve',
        label: 'COMMON.APPROVE',
        value: SignageGroupPermission.Approve,
    },
    {
        key: 'manage',
        label: 'SIGNAGE_MANAGER.PERM_MANAGE',
        value: SignageGroupPermission.Manage,
    },
    {
        key: 'share',
        label: 'SIGNAGE_MANAGER.PERM_SHARE',
        value: SignageGroupPermission.Share,
    },
];

/** Result of the group permissions modal */
export interface GroupPermissionsResult {
    permissions: number;
    deny: boolean;
}

@Component({
    selector: 'signage-group-permissions-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                data.title || ('SIGNAGE_MANAGER.PERMISSIONS' | translate)
            "
            (confirm)="save()"
        >
            <div class="flex flex-col gap-3">
                @for (permission of permissions; track permission.key) {
                    <settings-toggle
                        [label]="permission.label | translate"
                        [ngModel]="hasPermission(permission.value)"
                        (ngModelChange)="
                            setPermission(permission.value, $event)
                        "
                    />
                }
                @if (data.show_deny) {
                    <div class="border-base-300 mt-2 border-t pt-3">
                        <settings-toggle
                            [label]="
                                'SIGNAGE_MANAGER.PERM_DENY_SELECTED' | translate
                            "
                            [(ngModel)]="deny"
                        />
                    </div>
                }
            </div>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FullscreenModalShellComponent,
        FormsModule,
        SettingsToggleComponent,
        TranslatePipe,
    ],
})
export class SignageGroupPermissionsModalComponent {
    private readonly _dialog_ref =
        inject<
            DialogRef<
                GroupPermissionsResult,
                SignageGroupPermissionsModalComponent
            >
        >(DialogRef);
    public readonly data = inject<{
        title?: string;
        permissions: number;
        deny?: boolean;
        show_deny?: boolean;
    }>(DIALOG_DATA);
    public readonly permissions = GROUP_PERMISSION_FLAGS;
    public readonly value = signal(+this.data.permissions || 0);
    public readonly deny = signal(!!this.data.deny);

    public hasPermission(permission: number) {
        return (this.value() & permission) === permission;
    }

    public setPermission(permission: number, enabled: boolean) {
        const value = this.value();
        this.value.set(enabled ? value | permission : value & ~permission);
    }

    public save() {
        this._dialog_ref.close({
            permissions: this.value(),
            deny: this.deny(),
        });
    }
}

export function groupPermissionLabels(permissions: number) {
    return GROUP_PERMISSION_FLAGS.filter(
        (permission) =>
            ((+permissions || 0) & permission.value) === permission.value,
    ).map((permission) => permission.label);
}
