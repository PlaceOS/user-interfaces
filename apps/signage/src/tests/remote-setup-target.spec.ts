import { Router } from '@angular/router';

import { signageRemoteSetup } from '../app/remote-setup-target';

describe('signageRemoteSetup', () => {
    const navigate = vi.fn(() => Promise.resolve(true));
    const target = signageRemoteSetup({ navigate } as unknown as Router);

    afterEach(() => {
        localStorage.clear();
        navigate.mockClear();
    });

    it('should send the display and the template to the bootstrap route', async () => {
        await target.apply({ system_id: 'sys-1', template_id: 'tpl-1' });
        expect(navigate).toHaveBeenCalledWith(['/bootstrap'], {
            queryParams: { display: 'sys-1', template: 'tpl-1' },
        });
        await target.apply(null);
        expect(navigate).toHaveBeenLastCalledWith(['/bootstrap'], {
            queryParams: { clear: true },
        });
    });

    it('should send only the display when no template is set', async () => {
        await target.apply({ system_id: 'sys-1' });

        expect(navigate).toHaveBeenCalledWith(['/bootstrap'], {
            queryParams: { display: 'sys-1' },
        });
    });

    it('should report the display this device is bootstrapped to', () => {
        expect(target.system_id()).toBeNull();

        localStorage.setItem('PlaceOS.SIGNAGE.display', 'sys-2');

        expect(target.system_id()).toBe('sys-2');
    });
});
