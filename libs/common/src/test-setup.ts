import { defineGlobalsInjections } from '@ngneat/spectator';
import { TextDecoder, TextEncoder } from 'util';

import { setNotifyLogging } from './lib/notifications';
import { installTestStorage } from './test-storage';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
installTestStorage();

setNotifyLogging(false);

defineGlobalsInjections({});
