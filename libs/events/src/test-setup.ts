import { defineGlobalsInjections } from '@ngneat/spectator';
import { installTestStorage } from 'libs/common/src/test-storage';
import { MockPipe } from 'ng-mocks';
import { TextDecoder, TextEncoder } from 'util';

import { setNotifyLogging } from 'libs/common/src/lib/notifications';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
installTestStorage();

setNotifyLogging(false);

defineGlobalsInjections({
    declarations: [MockPipe(TranslatePipe)],
});
