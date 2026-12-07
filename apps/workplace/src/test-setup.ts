import { installTestStorage } from 'libs/common/src/test-storage';
import { defineGlobalsInjections, Spectator } from '@ngneat/spectator';
import { setNotifyOutlet } from '@placeos/common';
import { TranslatePipe } from '@placeos/components';
import { MockPipe } from 'ng-mocks';
import { TextDecoder, TextEncoder } from 'util';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as any;
installTestStorage();

if (!Element.prototype.scrollTo) {
    Element.prototype.scrollTo = vi.fn();
}

if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = vi.fn();
}

// Under the zoneless unit-test builder, `fixture.detectChanges()` only
// refreshes views that were explicitly marked dirty. Plain host-property
// changes (`setHostInput`), overridden getters and reassigned signals do not
// mark the root view, so the main CD pass skips them while dev-mode
// `checkNoChanges` still catches the new value -> NG0100. Emulate zone.js's
// full dirty-check by marking the fixture root for check before every
// `detectChanges()`.
const _dom_spectator_proto: any = Object.getPrototypeOf(Spectator.prototype);
const _original_detect_changes = _dom_spectator_proto.detectChanges;
_dom_spectator_proto.detectChanges = function () {
    try {
        this.fixture?.componentRef?.changeDetectorRef?.markForCheck();
    } catch {
        // ignore - fixture may not expose a componentRef
    }
    return _original_detect_changes.apply(this, arguments);
};

setNotifyOutlet(null, true);

// Spectator turns off TestBed teardown by default. Without it, component
// timers keep running after the test file ends and fail on a missing DOM.
defineGlobalsInjections({
    declarations: [MockPipe(TranslatePipe)],
    teardown: { destroyAfterEach: true },
});
