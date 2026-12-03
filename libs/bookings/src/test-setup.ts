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

// Spectator turns off TestBed teardown by default, so services from earlier
// tests stay alive and their timers run in later tests. Destroy the testing
// module after each test so `ngOnDestroy` runs.
defineGlobalsInjections({
    declarations: [MockPipe(TranslatePipe)],
    teardown: { destroyAfterEach: true },
});
