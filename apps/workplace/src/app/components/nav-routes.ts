import { computed, inject } from '@angular/core';
import { i18n, settingSignal, userSignal } from '@placeos/common';
import { PaymentsService } from '@placeos/payments';
import { FEATURE_MENU_ITEMS } from './menu-items';

/** Item of the `menu_embeds` setting */
export interface TopMenuEmbedItem {
    id: string;
    name: string;
    url: string;
    icon?: string;
    external?: boolean;
}

/** Link of the top menu or the sidebar */
export interface NavRoute {
    id: string;
    route: string;
    url?: string;
    icon: string;
    name: string;
    embed?: boolean;
    external?: boolean;
}

/**
 * Links that the user can see in the top menu and the sidebar: home, the
 * enabled feature pages and the `menu_embeds` items. Call it in an injection
 * context.
 */
export function navRoutes() {
    const payments = inject(PaymentsService);
    const user = userSignal();
    const feature_list = settingSignal<string[]>('features', []);
    const feature_groups = settingSignal<Record<string, string[]>>(
        'feature_groups',
        {},
    );
    const default_page = settingSignal('default_route', '/landing');
    const menu_embeds = settingSignal<TopMenuEmbedItem[]>('menu_embeds', []);

    /** Features of the user. `payments` also needs a payment driver */
    const features = computed(() => {
        const groups = user().groups;
        const limits = feature_groups();
        return feature_list().filter(
            (name) =>
                (!limits[name]?.length ||
                    limits[name].find((_) => groups.includes(_))) &&
                (name !== 'payments' || payments.is_enabled()),
        );
    });

    const routes = computed<NavRoute[]>(() => [
        {
            id: 'home',
            route: default_page(),
            icon: 'home',
            name: i18n('APP.WORKPLACE.MENU_HOME'),
        },
        ...FEATURE_MENU_ITEMS.map((item) => ({
            id: item.id,
            route: item.route,
            icon: item.icon,
            name: i18n(item.name),
        })),
        ...menu_embeds()
            .filter((item) => item?.id && item?.name && item?.url)
            .map((item) => ({
                id: `embed-${item.id}`,
                route: item.external
                    ? item.url
                    : `/embedded/${encodeURIComponent(item.id)}`,
                url: item.external ? item.url : undefined,
                icon: item.icon || 'open_in_browser',
                name: item.name,
                embed: true,
                external: !!item.external,
            })),
    ]);

    const visible_routes = computed(() => {
        const active = features();
        return routes().filter(
            (route) =>
                route.embed || route.id === 'home' || active.includes(route.id),
        );
    });

    return { default_page, features, routes, visible_routes };
}
