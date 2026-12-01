import { defineGlobalsInjections } from '@ngneat/spectator';
import { setNotifyLogging } from 'libs/common/src/lib/notifications';
import { installTestStorage } from 'libs/common/src/test-storage';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { MockPipe } from 'ng-mocks';
import { TextDecoder, TextEncoder } from 'util';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
installTestStorage();

setNotifyLogging(false);

defineGlobalsInjections({
    declarations: [MockPipe(TranslatePipe)],
});
