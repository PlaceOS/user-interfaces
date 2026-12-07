import { installTestStorage } from 'libs/common/src/test-storage';
import { defineGlobalsInjections } from '@ngneat/spectator';
import { MockPipe } from 'ng-mocks';
import { TextDecoder, TextEncoder } from 'util';

import { setNotifyOutlet } from 'libs/common/src/lib/notifications';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as any;
installTestStorage();

setNotifyOutlet(null, true);

// Spectator turns off TestBed teardown by default. Without it, component
// timers keep running after the test file ends and fail on a missing DOM.
defineGlobalsInjections({
    declarations: [MockPipe(TranslatePipe)],
    teardown: { destroyAfterEach: true },
});
