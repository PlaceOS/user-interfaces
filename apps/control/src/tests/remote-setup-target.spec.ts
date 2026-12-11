import { Router } from '@angular/router';

import { CONTROL_STORE_KEY } from '../app/control-store-key';
import { controlRemoteSetup } from '../app/remote-setup-target';

describe('controlRemoteSetup', () => {
    const navigate = vi.fn(() => Promise.resolve(true));
    const target = controlRemoteSetup({ navigate } as unknown as Router);

    afterEach(() => {
        localStorage.clear();
        navigate.mockClear();
    });

    it('should read the system from storage', () => {
        expect(target.system_id()).toBeNull();
        localStorage.setItem(CONTROL_STORE_KEY, 'sys-1');
        expect(target.system_id()).toBe('sys-1');
    });

    it('should set up the system through the bootstrap route', async () => {
        await target.apply({ system_id: 'sys-1' });
        expect(navigate).toHaveBeenCalledWith(['/bootstrap'], {
            queryParams: { system_id: 'sys-1' },
        });
    });

    it('should resolve false when the navigation does not go through', async () => {
        navigate.mockResolvedValueOnce(false);
        await expect(target.apply({ system_id: 'sys-1' })).resolves.toBe(false);
    });

    it('should clear the setup through the bootstrap route', async () => {
        await target.apply(null);
        expect(navigate).toHaveBeenCalledWith(['/bootstrap'], {
            queryParams: { clear: true },
        });
    });
});
