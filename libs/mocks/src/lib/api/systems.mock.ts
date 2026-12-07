import { mockSystem } from '@placeos/ts-client/compat';

import { createRemoteDebugSystem } from '../realtime/remote-debug';
import { createRemoteSetupSystem } from '../realtime/remote-setup';
import {
    MOCK_PAGE_SIZE,
    mockId,
    persist,
    registerMockEndpoint,
} from '../session';
import { createSystem, moduleState } from '../systems-bindings.mock';
import { MOCK_SPACES } from './spaces.data';

/** Find the space with the given ID, or throw a 404 */
function findSpace(id: string) {
    const space = MOCK_SPACES.find((_) => _.id === id);
    if (!space) throw { status: 404 };
    return space;
}

export function registerMockSystems() {
    persist('spaces', MOCK_SPACES);
    MOCK_SPACES.forEach((space) => createSystem(space));
    createRemoteSetupSystem(MOCK_SPACES.map((space) => space.id));
    createRemoteDebugSystem();

    registerMockEndpoint({
        path: '/api/engine/v2/systems',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) => {
            const search = `${request.query_params?.q || ''}`.toLowerCase();
            const systems = MOCK_SPACES.filter(
                (space) =>
                    (!request.query_params?.zone_id ||
                        space.zones.includes(request.query_params.zone_id)) &&
                    (!search ||
                        `${space.display_name || ''} ${space.name}`
                            .toLowerCase()
                            .includes(search)),
            );
            if (request.query_params?.signage) {
                return systems.map((space) => ({
                    ...space,
                    signage: true,
                    display_name: space.display_name || space.name,
                    playlists: space.playlists || [],
                    zones: space.zones || [],
                }));
            }
            return systems;
        },
    });

    // Before `/systems/:id`, which would match `with_emails` as an ID
    registerMockEndpoint({
        path: '/api/engine/v2/systems/with_emails',
        method: 'GET',
        callback: (request) => {
            const emails = `${request.query_params?.in || ''}`
                .toLowerCase()
                .split(',')
                .filter(Boolean);
            return MOCK_SPACES.filter((space) =>
                emails.includes(`${space.email || ''}`.toLowerCase()),
            );
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/systems/:id',
        method: 'GET',
        callback: (request) => findSpace(request.route_params.id),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/systems',
        method: 'POST',
        callback: (request) => {
            const space = {
                zones: [],
                ...request.body,
                id: mockId('sys-'),
            };
            MOCK_SPACES.push(space);
            createSystem(space);
            return space;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/systems/:id',
        method: 'PATCH',
        callback: (request) =>
            Object.assign(findSpace(request.route_params.id), request.body, {
                id: request.route_params.id,
            }),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/systems/:id',
        method: 'DELETE',
        callback: (request) => {
            const space = findSpace(request.route_params.id);
            MOCK_SPACES.splice(MOCK_SPACES.indexOf(space), 1);
        },
    });

    // State of one module, such as `System_1`. The engine sends each value
    // as a JSON string.
    registerMockEndpoint({
        path: '/api/engine/v2/systems/:id/:module',
        method: 'GET',
        callback: (request) => {
            const parts = request.route_params.module.split('_');
            const index = Number(parts.pop()) || 1;
            const mod = mockSystem(request.route_params.id)?.[
                parts.join('_')
            ]?.[index - 1];
            if (!mod) throw { status: 404, message: 'Module not found' };
            return Object.fromEntries(
                Object.entries(moduleState(mod)).map(([key, value]) => [
                    key,
                    JSON.stringify(value),
                ]),
            );
        },
    });

    /** Modules of a mock system, named and ordered as `createSystem` adds them */
    const systemModules = (system_id: string) => {
        const system = mockSystem(system_id);
        if (!system) return [];
        const space = MOCK_SPACES.find((_) => _.id === system_id);
        return Object.entries(system)
            .filter(([, modules]) => Array.isArray(modules))
            .flatMap(([name, modules]) =>
                (modules as unknown[]).map((_, index) => ({
                    id: `mod-${system_id}-${name}-${index + 1}`,
                    name,
                    custom_name: '',
                    control_system_id: system_id,
                    control_system: { name: space?.name || '', zone_data: [] },
                    running: true,
                    connected: true,
                })),
            );
    };

    // Modules of one system, or modules of each mock space that match `q`
    registerMockEndpoint({
        path: '/api/engine/v2/modules',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) => {
            const system_id = request.query_params?.control_system_id;
            if (system_id) return systemModules(system_id);
            const search = `${request.query_params?.q || ''}`.toLowerCase();
            if (!search) return [];
            return MOCK_SPACES.flatMap((space) =>
                systemModules(space.id),
            ).filter((mod) => mod.name.toLowerCase().includes(search));
        },
    });
}
