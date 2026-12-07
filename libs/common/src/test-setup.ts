import { defineGlobalsInjections } from '@ngneat/spectator';
import { TextDecoder, TextEncoder } from 'util';

import { setNotifyOutlet } from './lib/notifications';
import { installTestStorage } from './test-storage';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as any;
installTestStorage();

setNotifyOutlet(null, true);

// Spectator turns off TestBed teardown by default. Without it, component
// timers keep running after the test file ends and fail on a missing DOM.
defineGlobalsInjections({ teardown: { destroyAfterEach: true } });
