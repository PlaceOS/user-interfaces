import { computed, inject, Injectable, resource } from '@angular/core';
import { signage_plugins, type SignagePlugin } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { decodeEntityNames } from './shared/decode-entity-names.util';
import { byName } from './shared/paged-search';
import { SignageContextService } from './signage-context.service';

/** Plugins and widgets the selected group can use */
@Injectable({
    providedIn: 'root',
})
export class SignagePluginService {
    private readonly _context = inject(SignageContextService);

    // Every enabled plugin. The plugin index takes no group or zone, and
    // signage edits never change plugins, so these lists load once when the
    // lists can be queried. They do not follow the group or `changed()`.
    private _pluginResource(plugin_type: SignagePlugin['plugin_type']) {
        return resource({
            // Idle, with no plugins, until the lists can be queried
            params: () => this._context.canQueryLists() || undefined,
            loader: async ({ abortSignal }) => {
                try {
                    // The group features pick the plugins of the group
                    const result = await signage_plugins
                        .query(
                            { limit: 500, plugin_type },
                            { signal: abortSignal },
                        )
                        .then(orThrowPage);
                    return (result.data || [])
                        .filter((plugin: SignagePlugin) => plugin.enabled)
                        .map(decodeEntityNames)
                        .sort(byName);
                } catch {
                    return [] as SignagePlugin[];
                }
            },
        });
    }

    private readonly _plugins = this._pluginResource('plugin');
    private readonly _widgets = this._pluginResource('widget');
    /** Every enabled plugin, before group feature flags apply */
    public readonly all_plugins = computed(() => this._plugins.value() || []);
    /** Plugins the selected group can add to its media library */
    public readonly plugins = computed(() => {
        const allowed = this._context.group_features().available_plugins;
        const plugins = this.all_plugins();
        return allowed
            ? plugins.filter((plugin) => allowed.includes(plugin.id))
            : plugins;
    });
    public readonly widgets = computed(() => this._widgets.value() || []);

    /**
     * Find a plugin by ID, from every plugin and not only the group's.
     * Uses the loaded plugins first and only queries on a miss.
     */
    public async resolvePlugin(
        plugin_id: string,
    ): Promise<SignagePlugin | undefined> {
        if (!plugin_id) return undefined;
        const loaded = this.all_plugins().find(({ id }) => id === plugin_id);
        if (loaded) return loaded;
        const result = await signage_plugins
            .query({ limit: 500, plugin_type: 'plugin' })
            .then(orThrowPage)
            .catch(() => ({ data: [] as SignagePlugin[] }));
        return (result.data || []).find(({ id }) => id === plugin_id);
    }
}
