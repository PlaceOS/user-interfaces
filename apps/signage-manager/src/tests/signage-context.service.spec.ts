import { Dialog } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    clearToasts,
    OrganisationService,
    SettingsService,
    toasts,
} from '@placeos/common';
import { type GroupsCurrentGroup } from '@placeos/ts-client';
import { SignageContextService } from '../app/signage-context.service';
import { SignageGroupFeatures } from '../app/signage-features';
import { signageGroup } from './signage-test-models';

vi.mock('@placeos/ts-client', { spy: true });

describe('SignageContextService', () => {
    const settings = {
        get: vi.fn(),
        signal: (_name: string, default_value?: unknown) =>
            signal(default_value),
    };
    const org = {
        initialised: signal(true),
        organisation: { id: 'org-1' },
    };
    const dialog = {
        open: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
        settings.get.mockReturnValue(false);
        TestBed.configureTestingModule({
            providers: [
                { provide: SettingsService, useValue: settings },
                { provide: OrganisationService, useValue: org },
                { provide: Dialog, useValue: dialog },
            ],
        });
    });

    function createService() {
        return TestBed.inject(SignageContextService);
    }

    describe('group feature flags', () => {
        it('lets a group narrow the global features', () => {
            const service = createService();
            const global = signal<string[]>(['templates', 'ai-generation']);
            const group = signal<SignageGroupFeatures>({});
            Object.defineProperty(service, 'global_features', {
                value: global,
            });
            Object.defineProperty(service, 'group_features', { value: group });

            expect(service.features()).toEqual(['templates', 'ai-generation']);

            group.set({ features: ['ai-generation', 'ai-editing'] });
            expect(service.features()).toEqual(['ai-generation']);
            expect(service.templates_enabled()).toBe(false);
            expect(service.hasFeature('ai-editing')).toBe(false);
        });

        it('blocks template changes when template editing is off', () => {
            const service = createService();
            Object.defineProperty(service, 'can_create', {
                value: () => true,
            });
            Object.defineProperty(service, 'features', {
                value: () => ['templates'],
            });

            expect(service.can_create()).toBe(true);
            expect(service.can_create_templates()).toBe(false);
        });
    });

    describe('query params', () => {
        it('scopes display queries to the group, or to the organisation for "All groups"', () => {
            const service = createService();
            const group_id = signal('');
            Object.defineProperty(service, 'api_group_id', {
                value: group_id,
            });

            expect(service.orgZoneQueryParams({ limit: 5 })).toEqual({
                limit: 5,
                zone_id: ['org-1'],
            });
            group_id.set('g1');
            expect(service.orgZoneQueryParams({ limit: 5 })).toEqual({
                limit: 5,
                group_id: 'g1',
            });
        });

        it('adds child group content only for a selected group that includes it', () => {
            const service = createService();
            const group_id = signal('g1');
            Object.defineProperty(service, 'api_group_id', {
                value: group_id,
            });

            expect(service.contentQueryParams({ q: 'a' })).toEqual({
                q: 'a',
                group_id: 'g1',
            });
            service.setIncludeChildData(true);
            expect(service.contentQueryParams({ q: 'a' })).toEqual({
                q: 'a',
                group_id: 'g1',
                include_child_data: true,
            });
            group_id.set('');
            expect(service.contentQueryParams({ q: 'a' })).toEqual({ q: 'a' });
        });
    });

    describe('approval requests', () => {
        const group = {
            group: signageGroup({ id: 'group-1' }),
            permissions: 0,
        } satisfies GroupsCurrentGroup;

        function approvalFlow() {
            return {
                item_id: 'item-1',
                loading: signal(false),
                approve: vi.fn(),
                query: vi.fn(),
                list_approvers: vi.fn().mockResolvedValue([{ id: 'user-1' }]),
                pick: vi.fn().mockResolvedValue({
                    approver_id: 'user-1',
                    message: 'Please review',
                }),
                request: vi.fn().mockResolvedValue(undefined),
                requested: vi.fn(),
                no_groups_key: 'No group holds this item',
                no_approvers_key: 'No approvers could be loaded',
                error_key: 'Request failed',
                success_key: 'Request sent',
            };
        }

        beforeEach(() => clearToasts());

        it('warns and asks for no approver when no group holds the item', async () => {
            const service = createService();
            vi.spyOn(service, 'groupsHolding').mockResolvedValue([]);
            const flow = approvalFlow();

            await service.requestApproval(flow);

            expect(toasts()).toEqual([
                expect.objectContaining({
                    type: 'warn',
                    message: 'No group holds this item',
                }),
            ]);
            expect(flow.pick).not.toHaveBeenCalled();
            expect(flow.loading()).toBe(false);
        });

        it('still sends the request when the approvers fail to load', async () => {
            const service = createService();
            vi.spyOn(service, 'groupsHolding').mockResolvedValue([group]);
            const flow = approvalFlow();
            flow.list_approvers.mockRejectedValue(new Error('offline'));
            // With no approvers the picker offers only "Anyone"
            flow.pick.mockResolvedValue({
                approver_id: '',
                message: 'Please review',
            });

            await service.requestApproval(flow);

            expect(flow.pick).toHaveBeenCalledWith([]);
            expect(flow.request).toHaveBeenCalledWith(
                'group-1',
                'Please review',
                '',
            );
            expect(flow.requested).toHaveBeenCalledOnce();
            expect(toasts().map(({ message }) => message)).toEqual([
                'No approvers could be loaded',
                'Request sent',
            ]);
        });

        it('sends nothing when the user dismisses the approver picker', async () => {
            const service = createService();
            vi.spyOn(service, 'groupsHolding').mockResolvedValue([group]);
            const flow = approvalFlow();
            flow.pick.mockResolvedValue(undefined);

            await service.requestApproval(flow);

            expect(flow.pick).toHaveBeenCalledWith([{ id: 'user-1' }]);
            expect(flow.request).not.toHaveBeenCalled();
            expect(flow.requested).not.toHaveBeenCalled();
        });

        it('ignores a second request while the first one loads', async () => {
            const service = createService();
            const holding = vi
                .spyOn(service, 'groupsHolding')
                .mockResolvedValue([group]);
            const flow = approvalFlow();
            let approvers_loaded!: (approvers: { id: string }[]) => void;
            flow.list_approvers.mockReturnValue(
                new Promise((resolve) => (approvers_loaded = resolve)),
            );

            const first = service.requestApproval(flow);
            await vi.waitFor(() =>
                expect(flow.list_approvers).toHaveBeenCalled(),
            );
            const second = service.requestApproval(flow);
            approvers_loaded([{ id: 'user-1' }]);
            await Promise.all([first, second]);

            expect(holding).toHaveBeenCalledOnce();
            expect(flow.request).toHaveBeenCalledOnce();
        });
    });
});
