import {
  CheckoutCancelledError,
  DialogCloseDirective,
  DialogTitleDirective,
  PAYMENT_CHECKOUT,
  PaymentEndedError,
  PaymentWindowClosedError,
  SpinnerComponent,
  openPaymentWindow
} from "./chunk-DMGE6OGS.js";
import {
  OPTION_HOST,
  OptionComponent,
  SelectComponent,
  SettingsToggleComponent,
  VirtualKeyboardComponent,
  provideValueAccessor
} from "./chunk-O6FKOE6A.js";
import {
  TooltipDirective
} from "./chunk-34RS2GRR.js";
import {
  CustomTooltipComponent
} from "./chunk-EUB4WUZE.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-7KB3HMFM.js";
import {
  MENU_POSITIONS_END,
  PANEL_POSITIONS,
  VIEWPORT_MARGIN
} from "./chunk-GTFL6VP5.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-FNGFQ7YZ.js";
import {
  CdkConnectedOverlay
} from "./chunk-X2TXSSK6.js";
import {
  hasMap3D
} from "./chunk-QKKOD4PD.js";
import {
  FormFieldComponent
} from "./chunk-GBRJP2X3.js";
import {
  SpacePipe,
  requestSpacesForZone,
  setHours
} from "./chunk-666WTNQH.js";
import {
  AnnounceDirective
} from "./chunk-3CLJ73XN.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-M2MZMHSU.js";
import {
  TranslatePipe
} from "./chunk-FB5NYR3Q.js";
import {
  FormField,
  disabled,
  email,
  form,
  required,
  validate
} from "./chunk-YY2UTXNC.js";
import {
  AbstractControl,
  DefaultValueAccessor,
  FormsModule,
  NG_VALIDATORS,
  NgControl,
  NgControlStatus,
  NgModel,
  RequiredValidator
} from "./chunk-JF7EGIEY.js";
import {
  AssetRequest,
  AsyncHandler,
  Booking,
  Calendar,
  CalendarEvent,
  CateringOrder,
  DEFAULT_SETTINGS,
  Desk,
  EMPTY_USER,
  ExternalCateringService,
  GuestUser,
  HotkeysService,
  LOCAL_TIMEZONE,
  MAP_FEATURE_DATA,
  MapService,
  MapsPeopleService,
  OrganisationService,
  SETTING_KEYS,
  SettingsService,
  Space,
  StaffUser,
  User,
  VERSION,
  Zone,
  addDays,
  addHours,
  addMinutes,
  alignDateToBookableHours,
  apiKey,
  appDetails,
  array,
  asset_categories_exports,
  asset_types_exports,
  assets_exports,
  authority,
  boolean,
  calculateDistance,
  call,
  checkRequest,
  cleanObject,
  currentUser,
  currentUserCanApprove,
  currentUserIsLoaded,
  currentUserLoaded,
  current_user,
  differenceInMinutes,
  endOfDay,
  errorMessage,
  filterResourcesFromRules,
  firstValueWhere,
  flatten,
  format,
  formatDuration,
  fromEventRecurrence,
  getAllDayTimeRange,
  getInvalidSignalFields,
  getItemWithKeys,
  getModule,
  getTimeInTimezone,
  getTimezoneOffsetString,
  getUnixTime,
  guardModelUndefinedWrites,
  i18n,
  integer,
  isAfter,
  isBefore,
  isEmptyUser,
  isJsonArray,
  isJsonRecord,
  isMobileSafari,
  isMock,
  isSameDay,
  isWithinBookableHours,
  json,
  jsonEqual,
  jsonRecord,
  jsonRecords,
  jsonStrings,
  jsonText,
  literal,
  localToTimezone,
  log,
  loggableError,
  metadata_exports,
  nullable,
  object,
  onFieldChange,
  operation,
  orThrow,
  orThrowPage,
  parameters,
  parseResponse,
  placeFetch,
  placeFetchJson,
  randomString,
  readAttendeeFlags,
  record,
  responseErrorMessage,
  rulesForResource,
  sameDayInTimezone,
  set,
  setDefaultCreator,
  setting,
  settingSignal,
  setupFormTimeSync,
  startOfDay,
  startOfMinute,
  string,
  stringToMinutes,
  systems_exports,
  toBookingRecurrence,
  toDate,
  toQueryString,
  toVisitorInternalOrExternal,
  token,
  union,
  unique,
  userSignal,
  user_group_names,
  users_exports
} from "./chunk-JAMINWIU.js";
import {
  IconComponent,
  SafePipe,
  notifyError,
  notifyInfo,
  notifySuccess,
  notifyWarn
} from "./chunk-EFAMNMJZ.js";
import {
  MAP_OVERLAY_CLASS
} from "./chunk-YRZDBVH7.js";
import {
  NavigationEnd,
  Router
} from "./chunk-CSLZZRNH.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  ContentChildren,
  DatePipe,
  Directive,
  ElementRef,
  EventEmitter,
  Injectable,
  Injector,
  Input,
  NgComponentOutlet,
  NgTemplateOutlet,
  NgZone,
  Output,
  Pipe,
  TemplateRef,
  UpperCasePipe,
  ViewChild,
  ViewChildren,
  afterRenderEffect,
  computed,
  contentChildren,
  debounced,
  effect,
  first,
  firstValueFrom,
  forwardRef,
  inject,
  input,
  linkedSignal,
  map,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuerySignal,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-TX5LQ3GR.js";
import {
  __export,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/endOfMinute.js
function endOfMinute(date, options) {
  const _date = toDate(date, options?.in);
  _date.setSeconds(59, 999);
  return _date;
}

// node_modules/date-fns/subHours.js
function subHours(date, amount, options) {
  return addHours(date, -amount, options);
}

// node_modules/qr/index.js
/*!
 * Copyright (c) 2023 Paul Miller (paulmillr.com)
 * SPDX-License-Identifier: MIT OR Apache-2.0
 */
var MAX_OUTPUT_SIZE = 1024;
var MAX_COMPACT_OUTPUT_SIZE = MAX_OUTPUT_SIZE * 4;
var BYTES = /* @__PURE__ */ (() => {
  const res = [];
  for (let ver = 1; ver <= 40; ver++) {
    let bits = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      const align = Math.floor(ver / 7) + 2;
      bits -= (25 * align - 10) * align - 55;
      if (ver >= 7)
        bits -= 36;
    }
    res.push(bits >>> 3);
  }
  return res;
})();
var ECC_LEVELS = ["low", "medium", "quartile", "high"];
var WORDS_PER_BLOCK = {
  low: [
    7,
    10,
    15,
    20,
    26,
    18,
    20,
    24,
    30,
    18,
    20,
    24,
    26,
    30,
    22,
    24,
    28,
    30,
    28,
    28,
    28,
    28,
    30,
    30,
    26,
    28,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30
  ],
  medium: [
    10,
    16,
    26,
    18,
    24,
    16,
    18,
    22,
    22,
    26,
    30,
    22,
    22,
    24,
    24,
    28,
    28,
    26,
    26,
    26,
    26,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28,
    28
  ],
  quartile: [
    13,
    22,
    18,
    26,
    18,
    24,
    18,
    22,
    20,
    24,
    28,
    26,
    24,
    20,
    30,
    24,
    28,
    28,
    26,
    30,
    28,
    30,
    30,
    30,
    30,
    28,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30
  ],
  high: [
    17,
    28,
    22,
    16,
    22,
    28,
    26,
    26,
    24,
    28,
    24,
    28,
    22,
    24,
    24,
    30,
    28,
    28,
    26,
    28,
    30,
    24,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30,
    30
  ]
};
var ECC_BLOCKS = {
  low: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  medium: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  quartile: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  high: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
};
var EC_CODE = { low: 1, medium: 0, quartile: 3, high: 2 };
var ALPHANUMERIC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
function alignmentPatterns(ver) {
  ver = asVersion(ver);
  if (ver === 1)
    return [];
  const last = 21 + 4 * (ver - 1) - 7;
  const count = Math.ceil((last - 6) / 28);
  let interval = Math.floor((last - 6) / count);
  if (interval % 2)
    interval += 1;
  else if ((last - 6) % count * 2 >= count)
    interval += 2;
  const res = [6];
  for (let m = 1; m < count; m++)
    res.push(last - (count - m) * interval);
  res.push(last);
  return res;
}
function formatBits(ecc, mask) {
  const data = EC_CODE[ecc] << 3 | mask;
  let d = data;
  for (let i = 0; i < 10; i++)
    d = d << 1 ^ (d >> 9) * 1335;
  return (data << 10 | d) ^ 21522;
}
function versionBits(ver) {
  let d = ver;
  for (let i = 0; i < 12; i++)
    d = d << 1 ^ (d >> 11) * 7973;
  return ver << 12 | d;
}
var MODE_BITS = { numeric: 1, alphanumeric: 2, byte: 4 };
var LENGTH_BITS = {
  numeric: [10, 12, 14],
  alphanumeric: [9, 11, 13],
  byte: [8, 16, 16]
};
var GF256 = /* @__PURE__ */ (() => {
  const exp = new Uint8Array(510);
  const log2 = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    exp[i] = exp[i + 255] = x;
    log2[x] = i;
    x <<= 1;
    if (x & 256)
      x ^= 285;
  }
  return { exp, log: log2 };
})();
function rsGenerator(eccWords) {
  const { exp: EXP, log: LOG } = GF256;
  const gen = new Uint8Array(eccWords);
  gen[eccWords - 1] = 1;
  for (let i = 0, root = 1; i < eccWords; i++) {
    for (let j = 0; j < eccWords; j++) {
      const c = gen[j];
      gen[j] = (c ? EXP[LOG[c] + LOG[root]] : 0) ^ (j + 1 < eccWords ? gen[j + 1] : 0);
    }
    root = EXP[LOG[root] + 1];
  }
  return gen;
}
var RS_CACHE = [];
function rsCached(eccWords) {
  let cached = RS_CACHE[eccWords];
  if (cached !== void 0)
    return cached;
  const gen = rsGenerator(eccWords);
  const { exp: EXP, log: LOG } = GF256;
  const mul = new Uint8Array(256 * eccWords);
  for (let f = 1; f < 256; f++) {
    const lf = LOG[f];
    const off = f * eccWords;
    for (let j = 0; j < eccWords; j++) {
      const c = gen[j];
      if (c)
        mul[off + j] = EXP[LOG[c] + lf];
    }
  }
  return RS_CACHE[eccWords] = { gen, mul };
}
function rsEcc(data, gen, mul) {
  const { exp: EXP, log: LOG } = GF256;
  const eccWords = gen.length;
  const res = new Uint8Array(eccWords);
  if (mul !== void 0) {
    const last = eccWords - 1;
    for (let i = 0; i < data.length; i++) {
      const off = (data[i] ^ res[0]) * eccWords;
      for (let j = 0; j < last; j++)
        res[j] = res[j + 1] ^ mul[off + j];
      res[last] = mul[off + last];
    }
    return res;
  }
  for (let i = 0; i < data.length; i++) {
    const f = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[eccWords - 1] = 0;
    if (f) {
      for (let j = 0; j < eccWords; j++)
        if (gen[j])
          res[j] ^= EXP[LOG[gen[j]] + LOG[f]];
    }
  }
  return res;
}
function capacity(ver, ecc) {
  const bytes = BYTES[ver - 1];
  const words = WORDS_PER_BLOCK[ecc][ver - 1];
  const numBlocks = ECC_BLOCKS[ecc][ver - 1];
  const blockLen = Math.floor(bytes / numBlocks) - words;
  const shortBlocks = numBlocks - bytes % numBlocks;
  return { words, numBlocks, shortBlocks, blockLen, capacity: (bytes - words * numBlocks) * 8 };
}
var err = (msg) => {
  throw new Error(msg);
};
function asVersion(ver) {
  if (typeof ver !== "number")
    throw new TypeError(`"ver" expected number, got type=${typeof ver}`);
  if (!Number.isSafeInteger(ver))
    throw new RangeError(`"ver" expected safe integer, got ${ver}`);
  if (ver < 1 || ver > 40)
    throw new RangeError(`Invalid version=${ver}. Expected number [1..40]`);
  return ver;
}
function detectType(str) {
  let type = "numeric";
  for (let i = 0; i < str.length; i++) {
    const v = ALNUM_VAL[str.charCodeAt(i)];
    if (!(v >= 0))
      return "byte";
    if (v > 9)
      type = "alphanumeric";
  }
  return type;
}
var ALNUM_VAL = /* @__PURE__ */ (() => {
  const t = new Int8Array(128).fill(-1);
  for (let i = 0; i < ALPHANUMERIC.length; i++)
    t[ALPHANUMERIC.charCodeAt(i)] = i;
  return t;
})();
function encodeData(ver, ecc, text, type, utf8) {
  const cap = capacity(ver, ecc);
  const lengthBits = LENGTH_BITS[type][Math.floor((ver + 7) / 17)];
  const dataLen = type === "byte" ? utf8.length : text.length;
  if (dataLen >= 1 << lengthBits)
    err("Capacity overflow");
  const bytes = new Uint8Array(cap.capacity >>> 3);
  let acc = 0;
  let accBits = 0;
  let bytePos = 0;
  const push = (value, len) => {
    acc = acc << len | value;
    for (accBits += len; accBits >= 8; )
      bytes[bytePos++] = acc >>> (accBits -= 8) & 255;
  };
  push(MODE_BITS[type], 4);
  push(dataLen, lengthBits);
  if (type === "numeric") {
    for (let i = 0; i < dataLen; i += 3) {
      const n = Math.min(3, dataLen - i);
      push(Number(text.slice(i, i + n)), [0, 4, 7, 10][n]);
    }
  } else if (type === "alphanumeric") {
    for (let i = 0; i + 1 < dataLen; i += 2)
      push(ALNUM_VAL[text.charCodeAt(i)] * 45 + ALNUM_VAL[text.charCodeAt(i + 1)], 11);
    if (dataLen & 1)
      push(ALNUM_VAL[text.charCodeAt(dataLen - 1)], 6);
  } else {
    for (let i = 0; i < utf8.length; i++)
      push(utf8[i], 8);
  }
  let bitPos = bytePos * 8 + accBits;
  if (bitPos > cap.capacity)
    err("Capacity overflow");
  if (accBits)
    bytes[bytePos] = acc << 8 - accBits & 255;
  bitPos += Math.min(4, cap.capacity - bitPos);
  if (bitPos & 7)
    bitPos += 8 - (bitPos & 7);
  for (let i = bitPos >>> 3, pad = 0; i < bytes.length; i++, pad ^= 1)
    bytes[i] = pad ? 17 : 236;
  const { words, numBlocks, shortBlocks, blockLen } = cap;
  const rs = rsCached(words);
  const blocks = [];
  const eccs = [];
  for (let i = 0, pos = 0; i < numBlocks; i++) {
    const len = blockLen + (i < shortBlocks ? 0 : 1);
    blocks.push(bytes.subarray(pos, pos + len));
    eccs.push(rsEcc(blocks[i], rs.gen, rs.mul));
    pos += len;
  }
  const res = new Uint8Array(bytes.length + words * numBlocks);
  let p = 0;
  for (let i = 0; i <= blockLen; i++) {
    for (const b of blocks)
      if (i < b.length)
        res[p++] = b[i];
  }
  for (let i = 0; i < words; i++)
    for (const e of eccs)
      res[p++] = e[i];
  return res;
}
function maskBits(x, y) {
  const x2 = x % 2;
  const y2 = y % 2;
  const x3 = x % 3;
  const xy3 = x3 * (y % 3) % 3;
  const xy2 = x2 & y2;
  let bits = 0;
  if (x2 === y2)
    bits |= 1;
  if (y2 === 0)
    bits |= 2;
  if (x3 === 0)
    bits |= 4;
  if ((x + y) % 3 === 0)
    bits |= 8;
  if ((Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0)
    bits |= 16;
  if (xy2 + xy3 === 0)
    bits |= 32;
  if ((xy2 + xy3) % 2 === 0)
    bits |= 64;
  if (((x2 ^ y2) + xy3) % 2 === 0)
    bits |= 128;
  return bits;
}
var POP16 = /* @__PURE__ */ (() => {
  const t = new Uint8Array(1 << 16);
  for (let i = 1; i < t.length; i++)
    t[i] = t[i >>> 1] + (i & 1);
  return t;
})();
var popcnt = (n) => POP16[n & 65535] + POP16[n >>> 16];
var TRANSPOSE_TMP = /* @__PURE__ */ new Uint32Array(32);
function transpose32(a) {
  const masks = [1431655765, 858993459, 252645135, 16711935, 65535];
  for (let stage = 0; stage < 5; stage++) {
    const m = masks[stage] >>> 0;
    const s = 1 << stage;
    for (let i = 0; i < 32; i += s << 1) {
      for (let k = 0; k < s; k++) {
        const x = a[i + k] >>> 0;
        const y = a[i + k + s] >>> 0;
        const t = (x >>> s ^ y) & m;
        a[i + k] = (x ^ t << s) >>> 0;
        a[i + k + s] = (y ^ t) >>> 0;
      }
    }
  }
}
var mat = (size) => {
  const words = size + 31 >>> 5;
  return { size, words, v: new Uint32Array(words * size) };
};
var matGet = (m, x, y) => m.v[y * m.words + (x >>> 5)] >>> (x & 31) & 1;
var matSet = (m, x, y, bit) => {
  const i = y * m.words + (x >>> 5);
  const b = 1 << (x & 31);
  m.v[i] = bit ? m.v[i] | b : m.v[i] & ~b;
};
function transposeMat(src, dst) {
  const { size, words, v } = src;
  const tmp = TRANSPOSE_TMP;
  for (let by = 0; by < size; by += 32) {
    for (let bx = 0; bx < words; bx++) {
      const rows = Math.min(32, size - by);
      for (let r = 0; r < rows; r++)
        tmp[r] = v[(by + r) * words + bx];
      tmp.fill(0, rows);
      transpose32(tmp);
      for (let i = 0, dstY = bx * 32; i < 32 && dstY < size; i++, dstY++) {
        dst.v[dstY * dst.words + (by >>> 5)] = tmp[i];
      }
    }
  }
}
function runsPenaltyVertical(m) {
  const { size, words, v } = m;
  const tail = size & 31 ? (1 << (size & 31)) - 1 >>> 0 : 4294967295;
  let score = 0;
  for (let wi = 0; wi < words; wi++) {
    const valid = wi === words - 1 ? tail : 4294967295;
    let r3 = v[3 * words + wi];
    let dPrev = 4294967295;
    let d0 = v[wi] ^ v[words + wi];
    let d1 = v[words + wi] ^ v[2 * words + wi];
    let d2 = v[2 * words + wi] ^ r3;
    for (let y = 0, idx = 4 * words + wi; y <= size - 5; y++, idx += words) {
      const r4 = v[idx];
      const d3 = r3 ^ r4;
      const w = ~(d0 | d1 | d2 | d3) & valid;
      if (w)
        score += popcnt(w >>> 0) + 2 * popcnt((w & dPrev) >>> 0);
      dPrev = d0;
      d0 = d1;
      d1 = d2;
      d2 = d3;
      r3 = r4;
    }
  }
  return score;
}
function finderPenaltyVertical(m) {
  const { size, words, v } = m;
  const tail = size & 31 ? (1 << (size & 31)) - 1 >>> 0 : 4294967295;
  let count = 0;
  for (let wi = 0; wi < words; wi++) {
    const valid = wi === words - 1 ? tail : 4294967295;
    for (let y = 0; y <= size - 11; y++) {
      let i = y * words + wi;
      const r0 = v[i];
      const r1 = v[i += words];
      const r2 = v[i += words];
      const r3 = v[i += words];
      const r4 = v[i += words];
      const r5 = v[i += words];
      const r6 = v[i += words];
      const r7 = v[i += words];
      const r8 = v[i += words];
      const r9 = v[i += words];
      const r10 = v[i + words];
      const m0 = valid & r0 & ~r1 & r2 & r3 & r4 & ~r5 & r6 & ~(r7 | r8 | r9 | r10);
      const m1 = valid & ~(r0 | r1 | r2 | r3) & r4 & ~r5 & r6 & r7 & r8 & ~r9 & r10;
      count += popcnt(m0 >>> 0) + popcnt(m1 >>> 0);
    }
  }
  return count;
}
function penaltyScore(m, t, limit = Infinity) {
  const { size, words, v } = m;
  const adjacent = runsPenaltyVertical(m) + runsPenaltyVertical(t);
  if (adjacent >= limit)
    return adjacent;
  const tail2 = (1 << size - 32 * (words - 1) - 1) - 1 >>> 0;
  let boxes = 0;
  let dark2 = 0;
  for (let y = 0; y < size; y++) {
    for (let wi = 0; wi < words; wi++) {
      const a0 = v[y * words + wi];
      dark2 += popcnt(a0 >>> 0);
      if (y === size - 1)
        continue;
      const a1 = v[(y + 1) * words + wi];
      const n0 = wi + 1 < words ? v[y * words + wi + 1] : 0;
      const n1 = wi + 1 < words ? v[(y + 1) * words + wi + 1] : 0;
      const eqV = ~(a0 ^ a1);
      const eqH0 = ~(a0 ^ (a0 >>> 1 | n0 << 31));
      const eqH1 = ~(a1 ^ (a1 >>> 1 | n1 << 31));
      let w = eqV & eqH0 & eqH1;
      if (wi === words - 1)
        w &= tail2;
      boxes += popcnt(w >>> 0);
    }
  }
  const total = size * size;
  const darkSteps = Math.ceil(Math.max(0, Math.abs(dark2 * 100 - total * 50) - total * 5) / (total * 5));
  const partial = adjacent + 3 * boxes + 10 * darkSteps;
  if (partial >= limit)
    return partial;
  return partial + 40 * (finderPenaltyVertical(m) + finderPenaltyVertical(t));
}
function drawInfo(m, ver, ecc, mask) {
  const size = m.size;
  const bits = formatBits(ecc, mask);
  for (let i = 0; i < 15; i++) {
    const bit = bits >> i & 1;
    if (i < 6)
      matSet(m, 8, i, bit);
    else if (i < 8)
      matSet(m, 8, i + 1, bit);
    else if (i === 8)
      matSet(m, 7, 8, bit);
    else
      matSet(m, 14 - i, 8, bit);
    if (i < 8)
      matSet(m, size - 1 - i, 8, bit);
    else
      matSet(m, 8, size - 15 + i, bit);
  }
  matSet(m, 8, size - 8, 1);
  if (ver >= 7) {
    const vbits = versionBits(ver);
    for (let i = 0; i < 18; i++) {
      const bit = vbits >> i & 1;
      const x = size - 11 + i % 3;
      const y = i / 3 | 0;
      matSet(m, x, y, bit);
      matSet(m, y, x, bit);
    }
  }
}
var symCache;
function buildSymCache(ver) {
  const size = 21 + 4 * (ver - 1);
  const m = mat(size);
  const fun = new Uint8Array(size * size);
  const setF = (x, y, bit) => {
    matSet(m, x, y, bit);
    fun[y * size + x] = 1;
  };
  for (const [fx, fy] of [
    [0, 0],
    [size - 7, 0],
    [0, size - 7]
  ]) {
    for (let dy = -1; dy < 8; dy++) {
      for (let dx = -1; dx < 8; dx++) {
        const x = fx + dx;
        const y = fy + dy;
        if (x < 0 || y < 0 || x >= size || y >= size)
          continue;
        const on = dx >= 0 && dx < 7 && dy >= 0 && dy < 7 && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || dx > 1 && dx < 5 && dy > 1 && dy < 5);
        setF(x, y, on ? 1 : 0);
      }
    }
  }
  const align = alignmentPatterns(ver);
  for (const ay of align) {
    for (const ax of align) {
      if (fun[ay * size + ax])
        continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const on = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
          setF(ax + dx, ay + dy, on ? 1 : 0);
        }
      }
    }
  }
  for (let i = 0; i < size; i++) {
    if (!fun[6 * size + i])
      setF(i, 6, i % 2 === 0 ? 1 : 0);
    if (!fun[i * size + 6])
      setF(6, i, i % 2 === 0 ? 1 : 0);
  }
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      setF(8, i, 0);
      setF(i, 8, 0);
    }
    if (i < 8) {
      setF(size - 1 - i, 8, 0);
      setF(8, size - 1 - i, 0);
    }
  }
  if (ver >= 7) {
    for (let i = 0; i < 18; i++) {
      const x = size - 11 + i % 3;
      const y = i / 3 | 0;
      setF(x, y, 0);
      setF(y, x, 0);
    }
  }
  const planes = [];
  for (let i = 0; i < 8; i++)
    planes.push(mat(size));
  const posBuf = new Uint16Array(size * size);
  let n = 0;
  for (let xOffset = size - 1, dir = -1, y = size - 1; xOffset > 0; xOffset -= 2, dir = -dir) {
    if (xOffset === 6)
      xOffset = 5;
    for (; ; y += dir) {
      for (let j = 0; j < 2; j++) {
        const x = xOffset - j;
        if (fun[y * size + x])
          continue;
        const wi = y * m.words + (x >>> 5);
        posBuf[n++] = wi << 5 | x & 31;
        for (let p = 0, mb = maskBits(x, y); mb; p++, mb >>= 1) {
          if (mb & 1)
            planes[p].v[wi] |= 1 << (x & 31);
        }
      }
      if (y + dir < 0 || y + dir >= size)
        break;
    }
  }
  const planesT = planes.map((p) => {
    const t = mat(size);
    transposeMat(p, t);
    return t.v;
  });
  return {
    ver,
    tpl: m.v,
    pos: posBuf.slice(0, n),
    planes: planes.map((p) => p.v),
    planesT,
    work: [mat(size), mat(size), mat(size), mat(size)]
  };
}
function drawSymbol(ver, ecc, data, maskIdx, test = false) {
  if (symCache === void 0 || symCache.ver !== ver)
    symCache = buildSymCache(ver);
  const { tpl, pos, planes, planesT, work } = symCache;
  const [m, t, cand, candT] = work;
  m.v.set(tpl);
  const need = Math.min(8 * data.length, pos.length);
  for (let i = 0; i < need; i++) {
    if (data[i >>> 3] & 128 >>> (i & 7)) {
      const p = pos[i];
      m.v[p >>> 5] |= 1 << (p & 31);
    }
  }
  let mask = maskIdx;
  if (mask === void 0) {
    transposeMat(m, t);
    let bestScore = Infinity;
    for (let p = 0; p < 8; p++) {
      const pv2 = planes[p];
      const ptv = planesT[p];
      for (let i = 0; i < cand.v.length; i++) {
        cand.v[i] = m.v[i] ^ pv2[i];
        candT.v[i] = t.v[i] ^ ptv[i];
      }
      const score = penaltyScore(cand, candT, bestScore);
      if (score < bestScore) {
        bestScore = score;
        mask = p;
      }
    }
  }
  const pv = planes[mask];
  for (let i = 0; i < m.v.length; i++)
    m.v[i] ^= pv[i];
  if (!test)
    drawInfo(m, ver, ecc, mask);
  return m;
}
var asNum = (n, title) => {
  if (typeof n !== "number")
    throw new TypeError(`"${title}" expected number, got type=${typeof n}`);
  if (!Number.isSafeInteger(n))
    throw new RangeError(`"${title}" expected safe integer, got ${n}`);
  return n;
};
var asString = (s, title) => {
  if (typeof s !== "string")
    throw new TypeError(`"${title}" expected string, got type=${typeof s}`);
  return s;
};
function utf8Length(str) {
  let length = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    if (c < 128)
      length++;
    else if (c < 2048)
      length += 2;
    else if (c < 55296 || c > 57343)
      length += 3;
    else if (c <= 56319 && i + 1 < str.length) {
      const next = str.charCodeAt(i + 1);
      if (next >= 56320 && next <= 57343) {
        length += 4;
        i++;
      } else
        length += 3;
    } else
      length += 3;
  }
  return length;
}
function byteCapacity(ver, ecc) {
  const lengthBits = LENGTH_BITS.byte[Math.floor((ver + 7) / 17)];
  return Math.min((1 << lengthBits) - 1, Math.floor((capacity(ver, ecc).capacity - 4 - lengthBits) / 8));
}
function _isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var dark = (r, x, y) => r.map[x] >= 0 && r.map[y] >= 0 && matGet(r.m, r.map[x], r.map[y]) === 1;
var CTRL = [10, 27];
var NL = /* @__PURE__ */ String.fromCharCode(CTRL[0]);
function renderRaw(r) {
  const W = r.W;
  const res = new Array(W);
  for (let y = 0; y < W; y++) {
    const row = new Array(W);
    for (let x = 0; x < W; x++)
      row[x] = dark(r, x, y);
    res[y] = row;
  }
  return res;
}
function renderAscii(r) {
  const W = r.W;
  let out = "";
  for (let y = 0; y < W; y += 2) {
    for (let x = 0; x < W; x++) {
      const first2 = dark(r, x, y);
      const second = y + 1 >= W ? true : dark(r, x, y + 1);
      out += !first2 && !second ? "\u2588" : !first2 && second ? "\u2580" : first2 && !second ? "\u2584" : " ";
    }
    out += NL;
  }
  return out;
}
function renderTerm(r) {
  const W = r.W;
  const esc = String.fromCharCode(CTRL[1]);
  const reset = esc + "[0m";
  let out = "";
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      out += dark(r, x, y) ? `${esc}[40m  ${reset}` : `${esc}[1;47m  ${reset}`;
    }
    out += NL;
  }
  return out;
}
function renderSvg(r, optimize) {
  const W = r.W;
  let out = `<svg viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg">`;
  let pathData = "";
  let prev;
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      if (!dark(r, x, y))
        continue;
      if (!optimize) {
        out += `<rect x="${x}" y="${y}" width="1" height="1" />`;
        continue;
      }
      let mv = `M${x} ${y}`;
      if (prev) {
        const rel = `m${x - prev.x} ${y - prev.y}`;
        if (rel.length <= mv.length)
          mv = rel;
      }
      pathData += `${mv}h1v1${x < 10 ? `H${x}` : "h-1"}Z`;
      prev = { x, y };
    }
  }
  if (optimize)
    out += `<path d="${pathData}"/>`;
  return out + "</svg>";
}
function renderGif(r) {
  const W = r.W;
  const pixels = W * W;
  const N = 126;
  const fullChunks = Math.floor(pixels / N);
  const tail = pixels % N;
  const out = new Uint8Array(408 + fullChunks * (N + 2) + 2 + tail + 4);
  let p = 0;
  const u16 = (v) => {
    out[p++] = v & 255;
    out[p++] = v >>> 8;
  };
  for (const b of [71, 73, 70, 56, 55, 97])
    out[p++] = b;
  u16(W);
  u16(W);
  out[p++] = 246;
  p += 2;
  out[p++] = 255;
  out[p++] = 255;
  out[p++] = 255;
  p += 3 * 127;
  out[p++] = 44;
  p += 4;
  u16(W);
  u16(W);
  out[p++] = 0;
  out[p++] = 7;
  const { m, map: map2 } = r;
  const row = new Uint8Array(W);
  let prevMy = -2;
  for (let y = 0, i = 0; y < W; y++) {
    const my = map2[y];
    if (my !== prevMy) {
      prevMy = my;
      row.fill(0);
      if (my >= 0) {
        for (let x = 0; x < W; x++)
          if (map2[x] >= 0)
            row[x] = matGet(m, map2[x], my);
      }
    }
    for (let x = 0; x < W; ) {
      if (i % N === 0) {
        const rem = pixels - i;
        out[p++] = (rem < N ? rem : N) + 1;
        out[p++] = 128;
      }
      const n = Math.min(N - i % N, W - x);
      out.set(row.subarray(x, x + n), p);
      p += n;
      x += n;
      i += n;
    }
  }
  if (tail === 0) {
    out[p++] = 1;
    out[p++] = 128;
  }
  out[p++] = 1;
  out[p++] = 129;
  out[p++] = 0;
  out[p++] = 59;
  return out;
}
function gifDataUrl(gif) {
  const g = gif;
  let b64;
  if (typeof g.toBase64 === "function")
    b64 = g.toBase64();
  else {
    let bin = "";
    for (let i = 0; i < g.length; i += 8192)
      bin += String.fromCharCode(...g.subarray(i, i + 8192));
    b64 = btoa(bin);
  }
  return "data:image/gif;base64," + b64;
}
function encodeQR(text, output2 = "raw", opts = {}) {
  asString(text, "text");
  asString(output2, "output");
  if (typeof opts !== "object" || opts === null || Array.isArray(opts))
    throw new TypeError(`"opts" expected object, got type=${typeof opts}`);
  let ver = opts.version;
  if (ver !== void 0)
    ver = asVersion(ver);
  const ecc = opts.ecc !== void 0 ? opts.ecc : "medium";
  if (!ECC_LEVELS.includes(ecc))
    err(`invalid ecc=${ecc}`);
  const encoding = opts.encoding !== void 0 ? opts.encoding : detectType(text);
  if (!LENGTH_BITS[encoding])
    err(`invalid encoding=${encoding}`);
  if (encoding !== "byte") {
    const alpha = encoding === "numeric" ? ALPHANUMERIC.slice(0, 10) : ALPHANUMERIC;
    for (const ch of text) {
      if (!alpha.includes(ch))
        err(`Unknown letter: "${ch}". Allowed: ${alpha}`);
    }
  }
  if (opts.mask !== void 0 && (asNum(opts.mask, "opts.mask") < 0 || opts.mask > 7))
    err(`invalid mask=${opts.mask}`);
  const textEncoder = opts.textEncoder;
  if (encoding === "byte" && textEncoder === void 0) {
    const maxBytes = byteCapacity(ver === void 0 ? 40 : ver, ecc);
    if (text.length > maxBytes || utf8Length(text) > maxBytes)
      err("Capacity overflow");
  }
  const utf8 = encoding === "byte" ? (textEncoder !== void 0 ? textEncoder : (s) => new TextEncoder().encode(s))(text) : void 0;
  if (utf8 !== void 0 && !_isBytes(utf8))
    throw new TypeError(`"opts.textEncoder" expected Uint8Array, got type=${typeof utf8}`);
  const dataLen = encoding === "byte" ? utf8.length : text.length;
  const encodedBits = encoding === "numeric" ? Math.floor(dataLen / 3) * 10 + [0, 4, 7][dataLen % 3] : encoding === "alphanumeric" ? Math.floor(dataLen / 2) * 11 + dataLen % 2 * 6 : dataLen * 8;
  if (ver === void 0) {
    for (ver = 1; ver <= 40; ver++) {
      const lengthBits = LENGTH_BITS[encoding][Math.floor((ver + 7) / 17)];
      if (dataLen < 1 << lengthBits && 4 + lengthBits + encodedBits <= capacity(ver, ecc).capacity)
        break;
    }
    if (ver > 40)
      err("Capacity overflow");
  } else {
    const lengthBits = LENGTH_BITS[encoding][Math.floor((ver + 7) / 17)];
    if (dataLen >= 1 << lengthBits || 4 + lengthBits + encodedBits > capacity(ver, ecc).capacity)
      err("Capacity overflow");
  }
  const data = encodeData(ver, ecc, text, encoding, utf8);
  const m = drawSymbol(ver, ecc, data, opts.mask);
  const border = opts.border === void 0 ? 2 : asNum(opts.border, "opts.border");
  if (border <= 0)
    throw new RangeError(`invalid border=${border}`);
  const scale = opts.scale === void 0 ? 1 : asNum(opts.scale, "opts.scale");
  if (scale <= 0 || scale > 1024)
    throw new RangeError(`invalid scale factor: ${scale}`);
  const W = (m.size + 2 * border) * scale;
  const maxOutputSize = output2 === "ascii" || output2 === "gif" || output2 === "data-url" ? MAX_COMPACT_OUTPUT_SIZE : MAX_OUTPUT_SIZE;
  if (W > maxOutputSize)
    throw new RangeError(`invalid opts: output is ${W}x${W} (max ${maxOutputSize}), reduce border/scale`);
  const map2 = new Int32Array(W);
  for (let i = 0; i < W; i++) {
    const f = Math.floor(i / scale) - border;
    map2[i] = f >= 0 && f < m.size ? f : -1;
  }
  const r = { m, W, map: map2 };
  if (output2 === "raw")
    return renderRaw(r);
  if (output2 === "ascii")
    return renderAscii(r);
  if (output2 === "term")
    return renderTerm(r);
  if (output2 === "svg")
    return renderSvg(r, opts.optimize === void 0 ? true : opts.optimize);
  if (output2 === "gif")
    return renderGif(r);
  if (output2 === "data-url")
    return gifDataUrl(renderGif(r));
  return err(`Unknown output: ${output2}`);
}

// libs/common/src/lib/qr-code.ts
function generateQRCode(code, colorLight = "#fff0", colorDark = "#000") {
  let svg = encodeQR(code, "svg", { ecc: "low", border: 1 });
  if (colorLight && colorLight !== "#fff0" && colorLight !== "#0000") {
    svg = svg.replace(">", `><rect width="100%" height="100%" style="fill:${colorLight};"/>`);
  }
  svg = svg.replace("<path", `<path style="fill:${colorDark};"`);
  const encoded_svg = encodeURIComponent(svg);
  return `data:image/svg+xml,${encoded_svg}`;
}

// libs/explore/src/lib/explore-state.service.ts
var ExploreStateService = class _ExploreStateService {
  get positions() {
    return this._positions();
  }
  get active_level() {
    return this._level();
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._initialised = this._org.initialised;
    this._active_levels = this._org.active_levels;
    this._active_building = this._org.active_building;
    this._overrides = computed(
      () => this._settings.overrides instanceof Function ? this._settings.overrides() : [],
      ...ngDevMode ? [{ debugName: "_overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level = signal(
      null,
      ...ngDevMode ? [{ debugName: "_level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._positions = signal(
      {
        zoom: 1,
        center: { x: 0.5, y: 0.5 }
      },
      ...ngDevMode ? [{ debugName: "_positions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._styles = signal(
      {},
      ...ngDevMode ? [{ debugName: "_styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._features = signal(
      {},
      ...ngDevMode ? [{ debugName: "_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._actions = signal(
      {},
      ...ngDevMode ? [{ debugName: "_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._labels = signal(
      {},
      ...ngDevMode ? [{ debugName: "_labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      {
        is_public: false,
        disable: ["zones", "devices", "sensors"]
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._message = signal(
      "",
      ...ngDevMode ? [{ debugName: "_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = this._level.asReadonly();
    this.message = this._message.asReadonly();
    this.locked_groups = computed(
      () => {
        this._overrides();
        return this._normaliseDisabledSetting("app.explore.disable");
      },
      ...ngDevMode ? [{ debugName: "locked_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_params = computed(() => ({
      level_id: this._level()?.id,
      initialised: this._initialised()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._spaces = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._spaces_params(),
      loader: ({ params: { level_id, initialised }, abortSignal }) => initialised ? systems_exports.query({
        zone_id: [level_id || this._org.organisation.id],
        limit: 50
      }, { signal: abortSignal }).then(orThrowPage).then(({ data }) => data.map((_) => new Space(_))).catch((_) => []) : Promise.resolve([])
    }));
    this.spaces = computed(
      () => this._spaces.value() ?? [],
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_url = computed(
      () => this._level()?.map_id || "",
      ...ngDevMode ? [{ debugName: "map_url" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_positions = this._positions.asReadonly();
    this.map_features = computed(
      () => {
        this._overrides();
        const features = this._features();
        const disable = this._disabledGroups(this._options(), "features");
        let list = [];
        for (const key in features) {
          if (disable.includes(key) || key === "zones-canvas" && disable.includes("zones"))
            continue;
          list = list.concat(features[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_actions = computed(
      () => {
        this._overrides();
        const actions = this._actions();
        const disable = this._disabledGroups(this._options(), "actions");
        let list = [];
        for (const key in actions) {
          if (disable.includes(key))
            continue;
          list = list.concat(actions[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_labels = computed(
      () => {
        this._overrides();
        const labels = this._labels();
        const disable = this._disabledGroups(this._options(), "labels");
        let list = [];
        for (const key in labels) {
          if (disable.includes(key))
            continue;
          list = list.concat(labels[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_styles = computed(
      () => {
        this._overrides();
        const styles = this._styles();
        const disable = this._disabledGroups(this._options(), "styles");
        let style_mappings = { text: { display: "none" } };
        for (const key in styles) {
          if (disable.includes(key))
            continue;
          style_mappings = __spreadValues(__spreadValues({}, style_mappings), styles[key]);
        }
        if (disable.includes("zones")) {
          style_mappings["#zones"] = { display: "none" };
          style_mappings["#Zones"] = { display: "none" };
        }
        return style_mappings;
      },
      ...ngDevMode ? [{ debugName: "map_styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = this._options.asReadonly();
    effect(() => {
      if (!this._initialised())
        return;
      const level_list = this._active_levels();
      if (!level_list)
        return;
      untracked(() => {
        const level = this._level();
        const has_level = level_list.find((lvl) => level?.id === lvl.id);
        if (!has_level && level_list.length) {
          this.setLevel(level_list[0].id);
        }
      });
    });
    effect(() => {
      if (!this._initialised())
        return;
      const bld = this._active_building();
      if (!bld)
        return;
      untracked(() => this.setOptions({}));
    });
  }
  setOptions(options) {
    const old_options = this._options();
    const disable = unique([
      ...this._normaliseDisabledOption(options.disable ?? old_options.disable),
      ...this._normaliseDisabledSetting("app.explore.disable")
    ]);
    this._options.set(__spreadProps(__spreadValues(__spreadValues({}, old_options), options), {
      disable,
      disable_styles: this._normaliseDisabledOption(options.disable_styles ?? old_options.disable_styles),
      disable_actions: this._normaliseDisabledOption(options.disable_actions ?? old_options.disable_actions),
      disable_labels: this._normaliseDisabledOption(options.disable_labels ?? old_options.disable_labels),
      disable_features: this._normaliseDisabledOption(options.disable_features ?? old_options.disable_features)
    }));
  }
  reset() {
    this._styles.set({});
    this._features.set({});
    this._labels.set({});
    this._actions.set({});
    this._options.set({
      is_public: false,
      disable: unique([
        "zones",
        "devices",
        "sensors",
        ...this._normaliseDisabledSetting("app.explore.disable")
      ])
    });
    this.setPositions(1, { x: 0.5, y: 0.5 });
  }
  setLevel(zone_id) {
    const lvl = this._org.levelWithID([zone_id]);
    if (lvl)
      this._level.set(lvl);
  }
  setStyles(name, styles) {
    this._styles.update((map2) => __spreadProps(__spreadValues({}, map2), { [name]: styles }));
  }
  setFeatures(name, features) {
    this._features.update((map2) => __spreadProps(__spreadValues({}, map2), { [name]: features }));
  }
  setActions(name, actions) {
    this._actions.update((map2) => __spreadProps(__spreadValues({}, map2), { [name]: actions }));
  }
  setLabels(name, labels) {
    this._labels.update((map2) => __spreadProps(__spreadValues({}, map2), { [name]: labels }));
  }
  setPositions(zoom, center) {
    this._positions.set({ zoom, center });
  }
  has(type, id, exclude = []) {
    if (type === "style") {
      const styles_map = untracked(this._styles);
      for (const group in styles_map) {
        if (exclude.includes(group))
          continue;
        const styles = styles_map[group];
        if (id in styles || `#${id}` in styles)
          return true;
      }
    } else if (type === "feature") {
      const feature_map = untracked(this._features);
      for (const group in feature_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of feature_map[group]) {
          if (feature.location === id)
            return true;
        }
      }
    } else if (type === "action") {
      const actions_map = untracked(this._actions);
      for (const group in actions_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of actions_map[group]) {
          if (feature.id === id)
            return true;
        }
      }
    } else if (type === "label") {
      const labels_map = untracked(this._labels);
      for (const group in labels_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of labels_map[group]) {
          if (feature.location === id)
            return true;
        }
      }
    }
    return false;
  }
  /**
   * Combined list of disabled groups for the given resource type, merging
   * the current map options with the `app.explore.disable*` settings
   */
  _disabledGroups(options, type) {
    return unique([
      ...this._normaliseDisabledOption(options.disable),
      ...this._normaliseDisabledSetting("app.explore.disable"),
      ...this._normaliseDisabledOption(options[`disable_${type}`]),
      ...this._normaliseDisabledSetting(`app.explore.disable_${type}`)
    ]);
  }
  _normaliseDisabledSetting(name) {
    return this._normaliseDisabledOption(this._settings.get(name));
  }
  _normaliseDisabledOption(value) {
    if (value instanceof Array)
      return value.filter((_) => !!_);
    if (typeof value === "string") {
      return value.split(",").map((_) => _.trim()).filter((_) => !!_);
    }
    return [];
  }
  static {
    this.\u0275fac = function ExploreStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreStateService, factory: _ExploreStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/components/src/lib/cisco-map.component.ts
var _c0 = ["map_container"];
function CiscoMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
var DEFAULT_ZOOM = 18.5;
var MAX_INIT_ATTEMPTS = 30;
var CiscoMapComponent = class _CiscoMapComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this.zone = input(
      void 0,
      ...ngDevMode ? [{ debugName: "zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = input(
      void 0,
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      void 0,
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = input(
      DEFAULT_ZOOM,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = input(
      void 0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomChange = output();
    this.zoneChange = output();
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._mapContainer = viewChild.required(
      "map_container",
      ...ngDevMode ? [{ debugName: "_mapContainer" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    this._injectScript();
    this.timeout("init", () => this._initialiseMap());
  }
  _injectScript() {
    if (document.getElementById("cisco-spaces-maps-script"))
      return;
    const script = document.createElement("script");
    script.id = "cisco-spaces-maps-script";
    script.src = this._settings.get("app.explore.cisco_maps.script");
    document.body.appendChild(script);
  }
  /**
   * Start the map. Waits up to 30 seconds for the Cisco Spaces script, and
   * shows an error if a step fails.
   */
  async _initialiseMap(attempt = 1) {
    if (typeof SpacesDigitalMap !== "function") {
      if (attempt >= MAX_INIT_ATTEMPTS) {
        console.error("Cisco Spaces namespace is not defined");
        this.error.set(true);
        return;
      }
      this.timeout("init", () => this._initialiseMap(attempt + 1), 1e3);
      return;
    }
    try {
      const config = this._settings.get("app.explore.cisco_maps");
      const api_endpoint = config.api_endpoint;
      const headers = { "x-api-key": config.access_token };
      const b_resp = await fetch(`${api_endpoint}/buildings`, {
        method: "POST",
        headers
      });
      if (!b_resp.ok)
        throw new Error("Failed to load buildings");
      const { result } = await b_resp.json();
      const bld = result?.buildings?.[0];
      if (!bld)
        throw new Error("No building found");
      const query5 = new URLSearchParams({ building_id: bld.id });
      const resp = await fetch(`${api_endpoint}/sessionKey?${query5}`, {
        method: "GET",
        headers
      });
      if (!resp.ok)
        throw new Error("Failed to load session key");
      const { session_key } = await resp.json();
      this._map = new SpacesDigitalMap({
        mapContainer: "cisco-map-container",
        sessionKey: session_key,
        tenantId: result.hashed_tenant_id,
        locationId: bld.hashed_id,
        defaultFloor: bld.floors?.[0]?.levelIndex,
        initialPos: bld.coordinates,
        initialZoom: 20,
        initialPitch: 65,
        initialBearing: 118,
        poiLegendHolder: "poi-switch"
      });
      console.log("Map initialized", this._map);
    } catch (e) {
      console.error("[CISCO] Failed to initialise map.", e);
      this.error.set(true);
    }
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275CiscoMapComponent_BaseFactory;
      return function CiscoMapComponent_Factory(__ngFactoryType__) {
        return (\u0275CiscoMapComponent_BaseFactory || (\u0275CiscoMapComponent_BaseFactory = \u0275\u0275getInheritedFactory(_CiscoMapComponent)))(__ngFactoryType__ || _CiscoMapComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CiscoMapComponent, selectors: [["cisco-map"]], viewQuery: function CiscoMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._mapContainer, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { zone: [1, "zone"], metadata: [1, "metadata"], options: [1, "options"], focus: [1, "focus"], zoom: [1, "zoom"], reset: [1, "reset"] }, outputs: { zoomChange: "zoomChange", zoneChange: "zoneChange" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 1, consts: [["map_container", ""], ["id", "cisco-map-container", 1, "absolute", "inset-0", "z-0"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], [1, "opacity-30"]], template: function CiscoMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, CiscoMapComponent_Conditional_2_Template, 4, 3, "div", 2);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 2 : -1);
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CiscoMapComponent, [{
    type: Component,
    args: [{ selector: "cisco-map", template: `
        <div
            #map_container
            id="cisco-map-container"
            class="absolute inset-0 z-0"
        ></div>
        @if (error()) {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                </div>
            </div>
        }
    `, imports: [TranslatePipe] }]
  }], null, { zone: [{ type: Input, args: [{ isSignal: true, alias: "zone", required: false }] }], metadata: [{ type: Input, args: [{ isSignal: true, alias: "metadata", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }], zoomChange: [{ type: Output, args: ["zoomChange"] }], zoneChange: [{ type: Output, args: ["zoneChange"] }], _mapContainer: [{ type: ViewChild, args: ["map_container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CiscoMapComponent, { className: "CiscoMapComponent", filePath: "libs/components/src/lib/cisco-map.component.ts", lineNumber: 47 });
})();

// libs/components/src/lib/map-line-layer.ts
var SVG_NS = "http://www.w3.org/2000/svg";
var DEFAULT_COLOR = "var(--secondary, #2563eb)";
var DASH = [1, 10];
var MapLineLayer = class {
  /** @param animate Whether the dots of a line move along it */
  constructor(_animate) {
    this._animate = _animate;
    this._lines = [];
    this._paths = [];
    this.element = document.createElementNS(SVG_NS, "svg");
    this.element.setAttribute("aria-hidden", "true");
    this.element.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible";
  }
  setLines(lines) {
    this._lines = lines;
    this.element.replaceChildren();
    this._paths = lines.map((item) => {
      const color = item.color || DEFAULT_COLOR;
      const casing = this._path("var(--base-100, #fff)", 9);
      const line = this._path(color, 5);
      const end = this._path(color, 14);
      line.setAttribute("stroke-dasharray", DASH.join(" "));
      const group = document.createElementNS(SVG_NS, "g");
      if (item.opacity !== void 0) {
        group.setAttribute("opacity", `${item.opacity}`);
      }
      if (this._animate) {
        const flow = document.createElementNS(SVG_NS, "animate");
        flow.setAttribute("attributeName", "stroke-dashoffset");
        flow.setAttribute("from", "0");
        flow.setAttribute("to", `${-(DASH[0] + DASH[1])}`);
        flow.setAttribute("dur", "0.8s");
        flow.setAttribute("repeatCount", "indefinite");
        line.appendChild(flow);
      }
      group.append(casing, line, end);
      this.element.append(group);
      return { casing, line, end };
    });
  }
  /** Draw the lines for the view the projection describes */
  draw(project) {
    for (let i = 0; i < this._lines.length; i++) {
      const { points } = this._lines[i];
      const paths = this._paths[i];
      let d = "";
      let pen_down = false;
      for (const point of points) {
        const at = project(point);
        if (!at) {
          pen_down = false;
          continue;
        }
        d += `${pen_down ? "L" : "M"}${round(at.x)} ${round(at.y)}`;
        pen_down = true;
      }
      const last = points.length ? project(points[points.length - 1]) : null;
      setPath(paths.casing, d);
      setPath(paths.line, d);
      setPath(paths.end, last ? `M${round(last.x)} ${round(last.y)}h0` : "");
    }
  }
  destroy() {
    this.element.remove();
  }
  _path(color, width) {
    const path = document.createElementNS(SVG_NS, "path");
    path.style.cssText = `fill:none;stroke:${color};stroke-width:${width}px;stroke-linecap:round;stroke-linejoin:round`;
    return path;
  }
};
function setPath(path, d) {
  if (path.getAttribute("d") !== d)
    path.setAttribute("d", d);
}
function round(value) {
  return Math.round(value * 10) / 10;
}

// libs/components/src/lib/authenticated-image.ts
var MAX_CACHED_IMAGES = 64;
var MAX_FAILED_LOADS = 64;
var FAILED_LOAD_TTL = 30 * 1e3;
var LEGACY_CACHE_NAME = "PlaceOS.image-cache-v1";
var LEGACY_CACHE_KEYS = "PlaceOS.image-cache-keys-v1";
var IMAGE_STORE = /* @__PURE__ */ new Map();
var IMAGE_LOADS = /* @__PURE__ */ new Map();
var FAILED_LOADS = /* @__PURE__ */ new Map();
var _legacy_cache_removed = false;
function removeLegacyCache() {
  if (_legacy_cache_removed)
    return;
  _legacy_cache_removed = true;
  if (typeof caches !== "undefined") {
    void caches.delete(LEGACY_CACHE_NAME).catch(() => false);
  }
  if (typeof sessionStorage !== "undefined") {
    try {
      sessionStorage.removeItem(LEGACY_CACHE_KEYS);
    } catch {
    }
  }
}
function getCachedAuthenticatedImage(source) {
  const cached = IMAGE_STORE.get(source);
  if (!cached)
    return void 0;
  IMAGE_STORE.delete(source);
  IMAGE_STORE.set(source, cached);
  return cached;
}
function cacheObjectUrl(source, url) {
  const previous = IMAGE_STORE.get(source);
  if (previous && previous !== url)
    URL.revokeObjectURL(previous);
  IMAGE_STORE.delete(source);
  IMAGE_STORE.set(source, url);
  while (IMAGE_STORE.size > MAX_CACHED_IMAGES) {
    const oldest_source = IMAGE_STORE.keys().next().value;
    if (!oldest_source)
      break;
    const oldest_url = IMAGE_STORE.get(oldest_source);
    IMAGE_STORE.delete(oldest_source);
    if (oldest_url)
      URL.revokeObjectURL(oldest_url);
  }
  return url;
}
function rememberFailedLoad(source) {
  FAILED_LOADS.delete(source);
  FAILED_LOADS.set(source, Date.now() + FAILED_LOAD_TTL);
  while (FAILED_LOADS.size > MAX_FAILED_LOADS) {
    const oldest_source = FAILED_LOADS.keys().next().value;
    if (!oldest_source)
      break;
    FAILED_LOADS.delete(oldest_source);
  }
}
function setAuthCookie(cookie_path) {
  const tkn = token();
  document.cookie = `${tkn === "x-api-key" ? "api-key=" + encodeURIComponent(apiKey()) : "bearer_token=" + encodeURIComponent(tkn)};max-age=30;path=${cookie_path};samesite=strict;${location.protocol === "https:" ? "secure;" : ""}`;
}
function authRequest() {
  const tkn = token();
  return tkn === "x-api-key" ? { headers: { "X-API-Key": apiKey() }, redirect: "error" } : { headers: { Authorization: `Bearer ${tkn}` } };
}
function loadAuthenticatedImage(source, cookie_path) {
  return loadImage(source, () => {
    setAuthCookie(cookie_path);
    return fetch(source);
  });
}
function loadAuthenticatedImageWithHeader(source) {
  return loadImage(source, () => fetch(source, authRequest()));
}
async function loadImage(source, request) {
  removeLegacyCache();
  const cached = getCachedAuthenticatedImage(source);
  if (cached)
    return cached;
  const retry_after = FAILED_LOADS.get(source) || 0;
  if (retry_after > Date.now()) {
    throw new Error("Image load is in retry cooldown");
  }
  FAILED_LOADS.delete(source);
  const pending = IMAGE_LOADS.get(source);
  if (pending)
    return pending;
  const load = request().then(async (response) => {
    if (!response?.ok) {
      throw new Error(`Failed to fetch image: ${response?.status}`);
    }
    const url = URL.createObjectURL(await response.blob());
    return cacheObjectUrl(source, url);
  }).catch((error) => {
    rememberFailedLoad(source);
    throw error;
  }).finally(() => IMAGE_LOADS.delete(source));
  IMAGE_LOADS.set(source, load);
  return load;
}

// libs/components/src/lib/map-viewer.class.ts
var MAX_ZOOM = 10;
var MIN_ZOOM = 1;
var VIEW_PADDING = 0.05;
var DESKTOP_TEXTURE_MEGAPIXELS = 16;
var MOBILE_TEXTURE_MEGAPIXELS = 4;
var FIXED_TEXTURE_CONTAINER_MULTIPLIER = 2;
var MAX_TEXTURE_DIMENSION = 8192;
function isMobileDevice() {
  if (typeof window === "undefined" || !window.matchMedia)
    return false;
  const coarse_pointer = window.matchMedia("(pointer: coarse)").matches;
  const small_viewport = window.matchMedia("(max-width: 1024px)").matches;
  return coarse_pointer && small_viewport;
}
var SVG_NS2 = "http://www.w3.org/2000/svg";
function escapeXml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function cleanCssSelector(selector) {
  const escaped = selector.replace(/[!"#$%&'()*+,.\/;<=>?@[\\\]^`{|}~]/g, "\\$&");
  return escaped.split(" ").map((part) => part.replace(/^\\/, "")).join(" ");
}
function getSvgDimensions(svg_element) {
  let x = 0;
  let y = 0;
  let width = 0;
  let height = 0;
  const view_box = svg_element.getAttribute("viewBox");
  if (view_box) {
    const parts = view_box.split(/[\s,]+/).map(parseFloat);
    if (parts.length >= 4) {
      x = parts[0] || 0;
      y = parts[1] || 0;
      width = parts[2];
      height = parts[3];
    }
  }
  if (!width || !height) {
    const width_attr = svg_element.getAttribute("width");
    const height_attr = svg_element.getAttribute("height");
    width = width_attr ? parseFloat(width_attr) : 0;
    height = height_attr ? parseFloat(height_attr) : 0;
  }
  if (!width || !height) {
    try {
      const bbox = svg_element.getBBox();
      x = bbox.x;
      y = bbox.y;
      width = bbox.width;
      height = bbox.height;
    } catch {
    }
  }
  return { x, y, width: width || 1, height: height || 1 };
}
function getElementBoundsInSvgSpace(element, svg_inverse_ctm) {
  const bbox = element.getBBox();
  const ctm = svg_inverse_ctm && element.getScreenCTM?.();
  if (!ctm)
    return bbox;
  const matrix = svg_inverse_ctm.multiply(ctm);
  const corners = [
    { x: bbox.x, y: bbox.y },
    { x: bbox.x + bbox.width, y: bbox.y },
    { x: bbox.x, y: bbox.y + bbox.height },
    { x: bbox.x + bbox.width, y: bbox.y + bbox.height }
  ].map((p) => ({
    x: matrix.a * p.x + matrix.c * p.y + matrix.e,
    y: matrix.b * p.x + matrix.d * p.y + matrix.f
  }));
  const min_x = Math.min(...corners.map((p) => p.x));
  const min_y = Math.min(...corners.map((p) => p.y));
  return {
    x: min_x,
    y: min_y,
    width: Math.max(...corners.map((p) => p.x)) - min_x,
    height: Math.max(...corners.map((p) => p.y)) - min_y
  };
}
var SVG_NAMESPACE = "http://www.w3.org/2000/svg";
function removeActiveSvgContent(svg) {
  for (const element of [svg, ...Array.from(svg.querySelectorAll("*"))]) {
    if (element.namespaceURI !== SVG_NAMESPACE || element.localName === "script" || element.localName === "foreignObject") {
      element.remove();
      continue;
    }
    for (const { name, value } of Array.from(element.attributes)) {
      const url = value.replace(/[\s\u0000-\u001f]/g, "").toLowerCase();
      if (name.toLowerCase().startsWith("on") || url.includes("javascript:")) {
        element.removeAttribute(name);
      }
    }
  }
}
function generateElementBounds(data) {
  const bounds_map = /* @__PURE__ */ new Map();
  const parsed = new DOMParser().parseFromString(data, "image/svg+xml").querySelector("svg");
  if (!(parsed instanceof SVGSVGElement)) {
    return { bounds: bounds_map, aspect_ratio: 1 };
  }
  removeActiveSvgContent(parsed);
  const svg_element = document.importNode(parsed, true);
  const container = document.createElement("div");
  container.style.position = "absolute";
  container.style.visibility = "hidden";
  container.style.pointerEvents = "none";
  container.style.left = "-9999px";
  container.style.top = "-9999px";
  container.appendChild(svg_element);
  document.body.appendChild(container);
  const { x: svg_x, y: svg_y, width: svg_width, height: svg_height } = getSvgDimensions(svg_element);
  const aspect_ratio = svg_width / svg_height;
  const svg_ctm = svg_element.getScreenCTM?.();
  const svg_inverse_ctm = svg_ctm ? svg_ctm.inverse() : null;
  const elements_with_id = svg_element.querySelectorAll("[id]");
  elements_with_id.forEach((element) => {
    const id = element.getAttribute("id");
    if (!id || bounds_map.has(id))
      return;
    if (typeof element.getBBox === "function") {
      try {
        const bbox = getElementBoundsInSvgSpace(element, svg_inverse_ctm);
        bounds_map.set(id, {
          x: (bbox.x - svg_x) / svg_width,
          y: (bbox.y - svg_y) / svg_height,
          w: bbox.width / svg_width,
          h: bbox.height / svg_height
        });
      } catch {
      }
    }
  });
  document.body.removeChild(container);
  return { bounds: bounds_map, aspect_ratio };
}
var MAX_CACHED_MAPS = 10;
var MAX_AUTHORITY_CHECKS = 100;
var MapStore = class {
  constructor() {
    this.store = /* @__PURE__ */ new Map();
  }
  get(path) {
    let details = this.store.get(path);
    if (details) {
      this.store.delete(path);
    } else {
      details = this._load(path);
      details.catch(() => {
        if (this.store.get(path) === details)
          this.store.delete(path);
      });
    }
    this.store.set(path, details);
    if (this.store.size > MAX_CACHED_MAPS) {
      const [oldest] = this.store.keys();
      this.store.delete(oldest);
    }
    return details;
  }
  async _load(path) {
    for (let i = 0; !authority() && i < MAX_AUTHORITY_CHECKS; i++) {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
    const options = {};
    const tkn = token();
    const is_same_origin = new URL(path, location.origin).origin === location.origin;
    if (tkn && is_same_origin) {
      if (!isMobileSafari()) {
        options.headers = tkn === "x-api-key" ? { "x-api-key": apiKey() } : { Authorization: `Bearer ${tkn}` };
      } else {
        setAuthCookie("/");
      }
    }
    const response = await fetch(path, options);
    if (!response.ok)
      throw new Error("Failed to load map");
    const data = await response.text();
    const { bounds, aspect_ratio } = generateElementBounds(data);
    return { raw_data: data, element_bounds: bounds, aspect_ratio };
  }
};
var STORE = new MapStore();
function getMapDetails(url) {
  return STORE.get(url);
}
function fittedMapHeight(width, height, aspect) {
  return Math.min(height, width / aspect) * (1 - VIEW_PADDING * 2);
}
var MapViewer = class {
  constructor(el) {
    this.map_image = null;
    this.styles_string = "";
    this.center = { x: 0.5, y: 0.5 };
    this.zoom = 1;
    this.fixed_resolution_megapixels = 0;
    this.disable_zoom = false;
    this.disable_pan = false;
    this.onViewChange = null;
    this.onOverlaysMoved = null;
    this.debug = false;
    this.debug_info = {
      /** Pointer position in normalised map coordinates */
      pointer: null,
      /** ID of the smallest map element under the pointer */
      hover_id: "",
      /** ID of the map element explicitly highlighted from debug controls */
      highlight_id: "",
      /** Duration of the last map draw in milliseconds */
      last_draw_ms: 0,
      /** Number of map draws over the last second */
      draws_last_second: 0
    };
    this._map_path = "";
    this._image_generation = 0;
    this._prepared_svg = null;
    this._texture_width = 0;
    this._texture_height = 0;
    this._image_frame_id = null;
    this._draw_frame_id = null;
    this._notify_frame_id = null;
    this._debug_draw_count = 0;
    this._debug_count_start = 0;
    this._events = /* @__PURE__ */ new Map();
    this._resize_observer = null;
    this._pointers = /* @__PURE__ */ new Map();
    this._is_panning = false;
    this._pinch_distance = null;
    this._pan_start = null;
    this._pan_exceeded_threshold = false;
    this._overlay_instances = [];
    this._actions = [];
    this._action_event_handlers = /* @__PURE__ */ new Map();
    this._action_pointerdown_pos = null;
    this._action_last_triggered = /* @__PURE__ */ new Map();
    this.container = el;
    this.id = `m_view-${randomString(8, "0123456789ABCDEF")}`;
    this.container.replaceChildren();
    this.container.style.overflow = "hidden";
    this.container.style.touchAction = "none";
    this.canvas = document.createElement("canvas");
    this.canvas.style.cssText = "position: absolute; inset: 0; pointer-events: none;";
    this._ctx = this.canvas.getContext("2d");
    this.container.appendChild(this.canvas);
    this.overlays = document.createElement("div");
    this.overlays.id = `${this.id}-overlays`;
    this.overlays.style.cssText = "position: absolute; inset: 0; z-index: 0; pointer-events: none;";
    this.container.appendChild(this.overlays);
    this._resize_observer = new ResizeObserver(() => this._onResize());
    this._resize_observer.observe(this.container);
    this._events.set("wheel", (e) => this._onWheel(e));
    this.container.addEventListener("wheel", this._events.get("wheel"), {
      passive: false
    });
    this._events.set("pointerdown", (e) => this._onPointerDown(e));
    this._events.set("pointermove", (e) => this._onPointerMove(e));
    this._events.set("pointerup", (e) => this._onPointerUp(e));
    this.container.addEventListener("pointerdown", this._events.get("pointerdown"));
    window.addEventListener("pointermove", this._events.get("pointermove"));
    window.addEventListener("pointerup", this._events.get("pointerup"));
    window.addEventListener("pointercancel", this._events.get("pointerup"));
  }
  async setMap(path) {
    this._map_path = path;
    const map2 = await STORE.get(path);
    if (this._map_path !== path)
      return;
    this.map = map2;
    this._renderMapImage();
  }
  setCenter(point) {
    const center = this._clampCenter(point);
    if (center.x === this.center.x && center.y === this.center.y)
      return;
    this.center = center;
    this._renderMap();
  }
  setZoom(new_zoom) {
    new_zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, new_zoom));
    if (new_zoom === this.zoom)
      return;
    this.zoom = new_zoom;
    this._renderMap();
  }
  /**
   * Override the texture budget for fixed (zoom-disabled) maps, in
   * megapixels. Pass 0 to restore the default of twice the container pixels.
   */
  setFixedResolution(megapixels) {
    const value = megapixels > 0 ? megapixels : 0;
    if (this.fixed_resolution_megapixels === value)
      return;
    this.fixed_resolution_megapixels = value;
    if (this.disable_zoom)
      this._renderMapImage();
  }
  setOptions(options) {
    const was_zoom_disabled = this.disable_zoom;
    this.disable_zoom = !!options?.disable_zoom;
    this.disable_pan = !!options?.disable_pan;
    if (was_zoom_disabled !== this.disable_zoom)
      this._renderMapImage();
  }
  /** Number of overlays currently attached to the map */
  get overlay_count() {
    return this._overlay_instances.length;
  }
  /** Human-readable description of the current texture sizing mode, for debug */
  get texture_mode() {
    if (this.disable_zoom) {
      return this.fixed_resolution_megapixels ? `fixed ${this.fixed_resolution_megapixels}MP` : `fixed ${FIXED_TEXTURE_CONTAINER_MULTIPLIER}\xD7 container`;
    }
    return isMobileDevice() ? `mobile ${MOBILE_TEXTURE_MEGAPIXELS}MP` : `desktop ${DESKTOP_TEXTURE_MEGAPIXELS}MP`;
  }
  /** Toggle rendering of debugging info over the map */
  setDebug(enabled) {
    if (this.debug === enabled)
      return;
    this.debug = enabled;
    if (enabled) {
      const move = (e) => {
        this.debug_info.pointer = this._eventToMap(e);
        this.debug_info.hover_id = this._elementAt(this.debug_info.pointer);
        this._renderMap();
      };
      const leave = () => {
        this.debug_info.pointer = null;
        this.debug_info.hover_id = "";
        this._renderMap();
      };
      const click = (e) => {
        const point = this._eventToMap(e);
        console.log(`[MAP][DEBUG] Click at { x: ${point.x.toFixed(4)}, y: ${point.y.toFixed(4)} } on "${this._elementAt(point) || "no element"}"`);
      };
      this._events.set("debug_move", move);
      this._events.set("debug_leave", leave);
      this._events.set("debug_click", click);
      this.container.addEventListener("pointermove", move);
      this.container.addEventListener("pointerleave", leave);
      this.container.addEventListener("click", click);
    } else {
      for (const name of ["debug_move", "debug_leave", "debug_click"]) {
        const handler = this._events.get(name);
        if (!handler)
          continue;
        const event_name = name === "debug_move" ? "pointermove" : name === "debug_leave" ? "pointerleave" : "click";
        this.container.removeEventListener(event_name, handler);
        this._events.delete(name);
      }
      this.debug_info.pointer = null;
      this.debug_info.hover_id = "";
      this.debug_info.highlight_id = "";
    }
    this._applyOverlayOutlines();
    this._renderMap();
  }
  /** Highlight a map element while debug mode is active */
  setDebugHighlight(ref) {
    if (this.debug_info.highlight_id === ref)
      return;
    this.debug_info.highlight_id = ref;
    if (this.debug)
      this._renderMap();
  }
  /** Center the view on the map element with the given ID */
  focusOn(ref) {
    const bounds = this.map?.element_bounds.get(ref);
    if (!bounds)
      return;
    this.setCenter({
      x: bounds.x + bounds.w / 2,
      y: bounds.y + bounds.h / 2
    });
    this._notifyViewChange();
  }
  /**
   * Replace the overlays. A wrapper whose content element is still present
   * is kept, so that content is not detached and attached again when an
   * unrelated overlay changes.
   */
  setOverlays(overlays) {
    const old_wrappers = /* @__PURE__ */ new Map();
    for (const { overlay, element } of this._overlay_instances) {
      if (typeof overlay.contents === "string")
        element.remove();
      else
        old_wrappers.set(overlay.contents, element);
    }
    this._overlay_instances = [];
    const wrappers = [];
    for (const overlay of overlays) {
      const reused = typeof overlay.contents === "string" ? void 0 : old_wrappers.get(overlay.contents);
      if (reused)
        old_wrappers.delete(overlay.contents);
      const element = reused || document.createElement("div");
      element.style.cssText = "position: absolute; top: 0; left: 0; display: flex; align-items: center; justify-content: center; transform-origin: center center; pointer-events: none;";
      if (overlay.z_index != null) {
        element.style.zIndex = `${overlay.z_index}`;
      }
      element.classList.add(MAP_OVERLAY_CLASS);
      element.classList.toggle("map-overlay-hover", !!overlay.hover);
      if (overlay.hover)
        element.style.pointerEvents = "auto";
      if (typeof overlay.contents === "string") {
        element.innerHTML = overlay.contents;
      } else if (overlay.contents.parentNode !== element) {
        element.appendChild(overlay.contents);
      }
      wrappers.push(element);
      this._overlay_instances.push({ overlay, element });
    }
    for (const element of old_wrappers.values())
      element.remove();
    let expected = this.overlays.firstChild;
    for (const element of wrappers) {
      if (element === expected) {
        expected = element.nextSibling;
      } else {
        this.overlays.insertBefore(element, expected);
      }
    }
    this._applyOverlayOutlines();
    this._updateOverlayPositions();
  }
  /** Outline overlay elements while debug mode is active */
  _applyOverlayOutlines() {
    for (const { element } of this._overlay_instances) {
      element.style.outline = this.debug ? "1px dashed #f0f" : "";
    }
  }
  /** ID of the smallest map element containing the given point */
  _elementAt(point) {
    let best = "";
    let best_area = Number.POSITIVE_INFINITY;
    for (const [id, bounds] of this.map?.element_bounds || []) {
      if (point.x < bounds.x || point.x > bounds.x + bounds.w || point.y < bounds.y || point.y > bounds.y + bounds.h) {
        continue;
      }
      const area = bounds.w * bounds.h;
      if (area < best_area) {
        best = id;
        best_area = area;
      }
    }
    return best;
  }
  setActions(actions) {
    for (const [event_name, handler] of this._action_event_handlers) {
      this.container.removeEventListener(event_name, handler);
    }
    this._action_event_handlers.clear();
    this._action_last_triggered.clear();
    this._actions = actions;
    const event_names = new Set(actions.flatMap((_) => _.events));
    for (const event_name of event_names) {
      const handler = (e) => this._handleActionEvent(event_name, e);
      this._action_event_handlers.set(event_name, handler);
      this.container.addEventListener(event_name, handler);
    }
    if (!this._events.has("action_pointerdown")) {
      const handler = (e) => {
        this._action_pointerdown_pos = { x: e.clientX, y: e.clientY };
      };
      this._events.set("action_pointerdown", handler);
      this.container.addEventListener("pointerdown", handler);
    }
  }
  /** Apply CSS to the map's SVG elements. Mapping of CSS selector to style declaration */
  setStyles(styles) {
    let style_content = "";
    for (const [selector, css_text] of Object.entries(styles)) {
      if (css_text) {
        style_content += `svg ${cleanCssSelector(selector)} { ${css_text} }
`;
      }
    }
    if (style_content !== this.styles_string) {
      this.styles_string = style_content;
      this._renderMapImage();
    }
  }
  destroy() {
    this.setDebug(false);
    this._resize_observer?.disconnect();
    this._resize_observer = null;
    this.container.removeEventListener("wheel", this._events.get("wheel"));
    this.container.removeEventListener("pointerdown", this._events.get("pointerdown"));
    window.removeEventListener("pointermove", this._events.get("pointermove"));
    window.removeEventListener("pointerup", this._events.get("pointerup"));
    window.removeEventListener("pointercancel", this._events.get("pointerup"));
    for (const [event_name, handler] of this._action_event_handlers) {
      this.container.removeEventListener(event_name, handler);
    }
    this._action_event_handlers.clear();
    this._action_last_triggered.clear();
    this._actions = [];
    if (this._events.has("action_pointerdown")) {
      const handler = this._events.get("action_pointerdown");
      this.container.removeEventListener("pointerdown", handler);
      this._events.delete("action_pointerdown");
    }
    this._action_pointerdown_pos = null;
    this._image_generation++;
    this._map_path = "";
    if (this._image_frame_id !== null) {
      cancelAnimationFrame(this._image_frame_id);
      this._image_frame_id = null;
    }
    if (this._draw_frame_id !== null) {
      cancelAnimationFrame(this._draw_frame_id);
      this._draw_frame_id = null;
    }
    if (this._notify_frame_id !== null) {
      cancelAnimationFrame(this._notify_frame_id);
      this._notify_frame_id = null;
    }
    for (const instance of this._overlay_instances) {
      instance.element.remove();
    }
    this._overlay_instances = [];
    this.map_image = null;
    this._prepared_svg = null;
    this.container.replaceChildren();
  }
  /**
   * Pixels per normalised map unit on each axis at the given zoom level.
   * At zoom 1 the whole map image fits within the view.
   */
  _viewScale(zoom = this.zoom) {
    const aspect = this.map?.aspect_ratio || 1;
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    const fit_height = fittedMapHeight(width, height, aspect) * zoom;
    return { x: fit_height * aspect, y: fit_height };
  }
  /** Position in the container, in CSS pixels, of a point on the map (0 to 1) */
  screenPoint(point) {
    const scale = this._viewScale();
    return {
      x: (point.x - this.center.x) * scale.x + (this.container.clientWidth || 1) / 2,
      y: (point.y - this.center.y) * scale.y + (this.container.clientHeight || 1) / 2
    };
  }
  /** Convert a pointer event position to normalised map coordinates (0-1) */
  _eventToMap(e, rect = this.container.getBoundingClientRect()) {
    const scale = this._viewScale();
    return {
      x: (e.clientX - rect.left - rect.width / 2) / scale.x + this.center.x,
      y: (e.clientY - rect.top - rect.height / 2) / scale.y + this.center.y
    };
  }
  _clampCenter(point) {
    return {
      x: Math.max(0, Math.min(1, point.x)),
      y: Math.max(0, Math.min(1, point.y))
    };
  }
  /** Zoom about a fixed screen position so the point under it stays in place */
  _zoomAboutPoint(new_zoom, position) {
    const old_zoom = this.zoom;
    new_zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, new_zoom));
    if (new_zoom === old_zoom)
      return;
    const rect = this.container.getBoundingClientRect();
    const fixed_point = this._eventToMap({ clientX: position.x, clientY: position.y }, rect);
    const new_scale = this._viewScale(new_zoom);
    const new_center = {
      x: fixed_point.x - (position.x - rect.left - rect.width / 2) / new_scale.x,
      y: fixed_point.y - (position.y - rect.top - rect.height / 2) / new_scale.y
    };
    this.zoom = new_zoom;
    this.center = this._clampCenter(new_center);
    this._renderMap();
    this._notifyViewChange();
  }
  _onWheel(e) {
    e.preventDefault();
    if (this.disable_zoom || !this.map_image)
      return;
    const zoom_delta = e.deltaY > 0 ? 0.97 : 1.03;
    this._zoomAboutPoint(this.zoom * zoom_delta, {
      x: e.clientX,
      y: e.clientY
    });
  }
  _onPointerDown(e) {
    if (!this.map_image)
      return;
    if (e.button !== 0)
      return;
    this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this._pointers.size === 2) {
      this._is_panning = false;
      const [p1, p2] = [...this._pointers.values()];
      this._pinch_distance = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      return;
    }
    if (this.disable_pan)
      return;
    this._is_panning = true;
    this._pan_start = { x: e.clientX, y: e.clientY };
    this._pan_exceeded_threshold = false;
    this.container.style.cursor = "grabbing";
  }
  _onPointerMove(e) {
    const last = this._pointers.get(e.pointerId);
    if (!last)
      return;
    this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this._pointers.size === 2 && this._pinch_distance) {
      if (this.disable_zoom)
        return;
      const [p1, p2] = [...this._pointers.values()];
      const distance = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      if (distance > 0) {
        this._zoomAboutPoint(this.zoom * (distance / this._pinch_distance), { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 });
        this._pinch_distance = distance;
      }
      return;
    }
    if (!this._is_panning)
      return;
    if (this._pan_start && !this._pan_exceeded_threshold && Math.hypot(e.clientX - this._pan_start.x, e.clientY - this._pan_start.y) > 5) {
      this._pan_exceeded_threshold = true;
    }
    const scale = this._viewScale();
    this.center = this._clampCenter({
      x: this.center.x - (e.clientX - last.x) / scale.x,
      y: this.center.y - (e.clientY - last.y) / scale.y
    });
    this._renderMap();
    this._notifyViewChange();
  }
  _onPointerUp(e) {
    this._pointers.delete(e.pointerId);
    if (this._pointers.size < 2) {
      this._pinch_distance = null;
    }
    if (this._is_panning && this._pointers.size === 0) {
      this._is_panning = false;
      this.container.style.cursor = "";
    }
  }
  _onResize() {
    this._renderMap();
    if (this.disable_zoom && !this.fixed_resolution_megapixels) {
      const { width, height } = this._textureDimensions();
      if (width !== this._texture_width || height !== this._texture_height) {
        this._renderMapImage();
      }
    }
  }
  /**
   * Total texture pixel budget for the current map. Zoomable maps use a
   * fixed megapixel budget (reduced on mobile) so the map stays sharp when
   * zoomed in. Fixed maps never scale up, so they only need enough pixels
   * to cover the container, defaulting to twice the container's pixel count.
   */
  _targetTexturePixels() {
    if (this.disable_zoom) {
      if (this.fixed_resolution_megapixels > 0) {
        return this.fixed_resolution_megapixels * 1e6;
      }
      const container_pixels = (this.container.clientWidth || 1) * (this.container.clientHeight || 1);
      return container_pixels * FIXED_TEXTURE_CONTAINER_MULTIPLIER;
    }
    const megapixels = isMobileDevice() ? MOBILE_TEXTURE_MEGAPIXELS : DESKTOP_TEXTURE_MEGAPIXELS;
    return megapixels * 1e6;
  }
  /**
   * Texture dimensions matching the SVG's aspect ratio with a total area of
   * `_targetTexturePixels()`. Each side is clamped to the maximum canvas
   * dimension, so very wide or tall maps render slightly below the budget.
   */
  _textureDimensions() {
    const aspect = this.map?.aspect_ratio || 1;
    const target_pixels = this._targetTexturePixels();
    const height = Math.sqrt(target_pixels / aspect);
    const width = height * aspect;
    return {
      width: Math.max(1, Math.min(MAX_TEXTURE_DIMENSION, Math.round(width))),
      height: Math.max(1, Math.min(MAX_TEXTURE_DIMENSION, Math.round(height)))
    };
  }
  _renderMapImage() {
    if (this._image_frame_id !== null) {
      cancelAnimationFrame(this._image_frame_id);
    }
    this._image_frame_id = requestAnimationFrame(() => {
      this._image_frame_id = null;
      this._doRenderMapImage();
    });
  }
  _doRenderMapImage() {
    if (!this.map?.raw_data)
      return;
    const generation = ++this._image_generation;
    const { width, height } = this._textureDimensions();
    this._texture_width = width;
    this._texture_height = height;
    const prepared = this._preparedSvg(width, height);
    if (!prepared)
      return;
    const { head, tail } = prepared;
    const svg_string = this.styles_string ? `${head}<style xmlns="${SVG_NS2}">${escapeXml(this.styles_string)}</style>${tail}` : `${head}${tail}`;
    const svg_blob = new Blob([svg_string], { type: "image/svg+xml" });
    const url = URL.createObjectURL(svg_blob);
    const svg_image = new Image();
    svg_image.onload = () => {
      URL.revokeObjectURL(url);
      if (generation !== this._image_generation)
        return;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        console.error("Failed to get canvas context");
        return;
      }
      ctx.drawImage(svg_image, 0, 0, width, height);
      this.map_image = canvas;
      this._renderMap();
    };
    svg_image.onerror = () => {
      URL.revokeObjectURL(url);
      console.error("Failed to load map image");
    };
    svg_image.src = url;
  }
  /**
   * The map SVG sized to the texture, as text split at the root's closing
   * tag. Parsing a large SVG is slow, so this is cached for each map and
   * texture size and style changes only add a style element. `null` when the
   * map has no SVG.
   */
  _preparedSvg(width, height) {
    const data = this.map.raw_data;
    const cached = this._prepared_svg;
    if (cached?.data === data && cached.width === width && cached.height === height) {
      return cached;
    }
    const doc = new DOMParser().parseFromString(data, "image/svg+xml");
    const svg_element = doc.querySelector("svg");
    if (!svg_element)
      return null;
    if (!svg_element.getAttribute("viewBox")) {
      const attr_width = parseFloat(svg_element.getAttribute("width") || "");
      const attr_height = parseFloat(svg_element.getAttribute("height") || "");
      if (attr_width > 0 && attr_height > 0) {
        svg_element.setAttribute("viewBox", `0 0 ${attr_width} ${attr_height}`);
      }
    }
    if (svg_element.getAttribute("viewBox")) {
      svg_element.setAttribute("width", `${width}`);
      svg_element.setAttribute("height", `${height}`);
    }
    svg_element.appendChild(doc.createComment(""));
    const svg_string = new XMLSerializer().serializeToString(svg_element);
    const split = svg_string.lastIndexOf("</");
    this._prepared_svg = {
      data,
      width,
      height,
      head: svg_string.slice(0, split),
      tail: svg_string.slice(split)
    };
    return this._prepared_svg;
  }
  _renderMap() {
    if (this._draw_frame_id !== null)
      return;
    this._draw_frame_id = requestAnimationFrame(() => {
      this._draw_frame_id = null;
      this._drawMap();
    });
  }
  _drawMap() {
    if (!this.map_image)
      return;
    const draw_start = this.debug ? performance.now() : 0;
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    const dpr = window.devicePixelRatio || 1;
    if (this.canvas.width !== Math.round(width * dpr) || this.canvas.height !== Math.round(height * dpr)) {
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
      this.canvas.style.width = `${width}px`;
      this.canvas.style.height = `${height}px`;
    }
    const scale = this._viewScale();
    const view_left = this.center.x - width / 2 / scale.x;
    const view_top = this.center.y - height / 2 / scale.y;
    const sx0 = Math.max(0, view_left);
    const sy0 = Math.max(0, view_top);
    const sx1 = Math.min(1, view_left + width / scale.x);
    const sy1 = Math.min(1, view_top + height / scale.y);
    this._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this._ctx.clearRect(0, 0, width, height);
    if (sx1 > sx0 && sy1 > sy0) {
      this._ctx.imageSmoothingEnabled = true;
      this._ctx.imageSmoothingQuality = "high";
      const img_w = this.map_image.width;
      const img_h = this.map_image.height;
      this._ctx.drawImage(this.map_image, sx0 * img_w, sy0 * img_h, (sx1 - sx0) * img_w, (sy1 - sy0) * img_h, (sx0 - view_left) * scale.x, (sy0 - view_top) * scale.y, (sx1 - sx0) * scale.x, (sy1 - sy0) * scale.y);
    }
    if (this.debug) {
      this._drawDebugInfo(scale, view_left, view_top);
      const now = performance.now();
      this.debug_info.last_draw_ms = now - draw_start;
      this._debug_draw_count++;
      if (now - this._debug_count_start >= 1e3) {
        this.debug_info.draws_last_second = this._debug_draw_count;
        this._debug_draw_count = 0;
        this._debug_count_start = now;
      }
    }
    this._updateOverlayPositions();
  }
  /** Draw element bounds, map border and view crosshair over the map */
  _drawDebugInfo(scale, view_left, view_top) {
    if (!this.map)
      return;
    const ctx = this._ctx;
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    const toScreenX = (x) => (x - view_left) * scale.x;
    const toScreenY = (y) => (y - view_top) * scale.y;
    ctx.strokeStyle = "#f0f";
    ctx.lineWidth = 2;
    ctx.strokeRect(toScreenX(0), toScreenY(0), scale.x, scale.y);
    ctx.strokeStyle = "rgba(0, 200, 255, 0.6)";
    ctx.lineWidth = 1;
    for (const [, bounds] of this.map.element_bounds) {
      const x = toScreenX(bounds.x);
      const y = toScreenY(bounds.y);
      const w = bounds.w * scale.x;
      const h = bounds.h * scale.y;
      if (x + w < 0 || y + h < 0 || x > width || y > height)
        continue;
      ctx.strokeRect(x, y, w, h);
    }
    const highlight_id = this.debug_info.highlight_id || this.debug_info.hover_id;
    const hover_bounds = highlight_id ? this.map.element_bounds.get(highlight_id) : null;
    if (hover_bounds) {
      const x = toScreenX(hover_bounds.x);
      const y = toScreenY(hover_bounds.y);
      ctx.fillStyle = "rgba(255, 0, 255, 0.25)";
      ctx.fillRect(x, y, hover_bounds.w * scale.x, hover_bounds.h * scale.y);
      const label = `#${highlight_id}`;
      ctx.font = "12px monospace";
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillRect(x, y - 16, ctx.measureText(label).width + 8, 16);
      ctx.fillStyle = "#fff";
      ctx.fillText(label, x + 4, y - 4);
    }
    ctx.strokeStyle = "#f00";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 8, height / 2);
    ctx.lineTo(width / 2 + 8, height / 2);
    ctx.moveTo(width / 2, height / 2 - 8);
    ctx.lineTo(width / 2, height / 2 + 8);
    ctx.stroke();
  }
  _updateOverlayPositions() {
    if (!this.map?.element_bounds)
      return;
    const scale = this._viewScale();
    const mapToScreen = (point) => this.screenPoint(point);
    const setDisplay = (instance, value) => {
      if (instance.last_display === value)
        return;
      instance.last_display = value;
      instance.element.style.display = value;
    };
    const setTransform = (instance, value) => {
      if (instance.last_transform === value)
        return;
      instance.last_transform = value;
      instance.element.style.transform = value;
    };
    const setSize = (instance, w, h) => {
      const size = `${w} ${h}`;
      if (instance.last_size === size)
        return;
      instance.last_size = size;
      instance.element.style.width = w;
      instance.element.style.height = h;
    };
    for (const instance of this._overlay_instances) {
      const { overlay } = instance;
      if (overlay.min_zoom && this.zoom < overlay.min_zoom) {
        setDisplay(instance, "none");
        continue;
      }
      let bounds;
      if (typeof overlay.ref === "string") {
        bounds = this.map.element_bounds.get(overlay.ref);
        if (!bounds) {
          setDisplay(instance, "none");
          continue;
        }
      } else {
        bounds = __spreadValues({ w: 0, h: 0 }, overlay.ref);
      }
      setDisplay(instance, "");
      if (overlay.type === "box" && bounds.w > 0 && bounds.h > 0) {
        const top_left = mapToScreen({ x: bounds.x, y: bounds.y });
        setTransform(instance, `translate(${top_left.x}px, ${top_left.y}px)`);
        setSize(instance, `${bounds.w * scale.x}px`, `${bounds.h * scale.y}px`);
      } else {
        const screen_pos = mapToScreen({
          x: bounds.x + bounds.w / 2,
          y: bounds.y + bounds.h / 2
        });
        setSize(instance, "", "");
        const scale2 = overlay.scale_with_zoom ? ` scale(${this.zoom})` : "";
        const turn = overlay.heading === void 0 ? "" : ` rotate(${overlay.heading}deg)`;
        setTransform(instance, `translate(${screen_pos.x}px, ${screen_pos.y}px) translate(-50%, -50%)${scale2}${turn}`);
      }
    }
    this.onOverlaysMoved?.();
  }
  /**
   * Handle action events (click, pointer events, etc.) on the map.
   * Only the best matching action is triggered, where the best match is the
   * highest priority action with the smallest map element under the event.
   */
  _handleActionEvent(event_name, e) {
    if (!this.map_image || !this.map?.element_bounds)
      return;
    if (this._pan_exceeded_threshold)
      return;
    if (event_name === "click" && this._action_pointerdown_pos) {
      const dx = e.clientX - this._action_pointerdown_pos.x;
      const dy = e.clientY - this._action_pointerdown_pos.y;
      if (Math.hypot(dx, dy) > 5)
        return;
    }
    const norm = this._eventToMap(e);
    if (norm.x < 0 || norm.x > 1 || norm.y < 0 || norm.y > 1)
      return;
    let best = null;
    let best_area = Number.POSITIVE_INFINITY;
    for (const action of this._actions) {
      if (!action.events.includes(event_name))
        continue;
      if (action.ref === "*") {
        if (!best)
          best = action;
        continue;
      }
      const bounds = this.map.element_bounds.get(action.ref);
      if (!bounds)
        continue;
      if (norm.x < bounds.x || norm.x > bounds.x + bounds.w || norm.y < bounds.y || norm.y > bounds.y + bounds.h) {
        continue;
      }
      const area = bounds.w * bounds.h;
      if (!best || best.ref === "*" || (action.priority || 0) > (best.priority || 0) || (action.priority || 0) === (best.priority || 0) && area < best_area) {
        best = action;
        best_area = area;
      }
    }
    if (!best)
      return;
    const now = Date.now();
    const debounce_key = `${best.ref}:${event_name}`;
    const last_triggered = this._action_last_triggered.get(debounce_key) || 0;
    if (now - last_triggered < 300)
      return;
    this._action_last_triggered.set(debounce_key, now);
    best.callback(norm);
  }
  /**
   * Notify listeners of view changes from user interaction. Notifications
   * are coalesced to one per animation frame as pointer events can fire
   * more often than the display refreshes and listeners may be expensive
   */
  _notifyViewChange() {
    if (!this.onViewChange || this._notify_frame_id !== null)
      return;
    this._notify_frame_id = requestAnimationFrame(() => {
      this._notify_frame_id = null;
      this.onViewChange?.({
        zoom: this.zoom,
        center: __spreadValues({}, this.center)
      });
    });
  }
};

// libs/components/src/lib/map-zoom-controls.component.ts
function MapZoomControlsComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.isometric.set(!ctx_r2.isometric());
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.rotate.emit(-45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "rotate_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 8);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_10_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.rotate.emit(45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "rotate_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-base-200", ctx_r2.isometric())("text-secondary", ctx_r2.isometric());
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 11, ctx_r2.isometric() ? "EXPLORE.ISOMETRIC_UNLOCK" : "EXPLORE.ISOMETRIC_LOCK"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 13, ctx_r2.isometric() ? "EXPLORE.ISOMETRIC_UNLOCK" : "EXPLORE.ISOMETRIC_LOCK"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.isometric() ? "lock" : "view_in_ar");
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 15, "EXPLORE.ROTATE_LEFT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 17, "EXPLORE.ROTATE_LEFT"));
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(11, 19, "EXPLORE.ROTATE_RIGHT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 21, "EXPLORE.ROTATE_RIGHT"));
  }
}
function MapZoomControlsComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 16);
  }
}
function MapZoomControlsComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.mode() === "3d" ? "2D" : "3D", " ");
  }
}
function MapZoomControlsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275conditionalCreate(1, MapZoomControlsComponent_Conditional_1_Conditional_1_Template, 15, 23);
    \u0275\u0275elementStart(2, "button", 4);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.mode.set(ctx_r2.mode() === "3d" ? "2d" : "3d");
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275conditionalCreate(5, MapZoomControlsComponent_Conditional_1_Conditional_5_Template, 1, 1, "app-spinner", 5)(6, MapZoomControlsComponent_Conditional_1_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.mode() === "3d" && !ctx_r2.loading3d() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(3, 5, ctx_r2.loading3d() ? "EXPLORE.VIEW_3D_LOADING" : ctx_r2.mode() === "3d" ? "EXPLORE.VIEW_2D" : "EXPLORE.VIEW_3D"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 7, ctx_r2.loading3d() ? "EXPLORE.VIEW_3D_LOADING" : ctx_r2.mode() === "3d" ? "EXPLORE.VIEW_2D" : "EXPLORE.VIEW_3D"))("aria-busy", ctx_r2.loading3d());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.loading3d() ? 5 : 6);
  }
}
var MAP_ZOOM_STEP = 1.25;
var MapZoomControlsComponent = class _MapZoomControlsComponent {
  constructor() {
    this.step = MAP_ZOOM_STEP;
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = model(
      "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = model(
      false,
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can3d = input(
      false,
      ...ngDevMode ? [{ debugName: "can3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading3d = input(
      false,
      ...ngDevMode ? [{ debugName: "loading3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rotate = output();
  }
  static {
    this.\u0275fac = function MapZoomControlsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapZoomControlsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapZoomControlsComponent, selectors: [["map-zoom-controls"]], inputs: { zoom: [1, "zoom"], reset: [1, "reset"], mode: [1, "mode"], isometric: [1, "isometric"], can3d: [1, "can3d"], loading3d: [1, "loading3d"] }, outputs: { zoom: "zoomChange", reset: "resetChange", mode: "modeChange", isometric: "isometricChange", rotate: "rotate" }, decls: 18, vars: 19, consts: [[1, "absolute", "right-2", "bottom-16", "flex", "flex-col", "gap-2"], ["view-group", "", 1, "bg-base-100", "divide-base-300", "border-base-300", "flex", "flex-col", "divide-y", "overflow-hidden", "rounded-lg", "border", "shadow-md"], [1, "bg-base-100", "divide-base-300", "border-base-300", "flex", "flex-col", "divide-y", "overflow-hidden", "rounded-lg", "border", "shadow-md"], ["icon", "", "ripple", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "toggle-3d", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", "text-sm", "font-semibold", 3, "click", "appTooltip"], [1, "mx-auto", 3, "diameter"], ["icon", "", "ripple", "", "toggle-isometric", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "rotate-left", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "rotate-right", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"]], template: function MapZoomControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, MapZoomControlsComponent_Conditional_1_Template, 7, 9, "div", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "button", 3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_3_listener($event) {
          ctx.zoom.set(ctx.zoom() * ctx.step);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(6, "icon");
        \u0275\u0275text(7, "add");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "button", 3);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_8_listener($event) {
          ctx.zoom.set(ctx.zoom() / ctx.step);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(11, "icon");
        \u0275\u0275text(12, "remove");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "button", 3);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_13_listener($event) {
          ctx.reset.set(ctx.reset() + 1);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(16, "icon");
        \u0275\u0275text(17, "refresh");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.can3d() ? 1 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(4, 7, "EXPLORE.ZOOM_IN"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 9, "EXPLORE.ZOOM_IN"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(9, 11, "EXPLORE.ZOOM_OUT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 13, "EXPLORE.ZOOM_OUT"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(14, 15, "EXPLORE.ZOOM_RESET"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 17, "EXPLORE.ZOOM_RESET"));
      }
    }, dependencies: [IconComponent, TooltipDirective, SpinnerComponent, TranslatePipe], styles: ["\nbutton[_ngcontent-%COMP%] {\n  border-radius: 0;\n}\n/*# sourceMappingURL=map-zoom-controls.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapZoomControlsComponent, [{
    type: Component,
    args: [{ selector: "map-zoom-controls", template: `
        <div class="absolute right-2 bottom-16 flex flex-col gap-2">
            <!-- The view controls and the zoom controls are separate groups -->
            @if (can3d()) {
                <div
                    view-group
                    class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
                >
                    <!-- The 3D controls do nothing until the 3D view is on show -->
                    @if (mode() === '3d' && !loading3d()) {
                        <button
                            icon
                            ripple
                            toggle-isometric
                            [appTooltip]="
                                (isometric()
                                    ? 'EXPLORE.ISOMETRIC_UNLOCK'
                                    : 'EXPLORE.ISOMETRIC_LOCK'
                                ) | translate
                            "
                            [attr.aria-label]="
                                (isometric()
                                    ? 'EXPLORE.ISOMETRIC_UNLOCK'
                                    : 'EXPLORE.ISOMETRIC_LOCK'
                                ) | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            [class.bg-base-200]="isometric()"
                            [class.text-secondary]="isometric()"
                            (click)="
                                isometric.set(!isometric());
                                $event.stopPropagation()
                            "
                        >
                            <icon>{{
                                isometric() ? 'lock' : 'view_in_ar'
                            }}</icon>
                        </button>
                        <button
                            icon
                            ripple
                            rotate-left
                            [appTooltip]="'EXPLORE.ROTATE_LEFT' | translate"
                            [attr.aria-label]="
                                'EXPLORE.ROTATE_LEFT' | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            (click)="rotate.emit(-45); $event.stopPropagation()"
                        >
                            <icon>rotate_left</icon>
                        </button>
                        <button
                            icon
                            ripple
                            rotate-right
                            [appTooltip]="'EXPLORE.ROTATE_RIGHT' | translate"
                            [attr.aria-label]="
                                'EXPLORE.ROTATE_RIGHT' | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            (click)="rotate.emit(45); $event.stopPropagation()"
                        >
                            <icon>rotate_right</icon>
                        </button>
                    }
                    <!-- The toggle sits last so it keeps its place when the 3D controls show -->
                    <button
                        icon
                        ripple
                        toggle-3d
                        [appTooltip]="
                            (loading3d()
                                ? 'EXPLORE.VIEW_3D_LOADING'
                                : mode() === '3d'
                                  ? 'EXPLORE.VIEW_2D'
                                  : 'EXPLORE.VIEW_3D'
                            ) | translate
                        "
                        [attr.aria-label]="
                            (loading3d()
                                ? 'EXPLORE.VIEW_3D_LOADING'
                                : mode() === '3d'
                                  ? 'EXPLORE.VIEW_2D'
                                  : 'EXPLORE.VIEW_3D'
                            ) | translate
                        "
                        [attr.aria-busy]="loading3d()"
                        appTooltipPosition="left"
                        class="hover:bg-base-200 text-sm font-semibold"
                        (click)="
                            mode.set(mode() === '3d' ? '2d' : '3d');
                            $event.stopPropagation()
                        "
                    >
                        @if (loading3d()) {
                            <app-spinner class="mx-auto" [diameter]="16" />
                        } @else {
                            {{ mode() === '3d' ? '2D' : '3D' }}
                        }
                    </button>
                </div>
            }
            <div
                class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
            >
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_IN' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_IN' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="zoom.set(zoom() * step); $event.stopPropagation()"
                >
                    <icon>add</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_OUT' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_OUT' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="zoom.set(zoom() / step); $event.stopPropagation()"
                >
                    <icon>remove</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_RESET' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_RESET' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="reset.set(reset() + 1); $event.stopPropagation()"
                >
                    <icon>refresh</icon>
                </button>
            </div>
        </div>
    `, imports: [IconComponent, TranslatePipe, TooltipDirective, SpinnerComponent], styles: ["/* angular:styles/component:css;3acd8ef39876159d073e8897fa9cab043ba04b0b5279b833ba6e69fa287e4f39;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-zoom-controls.component.ts */\nbutton {\n  border-radius: 0;\n}\n/*# sourceMappingURL=map-zoom-controls.component.css.map */\n"] }]
  }], null, { zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }, { type: Output, args: ["modeChange"] }], isometric: [{ type: Input, args: [{ isSignal: true, alias: "isometric", required: false }] }, { type: Output, args: ["isometricChange"] }], can3d: [{ type: Input, args: [{ isSignal: true, alias: "can3d", required: false }] }], loading3d: [{ type: Input, args: [{ isSignal: true, alias: "loading3d", required: false }] }], rotate: [{ type: Output, args: ["rotate"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapZoomControlsComponent, { className: "MapZoomControlsComponent", filePath: "libs/components/src/lib/map-zoom-controls.component.ts", lineNumber: 166 });
})();

// libs/components/src/lib/dynamic-map.component.ts
var _c02 = ["mapContainer"];
var _c1 = ["feature"];
var _c2 = ["*"];
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.selector;
var _forTrack2 = ($index, $item) => $item.name;
var _forTrack3 = ($index, $item) => $item.text;
var _forTrack4 = ($index, $item) => $item.track_id || $index;
function DynamicMapComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 48);
  }
}
function DynamicMapComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
function DynamicMapComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DynamicMapComponent_Conditional_3_Conditional_0_Template, 1, 1, "app-spinner", 7);
    \u0275\u0275conditionalCreate(1, DynamicMapComponent_Conditional_3_Conditional_1_Template, 4, 3, "div", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.loading() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.error() ? 1 : -1);
  }
}
function DynamicMapComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_EMPTY"), " ");
  }
}
function DynamicMapComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "map-zoom-controls", 9);
    \u0275\u0275listener("zoomChange", function DynamicMapComponent_Conditional_6_Template_map_zoom_controls_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.zoomTo($event));
    });
    \u0275\u0275twoWayListener("resetChange", function DynamicMapComponent_Conditional_6_Template_map_zoom_controls_resetChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.reset, $event) || (ctx_r0.reset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("zoom", ctx_r0.zoom());
    \u0275\u0275twoWayProperty("reset", ctx_r0.reset);
  }
}
function DynamicMapComponent_Conditional_7_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function DynamicMapComponent_Conditional_7_For_5_Template_button_click_0_listener() {
      const section_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleDebugSection(section_r4.key));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-white/30", ctx_r0.debug_section() === section_r4.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", section_r4.key, " (", section_r4.count, ") ");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
  }
  if (rf & 2) {
    const prop_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("background", prop_r6.color);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Conditional_3_Template, 1, 2, "span", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prop_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(" " + prop_r6.name + ": " + prop_r6.value + ";");
    \u0275\u0275advance();
    \u0275\u0275conditional(prop_r6.color ? 3 : -1);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Template, 4, 2, "div", 16, _forTrack2);
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(block_r7.selector + " {");
    \u0275\u0275advance();
    \u0275\u0275repeater(block_r7.props);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("}");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.debug_filter().trim() ? "No matches" : "No styles");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_Template, 6, 2, null, null, _forTrack1, false, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_ForEmpty_2_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r0.debug_style_blocks());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, " [missing on map] ");
    \u0275\u0275elementEnd();
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("mouseenter", function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template_div_mouseenter_0_listener() {
      const entry_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.highlightDebugEntry(entry_r9));
    })("mouseleave", function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template_div_mouseleave_0_listener() {
      const entry_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.clearDebugHighlight(entry_r9));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Conditional_3_Template, 2, 0, "span", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r9 = ctx.$implicit;
    \u0275\u0275classProp("bg-red-500/20", entry_r9.missing)("text-red-200", entry_r9.missing)("cursor-default", entry_r9.ref);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r9.text);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r9.missing ? 3 : -1);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.debug_detail_empty_text());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template, 4, 8, "div", 19, _forTrack3, false, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_ForEmpty_2_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r0.debug_detail_entries());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function DynamicMapComponent_Conditional_7_Conditional_6_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.debug_filter, $event) || (ctx_r0.debug_filter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(1, "div", 15);
    \u0275\u0275conditionalCreate(2, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_Template, 3, 1)(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.debug_filter);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.debug_section() === "styles" ? 2 : 3);
  }
}
function DynamicMapComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11);
    \u0275\u0275repeaterCreate(4, DynamicMapComponent_Conditional_7_For_5_Template, 2, 4, "button", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DynamicMapComponent_Conditional_7_Conditional_6_Template, 4, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.debug_text(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.debug_sections());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.debug_section() ? 6 : -1);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_ng_container_0_Template, 1, 0, "ng-container", 24);
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext(2);
    const element_r11 = ctx_r9.$implicit;
    const \u0275$index_82_r12 = ctx_r9.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngComponentOutlet", element_r11.content)("ngComponentOutletInjector", ctx_r0.injectors()[\u0275$index_82_r12]);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 23);
  }
  if (rf & 2) {
    const element_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("innerHTML", element_r11.content, \u0275\u0275sanitizeHtml);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_ng_container_0_Template, 1, 0, "ng-container", 25);
  }
  if (rf & 2) {
    const element_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("ngTemplateOutlet", element_r11.content)("ngTemplateOutletContext", element_r11.data);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 22, 1);
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_Template, 1, 2, "ng-container")(4, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_4_Template, 1, 1, "div", 23)(5, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const element_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("el-id", element_r11.location)("track-id", element_r11.track_id);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r0.contentType(element_r11.content)) === "component" ? 3 : tmp_17_0 === "html" ? 4 : 5);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Template, 6, 3, "div");
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    \u0275\u0275conditional(element_r11 ? 0 : -1);
  }
}
function DynamicMapComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, DynamicMapComponent_Conditional_8_For_2_Template, 1, 1, null, null, _forTrack4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.features());
  }
}
var ZOOM_DURATION = 220;
var COVER_TIMEOUT = 4e3;
function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function copyOf(canvas) {
  if (!canvas.width || !canvas.height)
    return null;
  const copy = document.createElement("canvas");
  copy.width = canvas.width;
  copy.height = canvas.height;
  const context = copy.getContext("2d");
  if (!context)
    return null;
  context.drawImage(canvas, 0, 0);
  return copy;
}
var DynamicMapComponent = class _DynamicMapComponent {
  toggleDebugSection(section) {
    this.debug_section.update((current) => current === section ? null : section);
  }
  highlightDebugEntry(entry) {
    if (!entry.ref || entry.missing)
      return;
    this._map_viewer?.setDebugHighlight(entry.ref);
  }
  clearDebugHighlight(entry) {
    if (!entry.ref || entry.missing)
      return;
    this._map_viewer?.setDebugHighlight("");
  }
  constructor() {
    this._injector = inject(Injector);
    this._zone = inject(NgZone);
    this._map_viewer = null;
    this._viewer_version = signal(
      0,
      ...ngDevMode ? [{ debugName: "_viewer_version" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._zoom_frame = null;
    this._zoom_target = 1;
    this._cover = null;
    this._viewer_request = 0;
    this._line_layer = new MapLineLayer(!reducedMotion());
    this._last_src = "";
    this._map_container = viewChild(
      "mapContainer",
      ...ngDevMode ? [{ debugName: "_map_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._feature_elements = viewChildren("feature", __spreadValues({}, ngDevMode ? { debugName: "_feature_elements" } : (
      /* istanbul ignore next */
      {}
    )));
    this.src = input(
      "",
      ...ngDevMode ? [{ debugName: "src" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.center = model(
      { x: 0.5, y: 0.5 },
      ...ngDevMode ? [{ debugName: "center" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fixedResolution = input(
      0,
      ...ngDevMode ? [{ debugName: "fixedResolution" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug = model(
      false,
      ...ngDevMode ? [{ debugName: "debug" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = input(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = input(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      [],
      ...ngDevMode ? [{ debugName: "labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.actions = input(
      [],
      ...ngDevMode ? [{ debugName: "actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      "",
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = input(
      "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = input(
      false,
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mapInfo = output();
    this.mode3dFailed = output();
    this.loading3d = output();
    this._loading_3d = false;
    this.injectors = signal(
      [],
      ...ngDevMode ? [{ debugName: "injectors" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_interactive = computed(
      () => {
        const { disable_pan, disable_zoom } = this.options() || {};
        return !(disable_pan && disable_zoom);
      },
      ...ngDevMode ? [{ debugName: "is_interactive" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._element_mappings = signal(
      null,
      ...ngDevMode ? [{ debugName: "_element_mappings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._hotkey_sub = inject(HotkeysService).listen(["Control", "Alt", "Shift", "KeyG"], () => this.debug.update((state) => !state));
    this._debug_state = signal(
      null,
      ...ngDevMode ? [{ debugName: "_debug_state" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_text = computed(
      () => {
        const state = this._debug_state();
        if (!state)
          return "";
        const center = this.center();
        const status = this.error() ? "error" : this.loading() ? "loading" : this.src() ? "ready" : "no map";
        return [
          "MAP DEBUG (Ctrl+Alt+Shift+G)",
          `src:      ${this._middleTruncate(this.src().split("/").pop() || "\u2014", 36)}`,
          `status:   ${status}`,
          `texture:  ${state.texture} (${state.texture_mode})`,
          `aspect:   ${state.aspect}`,
          `view:     ${state.view}`,
          `zoom:     ${this.zoom().toFixed(2)}`,
          `center:   ${center.x.toFixed(3)}, ${center.y.toFixed(3)}`,
          `pointer:  ${state.pointer}`,
          `hover:    ${state.hover}`,
          `elements: ${state.elements}`,
          `overlays: ${state.overlays}`,
          `draw:     ${state.draw}`,
          ...state.extra
        ].join("\n");
      },
      ...ngDevMode ? [{ debugName: "debug_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_section = signal(
      null,
      ...ngDevMode ? [{ debugName: "debug_section" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "debug_filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_sections = computed(
      () => [
        { key: "styles", count: Object.keys(this.styles() || {}).length },
        { key: "features", count: (this.features() || []).length },
        { key: "labels", count: (this.labels() || []).length },
        { key: "actions", count: (this.actions() || []).length }
      ],
      ...ngDevMode ? [{ debugName: "debug_sections" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_style_blocks = computed(
      () => {
        if (this.debug_section() !== "styles")
          return [];
        const blocks = Object.entries(this.styles() || {}).map(([selector, style]) => ({
          selector,
          props: Object.entries(style).map(([name, value]) => {
            const value_text = `${value}`;
            const color = value_text.replace("!important", "").trim();
            return {
              name,
              value: value_text,
              color: typeof CSS !== "undefined" && CSS.supports("color", color) ? color : ""
            };
          })
        }));
        const filter = this.debug_filter().trim().toLowerCase();
        if (!filter)
          return blocks;
        return blocks.filter(({ selector, props }) => selector.toLowerCase().includes(filter) || props.some((prop) => `${prop.name}: ${prop.value}`.toLowerCase().includes(filter)));
      },
      ...ngDevMode ? [{ debugName: "debug_style_blocks" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_detail_entries = computed(
      () => {
        const section = this.debug_section();
        let entries;
        switch (section) {
          case "features":
            entries = this._describeFeatures();
            break;
          case "labels":
            entries = this._describeLabels();
            break;
          case "actions":
            entries = this._describeActions();
            break;
          default:
            return [];
        }
        const filter = this.debug_filter().trim().toLowerCase();
        if (filter) {
          entries = entries.filter((entry) => entry.text.toLowerCase().includes(filter));
        }
        return entries;
      },
      ...ngDevMode ? [{ debugName: "debug_detail_entries" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_detail_empty_text = computed(
      () => {
        const section = this.debug_section();
        const filter = this.debug_filter().trim();
        return filter ? "No matches" : `No ${section}`;
      },
      ...ngDevMode ? [{ debugName: "debug_detail_empty_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load3DViewer = () => import("./viewer-ZEQ2OJKS.js").then((m) => m.Map3DViewer);
    effect(() => {
      this._viewer_version();
      const src = this.src();
      if (src && this._map_viewer) {
        if (this._last_src && this._last_src !== src) {
          this.zoom.set(1);
          this.center.set({ x: 0.5, y: 0.5 });
        }
        this._last_src = src;
        this._loadMap(src);
      }
    });
    effect(() => {
      this._viewer_version();
      const styles = this.styles() || {};
      if (this._map_viewer) {
        this._applyStyles(styles);
      }
    });
    effect(() => {
      const lines = this.lines() || [];
      this._viewer_version();
      this._line_layer.setLines(lines);
      this._drawLines();
    });
    effect(() => {
      const features = this.features() || [];
      const labels = this.labels() || [];
      const feature_elements = this._feature_elements();
      this._viewer_version();
      if (this._map_viewer) {
        this._applyOverlays(features, labels, feature_elements);
      }
    });
    effect(() => {
      this.features();
      this._updateInjectors();
    });
    effect(() => {
      this._viewer_version();
      const actions = this.actions() || [];
      if (this._map_viewer) {
        this._applyActions(actions);
      }
    });
    effect(() => {
      this._viewer_version();
      const zoom_val = this.zoom() ?? 1;
      const viewer = this._map_viewer;
      if (!viewer)
        return;
      if (this._zoom_frame !== null) {
        if (zoom_val === this._zoom_target)
          return;
        this._cancelZoom();
      }
      viewer.setZoom(zoom_val);
      if (viewer.zoom !== zoom_val)
        this.zoom.set(viewer.zoom);
    });
    effect(() => {
      this._viewer_version();
      const center_val = this.center() ?? { x: 0.5, y: 0.5 };
      const viewer = this._map_viewer;
      if (!viewer)
        return;
      viewer.setCenter(__spreadValues({}, center_val));
      const { x, y } = viewer.center;
      if (x !== center_val.x || y !== center_val.y) {
        this.center.set({ x, y });
      }
    });
    effect(() => {
      this._viewer_version();
      const megapixels = this.fixedResolution() ?? 0;
      this._map_viewer?.setFixedResolution(megapixels);
    });
    effect(() => {
      this._viewer_version();
      const options = this.options();
      this._map_viewer?.setOptions(options || {});
    });
    effect(() => {
      if (this.reset() > 0) {
        this.zoom.set(1);
        this.center.set({ x: 0.5, y: 0.5 });
        const viewer = untracked(() => this._map_viewer);
        if (viewer && "resetView" in viewer)
          viewer.resetView();
      }
    });
    effect(() => {
      const mode = this.mode();
      untracked(() => this._useViewer(mode));
    });
    effect(() => {
      this._viewer_version();
      const isometric = this.isometric();
      const viewer = this._map_viewer;
      if (viewer && "setIsometric" in viewer) {
        viewer.setIsometric(isometric);
      }
    });
    effect(() => {
      this._viewer_version();
      const focus = this.focus();
      if (focus && this._element_mappings()) {
        this._map_viewer?.focusOn(focus);
      }
    });
    effect((onCleanup) => {
      this._viewer_version();
      this._map_viewer?.setDebug(this.debug());
      if (!this.debug()) {
        this._debug_state.set(null);
        this.debug_section.set(null);
        this.debug_filter.set("");
        return;
      }
      const update3 = () => {
        const viewer = this._map_viewer;
        if (!viewer)
          return;
        const image = viewer.map_image;
        const info = viewer.debug_info;
        this._debug_state.set({
          texture: image ? `${image.width}\xD7${image.height}` : "none",
          texture_mode: viewer.texture_mode,
          aspect: (viewer.map?.aspect_ratio || 1).toFixed(3),
          view: `${viewer.container.clientWidth}\xD7${viewer.container.clientHeight}`,
          pointer: info.pointer ? `${info.pointer.x.toFixed(3)}, ${info.pointer.y.toFixed(3)}` : "\u2014",
          hover: info.hover_id ? `#${info.hover_id}` : "\u2014",
          elements: viewer.map?.element_bounds.size || 0,
          overlays: viewer.overlay_count,
          draw: `${info.last_draw_ms.toFixed(1)}ms \xB7 ${info.draws_last_second}/s`,
          extra: "setAngles" in viewer ? this._debug3D(viewer) : []
        });
      };
      update3();
      const interval = setInterval(update3, 250);
      onCleanup(() => clearInterval(interval));
    });
  }
  ngOnInit() {
    this._useViewer(this.mode());
  }
  ngOnDestroy() {
    this._cancelZoom();
    this._viewer_request++;
    this._hotkey_sub.unsubscribe();
    this._map_viewer?.destroy();
    this._map_viewer = null;
    this._line_layer.destroy();
  }
  /** Draw the lines for the view of the viewer */
  _drawLines() {
    const viewer = this._map_viewer;
    if (viewer)
      this._line_layer.draw((point) => viewer.screenPoint(point));
  }
  _cancelZoom() {
    if (this._zoom_frame !== null)
      cancelAnimationFrame(this._zoom_frame);
    this._zoom_frame = null;
  }
  /** Change the zoom as a short animation. */
  zoomTo(zoom) {
    const viewer = this._map_viewer;
    this._cancelZoom();
    const from = viewer?.zoom ?? 0;
    if (!viewer || reducedMotion() || !(from > 0) || !(zoom > 0)) {
      return this.zoom.set(zoom);
    }
    const start = performance.now();
    const step = () => {
      if (this._map_viewer !== viewer) {
        this._cancelZoom();
        this._map_viewer?.setZoom(zoom);
        return;
      }
      const progress = Math.min(1, (performance.now() - start) / ZOOM_DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);
      viewer.setZoom(from * Math.pow(zoom / from, eased));
      if (progress < 1) {
        this._zoom_frame = requestAnimationFrame(step);
        return;
      }
      this._zoom_frame = null;
      this.zoom.set(viewer.zoom);
    };
    this._zoom_frame = requestAnimationFrame(step);
    this._zoom_target = zoom;
    this.zoom.set(zoom);
  }
  /**
   * Turn the 3D view about the centre of the view, in degrees clockwise.
   * An isometric view turns a quarter of a circle, to its next corner.
   */
  rotateBy(degrees) {
    const viewer = this._map_viewer;
    if (viewer && "turnBy" in viewer)
      viewer.turnBy(degrees);
  }
  /**
   * Use the viewer for a mode. The 3D viewer is loaded on first use; until
   * it arrives, and when it cannot start, the map is drawn in 2D.
   */
  async _useViewer(mode) {
    const container = this._map_container()?.nativeElement;
    if (!container)
      return;
    const request = ++this._viewer_request;
    this._setLoading3d(false);
    if (!this._map_viewer)
      this._setViewer(() => new MapViewer(container));
    const current = this._map_viewer;
    if ("setAngles" in current) {
      if (mode === "3d") {
        if (!this._cover)
          current.raise();
        return;
      }
      let cover2 = null;
      if (this._canAnimate(current)) {
        await current.lower(this._flatHeight(container, current));
        if (request !== this._viewer_request)
          return;
        cover2 = current.snapshot();
      }
      this._setViewer(() => new MapViewer(container));
      this._coverUntilDrawn(cover2);
      return;
    }
    if (mode === "2d")
      return;
    this._setLoading3d(true);
    let Map3DViewer;
    try {
      Map3DViewer = await this._load3DViewer();
    } catch (error) {
      console.warn("[MAP] 3D view failed to download.", error);
      if (request !== this._viewer_request)
        return;
      this._setLoading3d(false);
      return this.mode3dFailed.emit("load");
    }
    if (request !== this._viewer_request)
      return;
    this._setLoading3d(false);
    const last = this._map_viewer;
    const animate = !!last && this._canAnimate(last);
    const cover = animate ? copyOf(last.canvas) : null;
    const flat_height = this._flatHeight(container, last);
    try {
      this._setViewer(() => {
        const viewer = new Map3DViewer(container, {
          load: getMapDetails
        });
        if (cover)
          viewer.flatten(flat_height);
        return viewer;
      });
      this._coverUntilDrawn(cover);
    } catch (error) {
      console.warn("[MAP] 3D view failed to start.", error);
      if (!this._map_viewer) {
        this._setViewer(() => new MapViewer(container));
      }
      this.mode3dFailed.emit("unsupported");
    }
  }
  /**
   * Whether a change of view from a viewer can be animated: it has the
   * map of this component drawn, and the user has not asked for less motion.
   */
  _canAnimate(viewer) {
    return !reducedMotion() && !!viewer.map_image && !this.loading() && !this.error();
  }
  /** Height in CSS pixels at which the 2D view shows the whole map at zoom 1 */
  _flatHeight(container, viewer) {
    return fittedMapHeight(container.clientWidth || 1, container.clientHeight || 1, viewer?.map?.aspect_ratio || 1);
  }
  /**
   * Keep a picture of the last view over the new viewer until it has
   * drawn its map, so the map does not blink out between the two. A 3D
   * view that was flattened to match the picture is then raised.
   */
  _coverUntilDrawn(cover) {
    this._cover?.remove();
    this._cover = null;
    const viewer = this._map_viewer;
    if (!viewer)
      return;
    const uncover = () => {
      if (this._cover === cover)
        this._cover = null;
      cover?.remove();
      if (this._map_viewer === viewer && "raise" in viewer)
        viewer.raise();
    };
    if (!cover)
      return uncover();
    cover.style.cssText = "position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;";
    viewer.container.insertBefore(cover, viewer.overlays);
    this._cover = cover;
    const deadline = performance.now() + COVER_TIMEOUT;
    const check = () => {
      if (this._cover !== cover)
        return;
      const late = performance.now() > deadline;
      if (this._map_viewer !== viewer || this.error() || late) {
        return uncover();
      }
      if (!viewer.map_image || this.loading()) {
        return requestAnimationFrame(check);
      }
      const drawn = "ready" in viewer ? Promise.race([
        viewer.ready(),
        new Promise((done) => setTimeout(done, 1e3))
      ]) : Promise.resolve();
      drawn.then(() => requestAnimationFrame(uncover));
    };
    requestAnimationFrame(check);
  }
  _setLoading3d(loading) {
    if (loading === this._loading_3d)
      return;
    this._loading_3d = loading;
    this.loading3d.emit(loading);
  }
  /** Replace the viewer. Both kinds draw into the same container, so the old one goes first. */
  _setViewer(create3) {
    this._map_viewer?.destroy();
    this._map_viewer = null;
    const viewer = this._zone.runOutsideAngular(create3);
    this._map_viewer = viewer;
    viewer.container.insertBefore(this._line_layer.element, viewer.overlays);
    viewer.onOverlaysMoved = () => this._drawLines();
    viewer.onViewChange = (event) => this._zone.run(() => {
      if (this._zoom_frame === null)
        this.zoom.set(event.zoom);
      this.center.set(event.center);
    });
    this._viewer_version.update((version) => version + 1);
  }
  /**
   * Determine the type of content for rendering in template
   */
  contentType(content) {
    return typeof content === "string" ? "html" : content instanceof TemplateRef ? "template" : "component";
  }
  /** Zoom with + and -, and pan with the arrow keys */
  onKeydown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey)
      return;
    const { disable_zoom, disable_pan } = this.options() || {};
    const zoom = this.zoom() ?? 1;
    const { x, y } = this.center() ?? { x: 0.5, y: 0.5 };
    const step = 0.1 / zoom;
    const viewer = this._map_viewer;
    const pan = (across, down) => {
      if (disable_pan)
        return;
      if (viewer && "panBy" in viewer)
        viewer.panBy(across, down);
      else
        this.center.set({ x: x + step * across, y: y + step * down });
    };
    const changes = {
      "+": () => !disable_zoom && this.zoomTo(zoom * MAP_ZOOM_STEP),
      "=": () => !disable_zoom && this.zoomTo(zoom * MAP_ZOOM_STEP),
      "-": () => !disable_zoom && this.zoomTo(zoom / MAP_ZOOM_STEP),
      ArrowUp: () => pan(0, -1),
      ArrowDown: () => pan(0, 1),
      ArrowLeft: () => pan(-1, 0),
      ArrowRight: () => pan(1, 0)
    };
    if (!changes[event.key])
      return;
    event.preventDefault();
    changes[event.key]();
  }
  _loadMap(src) {
    const simp_url = src.toLowerCase();
    if (!simp_url.includes("svg") && !simp_url.includes("upload")) {
      this.loading.set(false);
      this.error.set(true);
      return;
    }
    this.loading.set(true);
    this.error.set(false);
    const viewer = this._map_viewer;
    viewer.setMap(src).then(() => {
      if (this.src() !== src || this._map_viewer !== viewer)
        return;
      this.loading.set(false);
      const mappings = Object.fromEntries(viewer.map?.element_bounds || []);
      this._element_mappings.set(mappings);
      this.mapInfo.emit(mappings);
    }).catch((e) => {
      console.warn("[MAP] Failed to load map.", e);
      if (this.src() !== src || this._map_viewer !== viewer)
        return;
      this.loading.set(false);
      this.error.set(true);
    });
  }
  _applyStyles(styles) {
    if (!this._map_viewer)
      return;
    const style_map = {};
    for (const [selector, style_obj] of Object.entries(styles)) {
      style_map[selector] = this._objectToCssText(style_obj);
    }
    this._map_viewer.setStyles(style_map);
  }
  _objectToCssText(style_obj) {
    return Object.entries(style_obj).map(([prop, value]) => {
      const kebab_prop = prop.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
      const important = `${value}`.includes("!important") ? "" : " !important";
      return `${kebab_prop}: ${value}${important}`;
    }).join("; ");
  }
  _applyOverlays(features, labels, feature_elements) {
    if (!this._map_viewer)
      return;
    const overlays = [];
    for (let i = 0; i < features.length; i++) {
      const feature = features[i];
      if (!feature.location)
        continue;
      const contents = feature_elements[i]?.nativeElement;
      if (!contents)
        continue;
      const fill_bounds = feature.hover || feature.full_size;
      overlays.push({
        ref: feature.location,
        type: fill_bounds ? "box" : "point",
        contents,
        scale_with_zoom: !fill_bounds,
        hover: feature.hover,
        z_index: feature.z_index,
        top_face: feature.top_face,
        heading: fill_bounds ? void 0 : feature.heading
      });
    }
    for (const label of labels) {
      if (!label.location || !label.content)
        continue;
      const element = document.createElement("label");
      element.className = ["map-label", ...label.css_class || []].join(" ");
      element.textContent = label.content;
      overlays.push({
        ref: label.location,
        type: "point",
        contents: element,
        scale_with_zoom: true,
        min_zoom: label.zoom_level,
        z_index: label.z_index
      });
    }
    this._map_viewer.setOverlays(overlays);
  }
  _applyActions(actions) {
    if (!this._map_viewer)
      return;
    const map_actions = [];
    for (const action of actions) {
      if (!action.id)
        continue;
      const events = this._convertActionTypes(action.action);
      if (events.length === 0)
        continue;
      const callback = (p) => {
        const synthetic_event = new CustomEvent("mapaction", {
          detail: { point: p }
        });
        action.callback(synthetic_event, { x: p.x, y: p.y });
      };
      map_actions.push({
        ref: action.id,
        events,
        priority: action.priority,
        callback
      });
    }
    this._map_viewer.setActions(map_actions);
  }
  _convertActionTypes(action_types) {
    const types = Array.isArray(action_types) ? action_types : [action_types];
    const events = [];
    for (const type of types) {
      switch (type) {
        case "click":
          events.push("click");
          break;
        case "mousedown":
        case "touchstart":
          events.push("pointerdown");
          break;
        case "mouseup":
        case "touchend":
          events.push("pointerup");
          break;
        case "enter":
          events.push("pointerenter");
          break;
        case "leave":
          events.push("pointerleave");
          break;
        case "*":
          events.push("click", "pointerdown", "pointerup", "pointerenter", "pointerleave");
          break;
        default:
          events.push(type);
      }
    }
    return unique(events);
  }
  /** Truncate the middle of a string with "..." to fit the given length */
  _middleTruncate(value, max_length) {
    if (value.length <= max_length)
      return value;
    const keep = max_length - 3;
    const front = Math.ceil(keep / 2);
    const back = keep - front;
    return `${value.slice(0, front)}...${value.slice(value.length - back)}`;
  }
  _formatLocation(location2) {
    return typeof location2 === "string" ? `#${location2}` : `${location2.x.toFixed(3)}, ${location2.y.toFixed(3)}`;
  }
  /** Debug panel lines for the 3D view: camera, scale, raised elements and GPU work */
  _debug3D(viewer) {
    const info = viewer.debug_info;
    const { width, depth } = viewer.size;
    const kinds = /* @__PURE__ */ new Map();
    for (const { kind } of viewer.footprints) {
      kinds.set(kind, (kinds.get(kind) || 0) + 1);
    }
    const raised = [...kinds].sort((a, b) => b[1] - a[1]).map(([kind, count]) => `${kind} ${count}`).join(", ");
    return [
      `camera:   tilt ${viewer.tilt.toFixed(1)}\xB0 \xB7 bearing ${viewer.bearing.toFixed(1)}\xB0${viewer.isometric ? " \xB7 isometric" : ""}`,
      `scale:    ${viewer.unit.toFixed(2)} units/m \xB7 ${width.toFixed(1)}\xD7${depth.toFixed(1)} m`,
      `raised:   ${viewer.footprints.length}${raised ? ` (${raised})` : ""}`,
      `surface:  ${info.surface || "\u2014"}`,
      `gpu:      ${info.draw_calls} calls \xB7 ${info.triangles.toLocaleString()} tris`
    ];
  }
  _debugRef(ref) {
    if (typeof ref !== "string") {
      return { location: this._formatLocation(ref), missing: false };
    }
    return {
      ref,
      location: this._formatLocation(ref),
      missing: !!this._element_mappings() && !this._element_mappings()?.[ref]
    };
  }
  _describeFeatures() {
    return (this.features() || []).map((feature, index) => {
      const target = this._debugRef(feature.location);
      const content = feature.content instanceof HTMLElement ? "element" : feature.content ? this.contentType(feature.content) : "none";
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          feature.track_id ? `track: ${feature.track_id}` : "",
          `content: ${content}`,
          feature.hover ? "hover" : "",
          feature.full_size ? "full-size" : "",
          feature.z_index != null ? `z: ${feature.z_index}` : "",
          feature.data && Object.keys(feature.data).length ? `data: ${Object.keys(feature.data).join(", ")}` : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  _describeLabels() {
    return (this.labels() || []).map((label, index) => {
      const target = this._debugRef(label.location);
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          `"${label.content}"`,
          label.zoom_level != null ? `zoom \u2265 ${label.zoom_level}` : "",
          label.css_class?.length ? `class: ${label.css_class.join(" ")}` : "",
          label.z_index != null ? `z: ${label.z_index}` : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  _describeActions() {
    return (this.actions() || []).map((action, index) => {
      const types = Array.isArray(action.action) ? action.action : [action.action];
      const target = this._debugRef(action.id);
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          types.join(", "),
          action.priority != null ? `priority: ${action.priority}` : "",
          action.zone ? "zone" : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  /**
   * Give each feature an injector with its data. A feature keeps its
   * injector, and so its component, while its key (track ID, or list index
   * without one) and data values stay the same. Changed data gets a new
   * injector, which rebuilds the component with the new values.
   */
  _updateInjectors() {
    const old_injectors = new Map(untracked(() => this.injectors()).map((injector, index) => [
      injector.get(MAP_FEATURE_DATA)?.track_id || index,
      injector
    ]));
    this.injectors.set((this.features() || []).map((f, index) => {
      const data = __spreadValues({ track_id: f.track_id }, f.data);
      const old = old_injectors.get(f.track_id || index);
      if (old && sameValues(old.get(MAP_FEATURE_DATA), data)) {
        return old;
      }
      return Injector.create({
        providers: [{ provide: MAP_FEATURE_DATA, useValue: data }],
        parent: this._injector
      });
    }));
  }
  static {
    this.\u0275fac = function DynamicMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DynamicMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DynamicMapComponent, selectors: [["dynamic-map"]], viewQuery: function DynamicMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map_container, _c02, 5)(ctx._feature_elements, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { src: [1, "src"], zoom: [1, "zoom"], center: [1, "center"], fixedResolution: [1, "fixedResolution"], debug: [1, "debug"], reset: [1, "reset"], styles: [1, "styles"], features: [1, "features"], labels: [1, "labels"], lines: [1, "lines"], actions: [1, "actions"], options: [1, "options"], focus: [1, "focus"], mode: [1, "mode"], isometric: [1, "isometric"] }, outputs: { zoom: "zoomChange", center: "centerChange", debug: "debugChange", reset: "resetChange", mapInfo: "mapInfo", mode3dFailed: "mode3dFailed", loading3d: "loading3d" }, ngContentSelectors: _c2, decls: 9, vars: 11, consts: [["mapContainer", ""], ["feature", ""], ["aria-roledescription", "map", 1, "absolute", "inset-0", 3, "keydown"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], [3, "zoom", "reset"], [1, "absolute", "top-2", "right-2", "z-40", "flex", "max-h-[80%]", "max-w-[32rem]", "flex-col", "rounded", "bg-black/80", "font-mono", "text-[11px]", "leading-4", "text-white"], ["hidden", ""], [1, "absolute", "z-30", 3, "diameter"], [1, "opacity-30"], [3, "zoomChange", "resetChange", "zoom", "reset"], [1, "pointer-events-none", "p-2", "whitespace-pre"], [1, "flex", "gap-1", "px-2", "pb-2"], [1, "rounded", "border", "border-white/30", "px-1", "hover:bg-white/20", 3, "bg-white/30"], [1, "rounded", "border", "border-white/30", "px-1", "hover:bg-white/20", 3, "click"], ["placeholder", "Filter...", 1, "mx-2", "mb-2", "rounded", "border", "border-white/30", "bg-white/10", "px-1", "outline-none", "placeholder:text-white/40", 3, "ngModelChange", "ngModel"], [1, "overflow-auto", "border-t", "border-white/20", "p-2", "whitespace-pre", "select-text"], [1, "flex", "items-center"], [1, "ml-1.5", "inline-block", "h-2.5", "w-2.5", "rounded-sm", "border", "border-white/40", 3, "background"], [1, "ml-1.5", "inline-block", "h-2.5", "w-2.5", "rounded-sm", "border", "border-white/40"], [1, "rounded", "px-1", 3, "bg-red-500/20", "text-red-200", "cursor-default"], [1, "rounded", "px-1", 3, "mouseenter", "mouseleave"], [1, "ml-1", "text-red-300"], [1, "pointer-events-none", "h-full", "w-full"], [3, "innerHTML"], [4, "ngComponentOutlet", "ngComponentOutletInjector"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function DynamicMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("keydown", function DynamicMapComponent_Template_div_keydown_0_listener($event) {
          return ctx.onKeydown($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_3_Template, 2, 2)(4, DynamicMapComponent_Conditional_4_Template, 4, 3, "div", 3);
        \u0275\u0275projection(5);
        \u0275\u0275conditionalCreate(6, DynamicMapComponent_Conditional_6_Template, 1, 2, "map-zoom-controls", 4);
        \u0275\u0275conditionalCreate(7, DynamicMapComponent_Conditional_7_Template, 7, 2, "div", 5);
        \u0275\u0275conditionalCreate(8, DynamicMapComponent_Conditional_8_Template, 3, 0, "div", 6);
      }
      if (rf & 2) {
        \u0275\u0275classProp("hidden", !ctx.src() || ctx.error());
        \u0275\u0275attribute("tabindex", ctx.is_interactive() ? 0 : -1)("role", ctx.is_interactive() ? "application" : "img")("aria-label", \u0275\u0275pipeBind1(2, 9, "COMMON.MAP"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.src() ? 3 : 4);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.options()?.controls ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.debug() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.injectors().length ? 8 : -1);
      }
    }, dependencies: [
      CommonModule,
      NgComponentOutlet,
      NgTemplateOutlet,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      SpinnerComponent,
      MapZoomControlsComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\napp-spinner[_ngcontent-%COMP%] {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n/*# sourceMappingURL=dynamic-map.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DynamicMapComponent, [{
    type: Component,
    args: [{ selector: "dynamic-map", template: `
        <div
            #mapContainer
            [attr.tabindex]="is_interactive() ? 0 : -1"
            [attr.role]="is_interactive() ? 'application' : 'img'"
            aria-roledescription="map"
            [attr.aria-label]="'COMMON.MAP' | translate"
            class="absolute inset-0"
            [class.hidden]="!src() || error()"
            (keydown)="onKeydown($event)"
        ></div>
        @if (src()) {
            @if (loading()) {
                <app-spinner class="absolute z-30" [diameter]="48" />
            }
            @if (error()) {
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="opacity-30">
                        {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                    </div>
                </div>
            }
        } @else {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_EMPTY' | translate }}
                </div>
            </div>
        }
        <ng-content />
        @if (options()?.controls) {
            <map-zoom-controls
                [zoom]="zoom()"
                (zoomChange)="zoomTo($event)"
                [(reset)]="reset"
            />
        }
        @if (debug()) {
            <div
                class="absolute top-2 right-2 z-40 flex max-h-[80%] max-w-[32rem] flex-col rounded bg-black/80 font-mono text-[11px] leading-4 text-white"
            >
                <div class="pointer-events-none p-2 whitespace-pre">
                    {{ debug_text() }}
                </div>
                <div class="flex gap-1 px-2 pb-2">
                    @for (section of debug_sections(); track section.key) {
                        <button
                            class="rounded border border-white/30 px-1 hover:bg-white/20"
                            [class.bg-white/30]="
                                debug_section() === section.key
                            "
                            (click)="toggleDebugSection(section.key)"
                        >
                            {{ section.key }} ({{ section.count }})
                        </button>
                    }
                </div>
                @if (debug_section()) {
                    <input
                        class="mx-2 mb-2 rounded border border-white/30 bg-white/10 px-1 outline-none placeholder:text-white/40"
                        placeholder="Filter..."
                        [(ngModel)]="debug_filter"
                    />
                    <div
                        class="overflow-auto border-t border-white/20 p-2 whitespace-pre select-text"
                    >
                        @if (debug_section() === 'styles') {
                            @for (
                                block of debug_style_blocks();
                                track block.selector
                            ) {
                                <div>{{ block.selector + ' {' }}</div>
                                @for (prop of block.props; track prop.name) {
                                    <div class="flex items-center">
                                        <span>{{
                                            '  ' +
                                                prop.name +
                                                ': ' +
                                                prop.value +
                                                ';'
                                        }}</span>
                                        @if (prop.color) {
                                            <span
                                                class="ml-1.5 inline-block h-2.5 w-2.5 rounded-sm border border-white/40"
                                                [style.background]="prop.color"
                                            ></span>
                                        }
                                    </div>
                                }
                                <div>{{ '}' }}</div>
                            } @empty {
                                <span>{{
                                    debug_filter().trim()
                                        ? 'No matches'
                                        : 'No styles'
                                }}</span>
                            }
                        } @else {
                            @for (
                                entry of debug_detail_entries();
                                track entry.text
                            ) {
                                <div
                                    class="rounded px-1"
                                    [class.bg-red-500/20]="entry.missing"
                                    [class.text-red-200]="entry.missing"
                                    [class.cursor-default]="entry.ref"
                                    (mouseenter)="highlightDebugEntry(entry)"
                                    (mouseleave)="clearDebugHighlight(entry)"
                                >
                                    <span>{{ entry.text }}</span>
                                    @if (entry.missing) {
                                        <span class="ml-1 text-red-300">
                                            [missing on map]
                                        </span>
                                    }
                                </div>
                            } @empty {
                                <span>{{ debug_detail_empty_text() }}</span>
                            }
                        }
                    </div>
                }
            </div>
        }
        @if (injectors().length) {
            <div hidden>
                @for (
                    element of features();
                    track $any(element).track_id || $index;
                    let i = $index
                ) {
                    @if (element) {
                        <div>
                            <div
                                #feature
                                class="pointer-events-none h-full w-full"
                                [attr.el-id]="element.location"
                                [attr.track-id]="$any(element).track_id"
                            >
                                @switch (contentType(element.content)) {
                                    @case ('component') {
                                        <ng-container
                                            *ngComponentOutlet="
                                                $any(element.content);
                                                injector: injectors()[i]
                                            "
                                        ></ng-container>
                                    }
                                    @case ('html') {
                                        <div
                                            [innerHTML]="element.content"
                                        ></div>
                                    }
                                    @default {
                                        <ng-container
                                            *ngTemplateOutlet="
                                                $any(element.content);
                                                context: $any(element).data
                                            "
                                        ></ng-container>
                                    }
                                }
                            </div>
                        </div>
                    }
                }
            </div>
        }
    `, imports: [
      CommonModule,
      FormsModule,
      TranslatePipe,
      SpinnerComponent,
      MapZoomControlsComponent
    ], styles: ["/* angular:styles/component:css;1efb6abb44639128eba31ae06d27663e297711216fbcd66ee63db95903400c85;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/dynamic-map.component.ts */\n:host {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\napp-spinner {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n/*# sourceMappingURL=dynamic-map.component.css.map */\n"] }]
  }], () => [], { _map_container: [{ type: ViewChild, args: ["mapContainer", { isSignal: true }] }], _feature_elements: [{ type: ViewChildren, args: ["feature", __spreadProps(__spreadValues({}, {}), { isSignal: true })] }], src: [{ type: Input, args: [{ isSignal: true, alias: "src", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], center: [{ type: Input, args: [{ isSignal: true, alias: "center", required: false }] }, { type: Output, args: ["centerChange"] }], fixedResolution: [{ type: Input, args: [{ isSignal: true, alias: "fixedResolution", required: false }] }], debug: [{ type: Input, args: [{ isSignal: true, alias: "debug", required: false }] }, { type: Output, args: ["debugChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], styles: [{ type: Input, args: [{ isSignal: true, alias: "styles", required: false }] }], features: [{ type: Input, args: [{ isSignal: true, alias: "features", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], actions: [{ type: Input, args: [{ isSignal: true, alias: "actions", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }], isometric: [{ type: Input, args: [{ isSignal: true, alias: "isometric", required: false }] }], mapInfo: [{ type: Output, args: ["mapInfo"] }], mode3dFailed: [{ type: Output, args: ["mode3dFailed"] }], loading3d: [{ type: Output, args: ["loading3d"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DynamicMapComponent, { className: "DynamicMapComponent", filePath: "libs/components/src/lib/dynamic-map.component.ts", lineNumber: 282 });
})();
function sameValues(a, b) {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.is(a[key], b[key]));
}

// libs/components/src/lib/confirm-modal.component.ts
var _c03 = ["heading"];
function ConfirmModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3);
    \u0275\u0275element(1, "icon", 6)(2, "p", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("icon", ctx_r0.icon());
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r0.safe_content(), \u0275\u0275sanitizeHtml);
  }
}
function ConfirmModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 4)(1, "div", 8);
    \u0275\u0275element(2, "app-spinner", 9);
    \u0275\u0275elementStart(3, "p", 10);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.loading());
  }
}
function ConfirmModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 5)(1, "button", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 12);
    \u0275\u0275listener("click", function ConfirmModalComponent_Conditional_6_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onConfirm());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, ctx_r0.cancel_text()), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("error", ctx_r0.destructive());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, ctx_r0.confirm_text()), " ");
  }
}
var CONFIRM_METADATA = {
  height: "auto"
};
var CONFIRM_CONTENT_TAGS = /* @__PURE__ */ new Set([
  "B",
  "BR",
  "EM",
  "I",
  "LI",
  "OL",
  "P",
  "STRONG",
  "UL"
]);
function filterConfirmContent(html) {
  const body = new DOMParser().parseFromString(html, "text/html").body;
  for (const el of Array.from(body.querySelectorAll("*"))) {
    if (!CONFIRM_CONTENT_TAGS.has(el.tagName)) {
      el.replaceWith(...Array.from(el.childNodes));
      continue;
    }
    for (const { name } of Array.from(el.attributes)) {
      el.removeAttribute(name);
    }
  }
  return body.innerHTML;
}
async function openConfirmModal(data, dialog) {
  const ref = dialog.open(ConfirmModalComponent, __spreadProps(__spreadValues({}, CONFIRM_METADATA), {
    data
  }));
  const confirmed = ref.componentInstance.event.pipe(first((_) => _.reason === "done"), map(() => ({ reason: "done" })));
  const result = await Promise.race([
    firstValueFrom(confirmed),
    firstValueFrom(ref.closed)
  ]);
  return {
    reason: result?.reason ?? null,
    loading: (s) => {
      ref.componentInstance.loading?.set(s);
      ref.disableClose = !!s;
    },
    close: () => ref.close()
  };
}
var ConfirmModalComponent = class _ConfirmModalComponent extends AsyncHandler {
  constructor() {
    super();
    this._dialog_ref = inject(DialogRef);
    this._data = inject(DIALOG_DATA);
    this.loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.event = new EventEmitter();
    this.title = signal(
      this._data.title || i18n("COMMON.CONFIRM"),
      ...ngDevMode ? [{ debugName: "title" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.content = signal(
      this._data.content || "Are you sure?",
      ...ngDevMode ? [{ debugName: "content" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.safe_content = computed(
      () => filterConfirmContent(this.content()),
      ...ngDevMode ? [{ debugName: "safe_content" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirm_text = signal(
      this._data.confirm_text || "COMMON.ACCEPT",
      ...ngDevMode ? [{ debugName: "confirm_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cancel_text = signal(
      this._data.cancel_text || "COMMON.CANCEL",
      ...ngDevMode ? [{ debugName: "cancel_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.destructive = signal(
      !!this._data.destructive,
      ...ngDevMode ? [{ debugName: "destructive" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.icon = signal(
      this._data.icon || {
        class: "material-symbols-rounded",
        content: "done"
      },
      ...ngDevMode ? [{ debugName: "icon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disableClose = () => this._dialog_ref.disableClose = true;
    this.enableClose = () => this._dialog_ref.disableClose = false;
    this._heading = viewChild.required(
      "heading",
      ...ngDevMode ? [{ debugName: "_heading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._focus_on_load = afterRenderEffect(() => {
      if (this.loading())
        this._heading().nativeElement.focus();
    });
  }
  ngOnInit() {
    if (this._data.close_delay) {
      this.timeout("close", () => this._dialog_ref.close(), this._data.close_delay);
    }
  }
  /** User confirmation of the content of the modal */
  onConfirm() {
    this.event.emit({ reason: "done" });
  }
  static {
    this.\u0275fac = function ConfirmModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ConfirmModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmModalComponent, selectors: [["confirm-modal"]], viewQuery: function ConfirmModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._heading, _c03, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, features: [\u0275\u0275InheritDefinitionFeature], decls: 7, vars: 3, consts: [["heading", ""], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "h-14", "w-[calc(100%-1rem)]", "min-w-[20rem]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", "tabindex", "-1", 1, "px-2", "text-xl", "font-medium", "focus:outline-none"], [1, "flex", "w-md", "max-w-[85vw]", "flex-col", "items-center", "space-y-4", "p-4", "sm:h-auto"], ["loading", ""], [1, "bg-base-200", "sticky", "bottom-0", "m-2", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border-none", "p-2"], [1, "text-5xl", 3, "icon"], ["content", "", 1, "text-center", "[&_ul]:my-2", "[&_ul]:text-left", 3, "innerHTML"], [1, "flex", "h-48", "w-full", "flex-col", "items-center", "justify-center", "space-y-4"], ["diameter", "32", "aria-hidden", "true"], ["announce", ""], ["btn", "", "ripple", "", "appDialogClose", "", 1, "inverse", "bg-base-100", "flex-1"], ["btn", "", "ripple", "", "name", "accept", 1, "flex-1", 3, "click"]], template: function ConfirmModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "h2", 2, 0);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(4, ConfirmModalComponent_Conditional_4_Template, 3, 2, "main", 3)(5, ConfirmModalComponent_Conditional_5_Template, 5, 1, "main", 4);
        \u0275\u0275conditionalCreate(6, ConfirmModalComponent_Conditional_6_Template, 7, 8, "footer", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.title(), " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 4 : 5);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 6 : -1);
      }
    }, dependencies: [
      SpinnerComponent,
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      AnnounceDirective,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmModalComponent, [{
    type: Component,
    args: [{
      selector: "confirm-modal",
      template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 h-14 w-[calc(100%-1rem)] min-w-[20rem] rounded-sm border-none p-2"
        >
            <h2
                #heading
                appDialogTitle
                tabindex="-1"
                class="px-2 text-xl font-medium focus:outline-none"
            >
                {{ title() }}
            </h2>
        </header>
        @if (!loading()) {
            <main
                class="flex w-md max-w-[85vw] flex-col items-center space-y-4 p-4 sm:h-auto"
            >
                <icon [icon]="icon()" class="text-5xl"></icon>
                <p
                    content
                    class="text-center [&_ul]:my-2 [&_ul]:text-left"
                    [innerHTML]="safe_content()"
                ></p>
            </main>
        } @else {
            <main loading>
                <div
                    class="flex h-48 w-full flex-col items-center justify-center space-y-4"
                >
                    <app-spinner diameter="32" aria-hidden="true"></app-spinner>
                    <p announce>{{ loading() }}</p>
                </div>
            </main>
        }
        @if (!loading()) {
            <footer
                class="bg-base-200 sticky bottom-0 m-2 flex items-center justify-center space-x-2 rounded-sm border-none p-2"
            >
                <button
                    btn
                    ripple
                    class="inverse bg-base-100 flex-1"
                    appDialogClose
                >
                    {{ cancel_text() | translate }}
                </button>
                <button
                    btn
                    ripple
                    name="accept"
                    class="flex-1"
                    [class.error]="destructive()"
                    (click)="onConfirm()"
                >
                    {{ confirm_text() | translate }}
                </button>
            </footer>
        }
    `,
      imports: [
        SpinnerComponent,
        TranslatePipe,
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        AnnounceDirective
      ]
    }]
  }], () => [], { _heading: [{ type: ViewChild, args: ["heading", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmModalComponent, { className: "ConfirmModalComponent", filePath: "libs/components/src/lib/confirm-modal.component.ts", lineNumber: 192 });
})();

// libs/components/src/lib/bulk-actions.ts
var BULK_CONCURRENCY = 5;
async function runBulk(items, action, concurrency = BULK_CONCURRENCY) {
  const failed = [];
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next++];
      try {
        await action(item);
      } catch {
        failed.push(item);
      }
    }
  };
  const workers = Math.max(1, Math.min(concurrency, items.length));
  await Promise.all(Array.from({ length: workers }, worker));
  return failed;
}

// libs/components/src/lib/maps-indoors.component.ts
var _c04 = ["map_container"];
function MapsIndoorsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
function MapsIndoorsComponent_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
}
function MapsIndoorsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function MapsIndoorsComponent_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleDirections());
    });
    \u0275\u0275elementStart(1, "icon");
    \u0275\u0275text(2, "place");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, MapsIndoorsComponent_Conditional_3_Conditional_5_Template, 1, 0, "app-spinner", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.viewing_directions() ? "Hide" : "Show", " Directions ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading_directions() ? 5 : -1);
  }
}
var DEFAULT_ZOOM2 = 18.5;
var DEFAULT_LOCATION = "-33.8567844,151.2152967";
var STYLE_SEARCH_CONCURRENCY = 6;
var MAX_INIT_ATTEMPTS2 = 60;
var RESOURCE_MAP = {};
var MapsIndoorsComponent = class _MapsIndoorsComponent extends AsyncHandler {
  constructor() {
    super();
    this._maps_people = inject(MapsPeopleService);
    this._org = inject(OrganisationService);
    this.zoneInput = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "zoneInput" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "zone" }));
    this.zone = linkedSignal(
      this.zoneInput,
      ...ngDevMode ? [{ debugName: "zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = input(
      void 0,
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      void 0,
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomInput = input(DEFAULT_ZOOM2, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "zoomInput" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "zoom" }));
    this.zoom = linkedSignal(
      this.zoomInput,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = input(
      void 0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomChange = output();
    this.zoneChange = output();
    this.show_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.viewing_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "viewing_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ignore_zoom = signal(
      false,
      ...ngDevMode ? [{ debugName: "ignore_zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._floor_list = [];
    this._styled_resources = /* @__PURE__ */ new Map();
    this._styling_run = 0;
    this._zoom_reported = false;
    this._pending_changes = {};
    this._container = viewChild(
      "map_container",
      ...ngDevMode ? [{ debugName: "_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._added_floor_selector = false;
    const data = sessionStorage.getItem("PLACEOS.mapsindoors.resources") || "{}";
    const value = JSON.parse(data);
    for (const key in value) {
      if (value.hasOwnProperty(key)) {
        RESOURCE_MAP[key] = value[key];
      }
    }
  }
  ngOnInit() {
    this.id = randomString(8);
    this._initialised.next(false);
    this._initialiseServices();
  }
  ngOnChanges(changes) {
    changes = __spreadValues(__spreadValues({}, this._pending_changes), changes);
    if (!this.is_initialised) {
      if (this.error())
        return;
      this._pending_changes = changes;
      return this.timeout("on_changes", () => this.ngOnChanges({}));
    }
    this._pending_changes = {};
    if (changes.zoneInput && this.zone()) {
      this._centerOnZone();
      this._setFloorFromZone();
    }
    if (changes.focus && this.focus()) {
      this._focusOnLocation();
    }
    if (changes.metadata) {
      this._updateMapStyling();
    }
    const zoom = this.zoom();
    if (changes.zoomInput && this._zoom_reported && zoom && !this.ignore_zoom()) {
      this._services?.mapsindoors.setZoom(zoom);
    }
    if (changes.reset) {
      this._services?.map?.setZoom(DEFAULT_ZOOM2);
      this._centerOnZone();
    }
    if (changes.options) {
      this._addFloorSelector();
    }
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._styling_run++;
    this._services?.mapsindoors.deallocate();
  }
  _setResource(id, resource2) {
    RESOURCE_MAP[id] = resource2;
    this.timeout("set_resource", () => {
      sessionStorage.setItem("PLACEOS.mapsindoors.resources", JSON.stringify(RESOURCE_MAP));
    });
  }
  /**
   * Start the map view. Waits up to a minute for the MapsIndoors SDK, then
   * shows an error.
   */
  _initialiseServices(attempt = 1) {
    if (!this._maps_people.is_ready || !window.mapsindoors) {
      if (attempt >= MAX_INIT_ATTEMPTS2) {
        this.error.set(true);
        return;
      }
      this.timeout("init", () => this._initialiseServices(attempt + 1), 1e3);
      return;
    }
    const [lat, long] = (this._org.building?.location || DEFAULT_LOCATION).split(",");
    const view_options = {
      element: this._container().nativeElement,
      center: { lat: parseFloat(lat), lng: parseFloat(long) },
      zoom: DEFAULT_ZOOM2,
      maxZoom: 24
    };
    let view_instance = null;
    switch (this._maps_people.map_service) {
      case MapService.GoogleMaps:
        log("MapsIndoors", "Using Google Maps API");
        view_instance = new mapsindoors.mapView.GoogleMapsView(view_options);
        break;
      case MapService.Mapbox:
        view_options.accessToken = this._maps_people.map_token;
        log("MapsIndoors", "Using Mapbox API");
        view_instance = new mapsindoors.mapView.MapboxView(view_options);
        break;
    }
    if (!view_instance) {
      notifyWarn(i18n("EXPLORE.MAPSINDOORS_INIT_FAILED"));
      this.error.set(true);
      return;
    }
    const provider = this._maps_people.map_service === MapService.GoogleMaps ? new mapsindoors.directions.GoogleMapsProvider() : new mapsindoors.directions.MapboxProvider(this._maps_people.map_token);
    const maps_indoors = new mapsindoors.MapsIndoors({
      mapView: view_instance
    });
    this._services = {
      mapsindoors: maps_indoors,
      view: view_instance,
      map: view_instance.getMap(),
      directions: new mapsindoors.services.DirectionsService(provider),
      directions_renderer: new mapsindoors.directions.DirectionsRenderer({
        mapsIndoors: maps_indoors
      })
    };
    this._initialised.next(true);
    if (this.zone()) {
      this._services.map.setZoom(DEFAULT_ZOOM2);
      this._centerOnZone();
    }
    this._addFloorSelector();
    this._services.mapsindoors.addListener("building_changed", (e) => this._handleBuildingChange(e));
    this._services.mapsindoors.addListener("floor_changed", (e) => this._handleLevelChange(e));
    this._services.mapsindoors.addListener("zoom_changed", (e) => this._handleZoomChange(e));
    this._services.mapsindoors.addListener("click", (e) => this._handleUserClick(e));
    this.timeout("resize", () => window.dispatchEvent(new Event("resize")), 100);
    this.timeout("focus", () => this._focusOnLocation());
    this.timeout("init_zoom", () => this._handleZoomChange(DEFAULT_ZOOM2));
  }
  clearDirections() {
    this._services.directions_renderer.setRoute(null);
    this.viewing_directions.set(false);
  }
  async toggleDirections() {
    if (this.viewing_directions()) {
      this.clearDirections();
      this._focusOnLocation();
      return;
    }
    const focus = this.focus();
    if (!focus)
      return;
    const items = await this._search(focus);
    if (!items?.length) {
      notifyError(i18n("EXPLORE.LOCATE_FAILED", { name: focus }));
      return;
    }
    this.loading_directions.set(true);
    const destination = this._coordinates(items[0]);
    const options = { timeout: 1e4, enableHighAccuracy: true };
    navigator.geolocation.getCurrentPosition(async (position) => {
      this._last_position = position;
      this.setDirectionsFromLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      }, destination);
    }, () => {
      if (this._last_position) {
        this.setDirectionsFromLocation({
          lat: this._last_position.coords.latitude,
          lng: this._last_position.coords.longitude
        }, destination);
        return;
      }
      this.loading_directions.set(false);
      notifyError(i18n("EXPLORE.LOCATE_CURRENT_FAILED"));
    }, options);
  }
  /**
   * Coordinates of a MapsIndoors location. Uses its GeoJSON anchor, which
   * is [lng, lat], or else the zone's building location, which is "lat,lng".
   */
  _coordinates(item) {
    const anchor = item.properties?.anchor?.coordinates;
    if (anchor)
      return { lat: anchor[1], lng: anchor[0] };
    const bld = this._org.buildings.find((bld2) => bld2.id === this.zone()?.parent_id);
    const [lat, lng] = (bld?.location || DEFAULT_LOCATION).split(",").map(parseFloat);
    return { lat, lng };
  }
  async setDirectionsFromLocation(from, to) {
    const distance = calculateDistance(to.lat, to.lng, from.lat, from.lng);
    const routeParameters = {
      origin: {
        lat: from.lat,
        lng: from.lng
      },
      destination: { lat: to.lat, lng: to.lng },
      travelMode: distance < 2 ? "WALKING" : "DRIVING"
    };
    const result = await this._services.directions.getRoute(routeParameters).catch((e) => {
      log("MapsIndoors", "Error fetching route: ", e.message || e, "warn");
      const origin_error = e instanceof TypeError && e.message?.includes("origin");
      if (!origin_error)
        return;
      notifyError(i18n("EXPLORE.LOCATE_ROUTE_FAILED", {
        error: i18n("EXPLORE.LOCATE_ORIGIN_ERROR")
      }));
    });
    this.loading_directions.set(false);
    if (!result)
      return;
    this._services.directions_renderer.setRoute(result);
    this.viewing_directions.set(true);
  }
  _handleZoomChange(level) {
    this.timeout("zoom_change", () => {
      this.ignore_zoom.set(true);
      this.zoom.set(level);
      this.zoomChange.emit(level);
      this._zoom_reported = true;
      this.timeout("reset_ignore_zoom", () => this.ignore_zoom.set(false), 50);
    }, 100);
  }
  _handleBuildingChange(building) {
    const id = building.externalId || building.id;
    log("MapsIndoors", `Building switched to "${id}"`);
    const floors = building.floors || {};
    this._floor_list = Object.keys(floors).map((key) => __spreadValues({
      index: key
    }, floors[key]));
    log("MapsIndoors", "Floor List:", this._floor_list);
    if (!this._services)
      return;
    const bld = this._org.buildings.find((_) => _.id === id || _.map_id === id);
    this.timeout("set_floor", () => {
      const has_set_floor = this._setFloorFromZone();
      if (!has_set_floor && building.defaultFloor) {
        this._handleLevelChange(building.defaultFloor);
      }
    });
    if (!bld)
      return;
    this._org.building = bld;
    this._last_building = bld.id;
  }
  async _handleLevelChange(index) {
    log("MapsIndoors", `Level switched to "${index}"`);
    const floor = this._floor_list.find((_) => _.index === index);
    const id = floor?.externalId || floor?.id;
    if (!this._services)
      return;
    const levels = this._org.active_levels();
    if (!levels)
      return;
    const new_level = levels.find((_) => _.map_id === id || _.id === id);
    if (!new_level)
      return;
    this.zone.set(new_level);
    this.zoneChange.emit(new_level);
  }
  _handleUserClick(event) {
    log("MapsIndoors", `Click occurred`, event);
    const id = event.properties?.externalId || event.properties?.roomId || event.id;
    const actions = this.metadata()?.actions || [];
    log("MapsIndoors", `Registered Actions`, actions);
    const ignore_actions = ["mousedown", "touchstart", "enter", "leave"];
    for (const action of actions) {
      if ((action.id === id || action.id === "*") && !ignore_actions.includes(action.action)) {
        action.callback(event);
        break;
      }
    }
  }
  async _search(query5) {
    if (!this._services)
      return;
    return mapsindoors?.services.LocationsService.getLocations({
      q: query5
    });
  }
  /**
   * Apply metadata fill colours to MapsIndoors locations. Locations that are
   * not cached are looked up a few at a time, not one after another.
   */
  async _updateMapStyling() {
    if (!this._services)
      return;
    const run = ++this._styling_run;
    const styles = this.metadata()?.styles || {};
    for (const [style_id, resource_id] of this._styled_resources) {
      if (styles[style_id]?.fill)
        continue;
      this._services.mapsindoors.setDisplayRule(resource_id, null);
      this._styled_resources.delete(style_id);
    }
    const ids = Object.keys(styles).filter((id) => styles[id].fill);
    await runBulk(ids.filter((id) => !RESOURCE_MAP[id]), async (id) => {
      const id_simple = id.replace(/#/, "");
      const list = await this._search(id_simple) || [];
      const resource2 = list.find((_) => _.properties?.externalId === id_simple || _.properties?.roomId === id_simple || _.id === id_simple);
      if (resource2)
        this._setResource(id, resource2);
    }, STYLE_SEARCH_CONCURRENCY);
    if (run !== this._styling_run || !this._services)
      return;
    for (const id of ids) {
      const resource2 = RESOURCE_MAP[id];
      if (!resource2)
        continue;
      const value = {
        extrusionHeight: 0,
        extrusionVisible: false,
        polygonVisible: true,
        polygonFillColor: styles[id].fill
      };
      this._services.mapsindoors.setDisplayRule(resource2.id, value);
      this._styled_resources.set(id, resource2.id);
    }
  }
  async _focusOnLocation() {
    const focus = this.focus();
    if (!focus)
      return;
    const items = await this._search(focus);
    this.clearDirections();
    if (!items?.length) {
      notifyError(i18n("EXPLORE.LOCATE_FAILED", { name: focus }));
      return;
    }
    const item = items.find((_) => _.properties?.externalId === this.focus()) || items[0];
    this._services.map.setZoom(DEFAULT_ZOOM2);
    this._services.map.setCenter(this._coordinates(item));
    this._services.mapsindoors.setFloor(item.properties?.floor);
    this._services.mapsindoors.highlight([item.id]);
  }
  _centerOnZone() {
    const zone = this.zone();
    if (!this._services || !zone || zone.parent_id === this._last_building || zone.id === this._last_building)
      return;
    this.timeout("set_center", () => {
      const bld = this._org.buildings.find((bld2) => bld2.id === this.zone().parent_id);
      if (!bld)
        return;
      const [lat, long] = bld?.location.split(",") || ["0", "0"];
      if (!this.focus()) {
        this._services.map.setCenter({
          lat: parseFloat(lat),
          lng: parseFloat(long)
        });
      }
      this._setFloorFromZone();
      this._last_building = this.zone().id;
    });
  }
  _setFloorFromZone() {
    const zone = this.zone();
    if (!zone.map_id || !this._services)
      return false;
    const map_id = zone.map_id;
    const floor = this._floor_list.find((_) => _.index === map_id || _.externalId === map_id || _.id === map_id);
    if (!floor)
      return false;
    this._services.mapsindoors.setFloor(floor.index);
    return true;
  }
  _addFloorSelector() {
    if (!this.options()?.controls || this._added_floor_selector)
      return;
    const element = document.createElement("div");
    new mapsindoors.FloorSelector(element, this._services.mapsindoors);
    if (this._maps_people.map_service === MapService.GoogleMaps) {
      this._services.map.controls[google.maps.ControlPosition.RIGHT_TOP].push(element);
    } else {
      this._services.map.addControl({
        onAdd: () => element,
        onRemove: () => null
      });
    }
    this._added_floor_selector = true;
  }
  static {
    this.\u0275fac = function MapsIndoorsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapsIndoorsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapsIndoorsComponent, selectors: [["maps-indoors"]], viewQuery: function MapsIndoorsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._container, _c04, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { zoneInput: [1, "zone", "zoneInput"], metadata: [1, "metadata"], options: [1, "options"], focus: [1, "focus"], zoomInput: [1, "zoom", "zoomInput"], reset: [1, "reset"] }, outputs: { zoomChange: "zoomChange", zoneChange: "zoneChange" }, features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], decls: 4, vars: 2, consts: [["map_container", ""], [1, "absolute", "inset-0", "z-0"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], ["btn", "", "ripple", "", 1, "border-base-200", "bg-base-100", "text-base-content", "absolute", "bottom-2", "left-2", "z-10", "space-x-2", "shadow-sm"], [1, "opacity-30"], ["btn", "", "ripple", "", 1, "border-base-200", "bg-base-100", "text-base-content", "absolute", "bottom-2", "left-2", "z-10", "space-x-2", "shadow-sm", 3, "click"], [1, "pr-2"], ["diameter", "24"]], template: function MapsIndoorsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, MapsIndoorsComponent_Conditional_2_Template, 4, 3, "div", 2);
        \u0275\u0275conditionalCreate(3, MapsIndoorsComponent_Conditional_3_Template, 6, 2, "button", 3);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.focus() && !ctx.show_directions() && ctx.options()?.controls ? 3 : -1);
      }
    }, dependencies: [SpinnerComponent, IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapsIndoorsComponent, [{
    type: Component,
    args: [{ selector: "maps-indoors", template: `
        <div #map_container class="absolute inset-0 z-0"></div>
        @if (error()) {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                </div>
            </div>
        }
        @if (focus() && !show_directions() && options()?.controls) {
            <button
                btn
                ripple
                class="border-base-200 bg-base-100 text-base-content absolute bottom-2 left-2 z-10 space-x-2 shadow-sm"
                (click)="toggleDirections()"
            >
                <icon>place</icon>
                <div class="pr-2">
                    {{ viewing_directions() ? 'Hide' : 'Show' }} Directions
                </div>
                @if (loading_directions()) {
                    <app-spinner diameter="24"></app-spinner>
                }
            </button>
        }
    `, imports: [SpinnerComponent, IconComponent, TranslatePipe] }]
  }], () => [], { zoneInput: [{ type: Input, args: [{ isSignal: true, alias: "zone", required: false }] }], metadata: [{ type: Input, args: [{ isSignal: true, alias: "metadata", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], zoomInput: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }], zoomChange: [{ type: Output, args: ["zoomChange"] }], zoneChange: [{ type: Output, args: ["zoneChange"] }], _container: [{ type: ViewChild, args: ["map_container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapsIndoorsComponent, { className: "MapsIndoorsComponent", filePath: "libs/components/src/lib/maps-indoors.component.ts", lineNumber: 86 });
})();

// libs/components/src/lib/interactive-map.component.ts
var _c05 = ["*", "*", "*"];
function InteractiveMapComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "maps-indoors", 3);
    \u0275\u0275listener("zoneChange", function InteractiveMapComponent_Conditional_0_Template_maps_indoors_zoneChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLevelChange($event));
    })("zoomChange", function InteractiveMapComponent_Conditional_0_Template_maps_indoors_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoom.set($event));
    });
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("zone", ctx_r1.location())("zoom", ctx_r1.zoom())("options", ctx_r1.options())("reset", ctx_r1.reset())("focus", ctx_r1.focus())("metadata", ctx_r1.metadata());
  }
}
function InteractiveMapComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "cisco-map");
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementEnd();
  }
}
function InteractiveMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dynamic-map", 4);
    \u0275\u0275listener("zoomChange", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoom.set($event));
    })("centerChange", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_centerChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.center.set($event));
    })("mode3dFailed", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_mode3dFailed_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.on3dFailed($event));
    })("loading3d", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_loading3d_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loading_3d.set($event));
    })("mapInfo", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_mapInfo_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.mapInfo.emit($event));
    });
    \u0275\u0275projection(1, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.src())("zoom", ctx_r1.zoom())("center", ctx_r1.center())("reset", ctx_r1.reset())("styles", ctx_r1.styles())("features", ctx_r1.features())("lines", ctx_r1.lines())("actions", ctx_r1.actions())("labels", ctx_r1.labels())("options", ctx_r1.renderer_options())("focus", ctx_r1.focus())("fixedResolution", ctx_r1.fixedResolution())("mode", ctx_r1.mode())("isometric", ctx_r1.isometric());
  }
}
function InteractiveMapComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "map-zoom-controls", 5);
    \u0275\u0275listener("zoomChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoomTo($event));
    });
    \u0275\u0275twoWayListener("resetChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_resetChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.reset, $event) || (ctx_r1.reset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("modeChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_modeChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setMode($event));
    })("isometricChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_isometricChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setIsometric($event));
    })("rotate", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_rotate_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rotate($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("zoom", ctx_r1.zoom());
    \u0275\u0275twoWayProperty("reset", ctx_r1.reset);
    \u0275\u0275property("can3d", ctx_r1.can_3d())("loading3d", ctx_r1.loading_3d())("mode", ctx_r1.mode())("isometric", ctx_r1.isometric());
  }
}
var MODE_KEY = "PLACEOS.map_view_mode";
var ISOMETRIC_KEY = "PLACEOS.map_view_isometric";
function storedMode() {
  try {
    return localStorage.getItem(MODE_KEY) === "3d" ? "3d" : "2d";
  } catch {
    return "2d";
  }
}
function storedIsometric() {
  try {
    return localStorage.getItem(ISOMETRIC_KEY) === "true";
  } catch {
    return false;
  }
}
var InteractiveMapComponent = class _InteractiveMapComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._mapspeople = inject(MapsPeopleService);
    this._org = inject(OrganisationService);
    this._explore = inject(ExploreStateService);
    this.src = input(
      "",
      ...ngDevMode ? [{ debugName: "src" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.center = model(
      { x: 0.5, y: 0.5 },
      ...ngDevMode ? [{ debugName: "center" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = input(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = input(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      [],
      ...ngDevMode ? [{ debugName: "labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.actions = input(
      [],
      ...ngDevMode ? [{ debugName: "actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      "",
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fixedResolution = input(
      0,
      ...ngDevMode ? [{ debugName: "fixedResolution" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rememberView = input(
      true,
      ...ngDevMode ? [{ debugName: "rememberView" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mapInfo = output();
    this.use_mapsindoors = this._mapspeople.available;
    this.has_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unsupported_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "unsupported_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.preferred_mode = linkedSignal(
      () => this.rememberView() ? storedMode() : "2d",
      ...ngDevMode ? [{ debugName: "preferred_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = linkedSignal(
      () => this.rememberView() && storedIsometric(),
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._allows_3d = computed(
      () => !!this.options()?.controls && !this.options()?.disable_zoom && !this.use_mapsindoors() && !this.use_cisco_maps,
      ...ngDevMode ? [{ debugName: "_allows_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_3d = computed(
      () => this._allows_3d() && this.has_3d() && !this.unsupported_3d(),
      ...ngDevMode ? [{ debugName: "can_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = computed(
      () => this.can_3d() && this.preferred_mode() === "3d" ? "3d" : "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._map = viewChild(
      DynamicMapComponent,
      ...ngDevMode ? [{ debugName: "_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = computed(
      () => ({
        actions: this.actions() || [],
        labels: this.labels() || [],
        styles: this.styles() || {},
        features: this.features() || []
      }),
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.location = computed(
      () => this._org.levels.find((_) => _.map_id === this.src()),
      ...ngDevMode ? [{ debugName: "location" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.renderer_options = computed(
      () => __spreadProps(__spreadValues({}, this.options() || {}), {
        controls: false
      }),
      ...ngDevMode ? [{ debugName: "renderer_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._use_cisco_maps = this._settings.signal("explore.cisco_maps.enabled", false);
    effect((onCleanup) => {
      const src = this.src();
      let current = true;
      onCleanup(() => current = false);
      if (!src || !this._allows_3d())
        return this.has_3d.set(false);
      getMapDetails(src).then((details) => hasMap3D(details.raw_data)).catch(() => false).then((has_3d) => {
        if (current)
          this.has_3d.set(has_3d);
      });
    });
  }
  /**
   * The map stays in 2D. A device that cannot draw 3D loses the switch; a
   * download that failed leaves it, so the user can try again.
   */
  on3dFailed(reason) {
    if (reason === "unsupported") {
      this.unsupported_3d.set(true);
      notifyInfo(i18n("EXPLORE.VIEW_3D_UNSUPPORTED"));
      return;
    }
    this.preferred_mode.set("2d");
    notifyError(i18n("EXPLORE.VIEW_3D_LOAD_FAILED"));
  }
  setMode(mode) {
    this.preferred_mode.set(mode);
    if (!this.rememberView())
      return;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
    }
  }
  setIsometric(isometric) {
    this.isometric.set(isometric);
    if (!this.rememberView())
      return;
    try {
      localStorage.setItem(ISOMETRIC_KEY, `${isometric}`);
    } catch {
    }
  }
  /** Back to the 2D view with no isometric lock. Kiosks call this between visitors. */
  resetView() {
    this.setMode("2d");
    this.setIsometric(false);
  }
  rotate(degrees) {
    this._map()?.rotateBy(degrees);
  }
  /** Change the zoom, as a short animation where the map on show can. */
  zoomTo(zoom) {
    const map2 = this._map();
    if (map2)
      map2.zoomTo(zoom);
    else
      this.zoom.set(zoom);
  }
  get use_cisco_maps() {
    return this._use_cisco_maps();
  }
  onLevelChange(zone) {
    log("Map", "Level changed to:", zone?.display_name || zone?.name || zone);
    this._explore.setLevel(zone.id);
  }
  static {
    this.\u0275fac = function InteractiveMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InteractiveMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InteractiveMapComponent, selectors: [["interactive-map"]], viewQuery: function InteractiveMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map, DynamicMapComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { src: [1, "src"], zoom: [1, "zoom"], center: [1, "center"], reset: [1, "reset"], styles: [1, "styles"], features: [1, "features"], labels: [1, "labels"], lines: [1, "lines"], actions: [1, "actions"], options: [1, "options"], focus: [1, "focus"], fixedResolution: [1, "fixedResolution"], rememberView: [1, "rememberView"] }, outputs: { zoom: "zoomChange", center: "centerChange", reset: "resetChange", mapInfo: "mapInfo" }, ngContentSelectors: _c05, decls: 4, vars: 2, consts: [[3, "zone", "zoom", "options", "reset", "focus", "metadata"], [3, "src", "zoom", "center", "reset", "styles", "features", "lines", "actions", "labels", "options", "focus", "fixedResolution", "mode", "isometric"], [3, "zoom", "reset", "can3d", "loading3d", "mode", "isometric"], [3, "zoneChange", "zoomChange", "zone", "zoom", "options", "reset", "focus", "metadata"], [3, "zoomChange", "centerChange", "mode3dFailed", "loading3d", "mapInfo", "src", "zoom", "center", "reset", "styles", "features", "lines", "actions", "labels", "options", "focus", "fixedResolution", "mode", "isometric"], [3, "zoomChange", "resetChange", "modeChange", "isometricChange", "rotate", "zoom", "reset", "can3d", "loading3d", "mode", "isometric"]], template: function InteractiveMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c05);
        \u0275\u0275conditionalCreate(0, InteractiveMapComponent_Conditional_0_Template, 2, 6, "maps-indoors", 0)(1, InteractiveMapComponent_Conditional_1_Template, 2, 0, "cisco-map")(2, InteractiveMapComponent_Conditional_2_Template, 2, 14, "dynamic-map", 1);
        \u0275\u0275conditionalCreate(3, InteractiveMapComponent_Conditional_3_Template, 1, 6, "map-zoom-controls", 2);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.use_mapsindoors() ? 0 : ctx.use_cisco_maps ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.options()?.controls ? 3 : -1);
      }
    }, dependencies: [
      MapsIndoorsComponent,
      DynamicMapComponent,
      CiscoMapComponent,
      MapZoomControlsComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InteractiveMapComponent, [{
    type: Component,
    args: [{ selector: "interactive-map", template: `
        @if (use_mapsindoors()) {
            <maps-indoors
                [zone]="location()"
                (zoneChange)="onLevelChange($event)"
                [zoom]="zoom()"
                (zoomChange)="zoom.set($event)"
                [options]="options()"
                [reset]="reset()"
                [focus]="focus()"
                [metadata]="metadata()"
            >
                <ng-content />
            </maps-indoors>
        } @else if (use_cisco_maps) {
            <cisco-map>
                <ng-content />
            </cisco-map>
        } @else {
            <dynamic-map
                [src]="src()"
                [zoom]="zoom()"
                (zoomChange)="zoom.set($event)"
                [center]="center()"
                (centerChange)="center.set($event)"
                [reset]="reset()"
                [styles]="styles()"
                [features]="features()"
                [lines]="lines()"
                [actions]="actions()"
                [labels]="labels()"
                [options]="renderer_options()"
                [focus]="focus()"
                [fixedResolution]="fixedResolution()"
                [mode]="mode()"
                [isometric]="isometric()"
                (mode3dFailed)="on3dFailed($event)"
                (loading3d)="loading_3d.set($event)"
                (mapInfo)="mapInfo.emit($event)"
            >
                <ng-content />
            </dynamic-map>
        }
        @if (options()?.controls) {
            <map-zoom-controls
                [zoom]="zoom()"
                (zoomChange)="zoomTo($event)"
                [(reset)]="reset"
                [can3d]="can_3d()"
                [loading3d]="loading_3d()"
                [mode]="mode()"
                (modeChange)="setMode($event)"
                [isometric]="isometric()"
                (isometricChange)="setIsometric($event)"
                (rotate)="rotate($event)"
            />
        }
    `, imports: [
      MapsIndoorsComponent,
      DynamicMapComponent,
      CiscoMapComponent,
      MapZoomControlsComponent
    ] }]
  }], () => [], { src: [{ type: Input, args: [{ isSignal: true, alias: "src", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], center: [{ type: Input, args: [{ isSignal: true, alias: "center", required: false }] }, { type: Output, args: ["centerChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], styles: [{ type: Input, args: [{ isSignal: true, alias: "styles", required: false }] }], features: [{ type: Input, args: [{ isSignal: true, alias: "features", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], actions: [{ type: Input, args: [{ isSignal: true, alias: "actions", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], fixedResolution: [{ type: Input, args: [{ isSignal: true, alias: "fixedResolution", required: false }] }], rememberView: [{ type: Input, args: [{ isSignal: true, alias: "rememberView", required: false }] }], mapInfo: [{ type: Output, args: ["mapInfo"] }], _map: [{ type: ViewChild, args: [forwardRef(() => DynamicMapComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InteractiveMapComponent, { className: "InteractiveMapComponent", filePath: "libs/components/src/lib/interactive-map.component.ts", lineNumber: 127 });
})();

// libs/events/src/lib/spaces.service.ts
var SPACE_PIPE;
var SpacesService = class _SpacesService {
  /** List of available spaces */
  get space_list() {
    return this.list();
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._all_spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_all_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._initialised = signal(
      false,
      ...ngDevMode ? [{ debugName: "_initialised" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.initialised = this._initialised.asReadonly();
    this.all_spaces = this._all_spaces.asReadonly();
    this.list = computed(
      () => this._all_spaces().filter((space) => space.map_id),
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_by_id = computed(
      () => new Map(this.list().map((space) => [space.id, space])),
      ...ngDevMode ? [{ debugName: "_spaces_by_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_by_email = computed(
      () => new Map(this.list().filter(({ email: email2 }) => !!email2).map((space) => [space.email, space])),
      ...ngDevMode ? [{ debugName: "_spaces_by_email" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => unique(flatten(this.list().map((i) => i.features.filter((_) => _.trim())))),
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._compare = (space) => space.zones.includes(this._org.building.id);
    this._org_zone = computed(
      () => this._org.initialised() ? this._org.organisation?.id || "" : void 0,
      ...ngDevMode ? [{ debugName: "_org_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    SPACE_PIPE = new SpacePipe();
    if (!SPACE_PIPE.org)
      SPACE_PIPE.org = this._org;
    effect((onCleanup) => {
      const zone_id = this._org_zone();
      if (zone_id === void 0)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => this._init(zone_id, controller.signal));
    });
  }
  _init(zone_id, signal2) {
    if (!this._settings.get("app.prevent_space_init")) {
      this.loadSpaces(zone_id, signal2);
    } else
      this._initialised.set(true);
  }
  /**
   * Get a filtered list of the available spaces
   * @param predicate Predicate for filtering spaces
   */
  filter(predicate = this._compare) {
    return this.space_list.filter((_) => predicate(_));
  }
  async loadSpace(space_id) {
    const system = await systems_exports.show({ sys_id: space_id }).then(orThrow);
    const space = new Space(__spreadProps(__spreadValues({}, system), {
      level: this._org.levelWithID([...system.zones])
    }));
    SPACE_PIPE.updateSpaceList([space]);
  }
  /**
   * Find space with given id/email
   * @param space_id ID/Email address associated with the space
   */
  find(space_id) {
    return this._spaces_by_id().get(space_id) || this._spaces_by_email().get(space_id);
  }
  /**
   * Load all spaces in the organisation zone `zone_id`. Runs from an
   * effect, so a failed request is logged here. The previous space list
   * stays in use. An aborted load changes nothing.
   */
  async loadSpaces(zone_id, signal2) {
    const response = await systems_exports.query({ zone_id: zone_id ? [zone_id] : void 0, limit: 5e3 }, { signal: signal2 }).then(orThrowPage).catch((error) => {
      if (!signal2.aborted) {
        console.warn("Failed to load spaces.", loggableError(error));
      }
      return null;
    });
    if (!response || signal2.aborted)
      return;
    const systems = response.data;
    const space_list = systems.map((sys) => new Space(__spreadProps(__spreadValues({}, sys), {
      level: this._org.levelWithID([...sys.zones])
    })));
    this._all_spaces.set(space_list);
    SPACE_PIPE.updateSpaceList(this.space_list);
    this._initialised.set(true);
  }
  static {
    this.\u0275fac = function SpacesService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpacesService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SpacesService, factory: _SpacesService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacesService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// node_modules/@placeos/ts-client/dist/generated/staff/schemas.js
var ControlSystemSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  features: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  bookable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  public: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  display_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  code: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  capacity: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  map_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  approval: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  images: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  security_groups: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  support_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  timetable_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  camera_snapshot_urls: /* @__PURE__ */ nullable(
    /* @__PURE__ */ array(/* @__PURE__ */ string())
  ),
  camera_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  room_booking_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  version: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  installed_ui_devices: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  modules: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  orientation: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["unspecified", "landscape", "portrait", "square"])
  ),
  sign_height: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  sign_width: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  playlists: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  signage: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  /** Unix time in seconds. */
  signage_last_seen: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  playlist_item_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  space_config: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json())),
  remove_zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  add_zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  update_triggers: /* @__PURE__ */ boolean()
}, ["update_triggers"]);
var ControlSystem = ControlSystemSchema;
var EventMetadataPermissionSchema = /* @__PURE__ */ literal(["private", "open", "public"]);
var EventMetadataPermission = EventMetadataPermissionSchema;
var PlaceCalendarAttachmentSchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ string(),
  content_type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  content_bytes: /* @__PURE__ */ string(),
  size: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32"))
}, ["name", "content_bytes"]);
var PlaceCalendarAttachment = PlaceCalendarAttachmentSchema;
var PlaceCalendarEventAttendeeSchema = /* @__PURE__ */ object({
  name: /* @__PURE__ */ string(),
  email: /* @__PURE__ */ string(),
  response_status: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  resource: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  organizer: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  checked_in: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  visit_expected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  extension_data: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  preferred_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  organisation: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  notes: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  banned: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  dangerous: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean())
}, ["name", "email"]);
var PlaceCalendarEventAttendee = PlaceCalendarEventAttendeeSchema;
var PlaceCalendarEventSystemSchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ string()
}, ["id"]);
var PlaceCalendarEventSystem = PlaceCalendarEventSystemSchema;
var PlaceCalendarEventVisibilitySchema = /* @__PURE__ */ literal([
  "normal",
  "personal",
  "public",
  "private",
  "confidential"
]);
var PlaceCalendarEventVisibility = PlaceCalendarEventVisibilitySchema;
var PlaceCalendarRecurrenceSchema = /* @__PURE__ */ object({
  range_start: /* @__PURE__ */ integer(),
  range_end: /* @__PURE__ */ integer(),
  interval: /* @__PURE__ */ integer("Int32"),
  pattern: /* @__PURE__ */ string(),
  days_of_week: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string()))
}, ["range_start", "range_end", "interval", "pattern"]);
var PlaceCalendarRecurrence = PlaceCalendarRecurrenceSchema;
var PlaceCalendarEventSchema = /* @__PURE__ */ object({
  event_start: /* @__PURE__ */ integer(),
  /** Unix time in seconds. */
  event_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  recurring_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  host: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  title: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  body: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  attendees: /* @__PURE__ */ array(PlaceCalendarEventAttendee),
  hide_attendees: /* @__PURE__ */ boolean(),
  location: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  private: /* @__PURE__ */ boolean(),
  all_day: /* @__PURE__ */ boolean(),
  timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  recurring: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  created: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  updated: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  attachments: /* @__PURE__ */ array(PlaceCalendarAttachment),
  recurrence: /* @__PURE__ */ nullable(PlaceCalendarRecurrence),
  status: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  creator: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  online_meeting_provider: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  online_meeting_phones: /* @__PURE__ */ nullable(
    /* @__PURE__ */ array(/* @__PURE__ */ string())
  ),
  online_meeting_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  online_meeting_sip: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  online_meeting_pin: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  online_meeting_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  extended_properties: /* @__PURE__ */ nullable(
    /* @__PURE__ */ record(/* @__PURE__ */ nullable(/* @__PURE__ */ string()))
  ),
  visibility: /* @__PURE__ */ nullable(PlaceCalendarEventVisibility),
  mailbox: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  system: /* @__PURE__ */ nullable(
    /* @__PURE__ */ union([PlaceCalendarEventSystem, ControlSystem])
  ),
  extension_data: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  recurring_master_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  /** A list of `Booking`, as JSON, because the client schemas cannot refer to themselves. */
  linked_bookings: /* @__PURE__ */ json(),
  setup_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  breakdown_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  setup_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  breakdown_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  permission: /* @__PURE__ */ nullable(EventMetadataPermission)
}, ["event_start", "attendees", "hide_attendees", "private", "all_day", "attachments"]);
var PlaceCalendarEvent = PlaceCalendarEventSchema;
var AttendeeSchema = /* @__PURE__ */ object({
  checked_in: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  visit_expected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  guest_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  tenant_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  booking_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  preferred_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  organisation: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  notes: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  event: /* @__PURE__ */ nullable(PlaceCalendarEvent),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
});
var Attendee = AttendeeSchema;
var BookingStateSchema = /* @__PURE__ */ literal([
  "reserved",
  "checked_in",
  "checked_out",
  "no_show",
  "rejected",
  "cancelled",
  "ended",
  "unknown"
]);
var BookingState = BookingStateSchema;
var BookingHistorySchema = /* @__PURE__ */ object({
  state: BookingState,
  time: /* @__PURE__ */ integer(),
  source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, ["state", "time"]);
var BookingHistory = BookingHistorySchema;
var EventMetadataSchema = /* @__PURE__ */ object({
  system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  recurring_master_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  resource_master_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  host_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  resource_calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  event_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  event_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  cancelled: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  ext_data: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  setup_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  breakdown_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  setup_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  breakdown_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  /**
   * The permission level for the event. Defaults to private. If set to private, attendees must be
   * invited.If set to open, users in the same tenant can join. If set to public, the event is
   * open for everyone to join.
   */
  permission: /* @__PURE__ */ nullable(/* @__PURE__ */ literal(["private", "open", "public"])),
  tenant_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** A list of `Booking`, as JSON, because the client schemas cannot refer to themselves. */
  linked_bookings: /* @__PURE__ */ json(),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
});
var EventMetadata = EventMetadataSchema;
var GuestSchema = /* @__PURE__ */ object({
  email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  preferred_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  organisation: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  notes: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  banned: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  dangerous: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  searchable: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  extension_data: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  checked_in: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  visit_expected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  /** A `Booking`, as JSON, because the client schemas cannot refer to themselves. */
  booking: /* @__PURE__ */ json(),
  event: /* @__PURE__ */ nullable(PlaceCalendarEvent),
  event_metadata: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  tenant_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
});
var Guest = GuestSchema;
var BookingSchema = /* @__PURE__ */ object({
  booking_type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  booking_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  booking_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  asset_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  process_state: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  last_changed: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  approved: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  approved_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  rejected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  rejected_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  approver_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  approver_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  approver_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  title: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  checked_in: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  checked_in_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  checked_out_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  deleted: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  deleted_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  booked_by_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  booked_by_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  booked_from: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  extension_data: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  history: /* @__PURE__ */ nullable(/* @__PURE__ */ array(BookingHistory)),
  email_digest: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  booked_by_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  booked_by_email_digest: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  created: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** provided if this booking is associated with a calendar event */
  event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** provided when this booking is an instance of recurring booking */
  instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  linked_event: /* @__PURE__ */ nullable(EventMetadata),
  /** A list of `Booking`, as JSON, because the client schemas cannot refer to themselves. */
  linked_bookings: /* @__PURE__ */ json(),
  /** A `Booking`, as JSON, because the client schemas cannot refer to themselves. */
  linked_parent_booking: /* @__PURE__ */ json(),
  attendees: /* @__PURE__ */ union([
    /* @__PURE__ */ nullable(/* @__PURE__ */ array(PlaceCalendarEventAttendee)),
    /* @__PURE__ */ nullable(/* @__PURE__ */ array(Attendee))
  ]),
  current_state: /* @__PURE__ */ nullable(BookingState),
  asset_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  images: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  /** The induction status of the booking. Defaults to TENTATIVE. */
  induction: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["tentative", "accepted", "declined"])
  ),
  /**
   * The permission level for the booking. Defaults to private. If set to private, attendees must
   * be invited.If set to open, users in the same tenant can join. If set to public, the booking
   * is open for everyone to join.
   */
  permission: /* @__PURE__ */ nullable(/* @__PURE__ */ literal(["private", "open", "public"])),
  /** Is this a recurring booking. This field defines the type of recurrence */
  recurrence_type: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["none", "daily", "weekly", "monthly"])
  ),
  /**
   * a bitmap of valid days of the week for booking recurrences to land on, defaults to all days
   * of the week
   */
  recurrence_days: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  /**
   * which day index should a monthly recurrence land on. 1st Monday, 2nd Monday (used in
   * conjunction with the days bitmap). -1 == last Monday, -2 Second last Monday etc
   */
  recurrence_nth_of_month: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  /** 1 == every occurrence, 2 == every second occurrence, etc */
  recurrence_interval: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  /** an optional end date for booking recurrences */
  recurrence_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  all_day: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  tenant_id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  guests: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Guest)),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
});
var Booking2 = BookingSchema;
var BookingInductionSchema = /* @__PURE__ */ literal(["tentative", "accepted", "declined"]);
var BookingInduction = BookingInductionSchema;
var PlaceCalendarAvailabilityStatusSchema = /* @__PURE__ */ literal(["busy", "free"]);
var PlaceCalendarAvailabilityStatus = PlaceCalendarAvailabilityStatusSchema;
var PlaceCalendarAvailabilitySchema = /* @__PURE__ */ object({
  status: PlaceCalendarAvailabilityStatus,
  starts_at: /* @__PURE__ */ integer(),
  ends_at: /* @__PURE__ */ integer(),
  timezone: /* @__PURE__ */ string()
}, ["status", "starts_at", "ends_at", "timezone"]);
var PlaceCalendarAvailability = PlaceCalendarAvailabilitySchema;
var CalendarsAvailabilitySchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ string(),
  system: /* @__PURE__ */ nullable(ControlSystem),
  availability: /* @__PURE__ */ nullable(/* @__PURE__ */ array(PlaceCalendarAvailability))
}, ["id"]);
var CalendarsAvailability = CalendarsAvailabilitySchema;
var EventsChangeTypeSchema = /* @__PURE__ */ literal(["created", "updated", "deleted"]);
var EventsChangeType = EventsChangeTypeSchema;
var EventsStrictSchema = /* @__PURE__ */ literal(["notify", "limit", "all"]);
var EventsStrict = EventsStrictSchema;
var HistorySchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  resource_type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  resource_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  correlation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  action: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  changed_fields: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  diff: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  snapshot: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  user_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  context: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
});
var History = HistorySchema;
var PlaceCalendarCalendarSchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  summary: /* @__PURE__ */ string(),
  primary: /* @__PURE__ */ boolean(),
  can_edit: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean())
}, ["summary", "primary"]);
var PlaceCalendarCalendar = PlaceCalendarCalendarSchema;
var PlaceCalendarGroupSchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ string(),
  name: /* @__PURE__ */ string(),
  email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, ["id", "name"]);
var PlaceCalendarGroup = PlaceCalendarGroupSchema;
var PlaceCalendarUserSchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  title: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  username: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  office_location: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  suspended: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  unmapped: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json()))
});
var PlaceCalendarUser = PlaceCalendarUserSchema;
var StaffBusySchema = /* @__PURE__ */ object({
  email: /* @__PURE__ */ string(),
  busy: /* @__PURE__ */ array(
    /* @__PURE__ */ object({
      start: /* @__PURE__ */ integer(),
      end: /* @__PURE__ */ integer()
    }, ["start", "end"])
  )
}, ["email", "busy"]);
var StaffBusy = StaffBusySchema;

// node_modules/@placeos/ts-client/dist/generated/staff/operations/bookings.js
var bookings_exports = {};
__export(bookings_exports, {
  addAttendee: () => addAttendee,
  approve: () => approve,
  approveInstance: () => approveInstance,
  book: () => book,
  booked: () => booked,
  checkIn: () => checkIn,
  checkInInstance: () => checkInInstance,
  clashingAssets: () => clashingAssets,
  create: () => create,
  destroy: () => destroy,
  destroyAttendee: () => destroyAttendee,
  destroyInstance: () => destroyInstance,
  edit: () => edit,
  guestCheckin: () => guestCheckin,
  guestList: () => guestList,
  patchExtdata: () => patchExtdata,
  patchExtdataInstance: () => patchExtdataInstance,
  query: () => query,
  reject: () => reject,
  rejectInstance: () => rejectInstance,
  show: () => show,
  showInstance: () => showInstance,
  update: () => update,
  updateInduction: () => updateInduction,
  updateInductionInstance: () => updateInductionInstance,
  updateInstance: () => updateInstance,
  updateState: () => updateState,
  updateStateInstance: () => updateStateInstance
});
function addAttendee(input2, options) {
  return call(ADD_ATTENDEE, input2, options);
}
var ADD_ATTENDEE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/attendee",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: PlaceCalendarEventAttendee,
  response: Attendee,
  name: "staff.bookings.addAttendee"
});
function approve(input2, options) {
  return call(APPROVE, input2, options);
}
var APPROVE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/approve",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.approve"
});
function approveInstance(input2, options) {
  return call(APPROVE_INSTANCE, input2, options);
}
var APPROVE_INSTANCE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/approve/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "instance"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.approveInstance"
});
function book(input2, options) {
  return call(BOOK, input2, options);
}
var BOOK = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/book",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** the asset id to book, i.e. a desk id from desks_index */
    asset_id: /* @__PURE__ */ string(),
    /**
     * start as a unix epoch in seconds, defaults to now; a start earlier today moves to now
     */
    booking_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** end as a unix epoch in seconds, defaults to the end of the start's day */
    booking_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the kind of asset, such as desk, parking or locker */
    booking_type: /* @__PURE__ */ string(),
    /** a title for the booking, defaults to the asset's name */
    title: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** comma separated zone ids to file the booking under, added to the asset's zones */
    zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /** IANA timezone of the booking, defaults to the asset's level or building timezone */
    timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["asset_id"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.book"
});
function booked(input2 = {}, options) {
  return call(BOOKED, input2, options);
}
var BOOKED = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/bookings/booked",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** start of the period to search, unix epoch in seconds. Defaults to now */
    period_start: /* @__PURE__ */ integer(),
    /** end of the period to search, unix epoch in seconds. Defaults to one hour from now */
    period_end: /* @__PURE__ */ integer(),
    /**
     * the booking type to search, such as desk, parking, locker, visitor or group-event.
     * Required
     * unless event_id or ical_uid is provided
     */
    type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * only include bookings in any of these zones (e.g. a building or level), comma separated
     * zone
     * ids. When provided, bookings of all users in the zones are returned unless `user` or
     * `email`
     * is also set
     */
    zones: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * only include bookings owned by the user with this email. If none of `user`, `email` or
     * `zones` is set the signed in user's bookings are returned
     */
    email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only include bookings owned by this user id, use `current` for the signed in user */
    user: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * when `email` or `user` is set (or defaulted to the signed in user), also include bookings
     * that user made on behalf of others
     */
    include_booked_by: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /**
     * true only includes checked in bookings, false only includes bookings that have been
     * checked
     * out
     */
    checked_in: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** only include bookings last changed before this time, unix epoch in seconds */
    created_before: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** only include bookings last changed after this time, unix epoch in seconds */
    created_after: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /**
     * true only includes approved bookings, false only includes bookings that are not approved
     */
    approved: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /**
     * only include bookings whose extension data contains all of these key/value pairs, as a
     * JSON
     * object
     */
    extension_data: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only include bookings in this process state, a user defined value (see update_state) */
    state: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only include bookings belonging to this department, a user defined value */
    department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * return the bookings linked to this calendar event id (e.g. an Office365 or Google event
     * id).
     * When set, `type` is optional and the period, zone and user filters are ignored
     */
    event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * return the bookings linked to the calendar event with this iCal UID. When set, `type` is
     * optional and the period, zone and user filters are ignored
     */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the maximum number of bookings to inspect, defaults to 100000 */
    limit: /* @__PURE__ */ integer("Int32"),
    /**
     * the number of bookings to skip, prefer following the `Link` header which pages with
     * `cursor`.
     * Ignored when `cursor` is set
     */
    offset: /* @__PURE__ */ integer("Int32"),
    /**
     * opaque position to continue listing from, used for pagination (take the next value from
     * the
     * `Link` header)
     */
    cursor: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * position within the expanded recurring bookings, used for pagination (take the next value
     * from the `Link` header)
     */
    recurrence: /* @__PURE__ */ integer("Int32"),
    /**
     * only include bookings with this permission level: PRIVATE, OPEN or PUBLIC. Ignored for
     * unauthenticated requests, which only see PUBLIC bookings
     */
    permission: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  name: "staff.bookings.booked"
});
function checkIn(input2, options) {
  return call(CHECK_IN, input2, options);
}
var CHECK_IN = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/check_in",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** true to check in, false to check out. Defaults to true */
    state: /* @__PURE__ */ boolean(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.checkIn"
});
function checkInInstance(input2, options) {
  return call(CHECK_IN_INSTANCE, input2, options);
}
var CHECK_IN_INSTANCE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/check_in/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** true to check in, false to check out. Defaults to true */
    state: /* @__PURE__ */ boolean(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "instance"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.checkInInstance"
});
function clashingAssets(input2, options) {
  return call(CLASHING_ASSETS, input2, options);
}
var CLASHING_ASSETS = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/clashing-assets",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * when true, return the assets from the booking's asset_ids that are NOT booked, so
     * asset_ids
     * must contain every candidate asset
     */
    return_available: /* @__PURE__ */ boolean(),
    /**
     * when true, return objects with asset_id, booking_start and booking_end for each clash
     * rather
     * than plain asset ids. Cannot be combined with return_available
     */
    include_clash_time: /* @__PURE__ */ boolean()
  }),
  body: Booking2,
  response: /* @__PURE__ */ array(/* @__PURE__ */ json()),
  name: "staff.bookings.clashingAssets"
});
function create(input2, options) {
  return call(CREATE, input2, options);
}
var CREATE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the maximum number of concurrent bookings of this type the user may hold in the booking's
     * zones, used instead of the tenant's configured booking limit
     */
    limit_override: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
    /**
     * link the booking to this calendar event id (e.g. an Office365 or Google event id). The
     * event
     * must already have staff-api metadata, otherwise 422 is returned
     */
    event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * link the booking to the calendar event with this iCal UID. The event must already have
     * staff-api metadata, otherwise 422 is returned
     */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Booking2,
  response: Booking2,
  name: "staff.bookings.create"
});
function destroy(input2, options) {
  return call(DESTROY, input2, options);
}
var DESTROY = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/staff/v1/bookings/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: "text",
  name: "staff.bookings.destroy"
});
function destroyAttendee(input2, options) {
  return call(DESTROY_ATTENDEE, input2, options);
}
var DESTROY_ATTENDEE = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/staff/v1/bookings/{id}/attendee/{attendee_id}",
  path_keys: ["id", "attendee_id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the email address of the attendee to remove */
    attendee_id: /* @__PURE__ */ string(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id", "attendee_id"]),
  body: null,
  response: "text",
  name: "staff.bookings.destroyAttendee"
});
function destroyInstance(input2, options) {
  return call(DESTROY_INSTANCE, input2, options);
}
var DESTROY_INSTANCE = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/staff/v1/bookings/{id}/instance/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "instance"]),
  body: null,
  response: "text",
  name: "staff.bookings.destroyInstance"
});
function edit(input2, options) {
  return call(EDIT, input2, options);
}
var EDIT = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/bookings/{id}/edit",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the new title */
    title: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the new description */
    description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the new start as a unix epoch in seconds */
    booking_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the new end as a unix epoch in seconds */
    booking_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.edit"
});
function guestCheckin(input2, options) {
  return call(GUEST_CHECKIN, input2, options);
}
var GUEST_CHECKIN = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/guests/{guest_id}/check_in",
  path_keys: ["id", "guest_id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the email address of the guest to check in or out */
    guest_id: /* @__PURE__ */ string(),
    /** true to check the guest in, false to check them out. Defaults to true */
    state: /* @__PURE__ */ boolean(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id", "guest_id"]),
  body: null,
  response: Guest,
  name: "staff.bookings.guestCheckin"
});
function guestList(input2, options) {
  return call(GUEST_LIST, input2, options);
}
var GUEST_LIST = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/bookings/{id}/guests",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * when true and this is a parent booking, also include guests from its linked (child)
     * bookings.
     * Defaults to false
     */
    include_linked: /* @__PURE__ */ boolean(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(Guest),
  name: "staff.bookings.guestList"
});
function patchExtdata(input2, options) {
  return call(PATCH_EXTDATA, input2, options);
}
var PATCH_EXTDATA = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/bookings/{id}/ext_data",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * when true, publish a `staff/booking/changed` signal (action extdata_changed) so other
     * services are notified, defaults to false
     */
    signal_changes: /* @__PURE__ */ boolean(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: /* @__PURE__ */ record(/* @__PURE__ */ json()),
  response: Booking2,
  name: "staff.bookings.patchExtdata"
});
function patchExtdataInstance(input2, options) {
  return call(PATCH_EXTDATA_INSTANCE, input2, options);
}
var PATCH_EXTDATA_INSTANCE = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/bookings/{id}/ext_data/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /**
     * when true, publish a `staff/booking/changed` signal (action extdata_changed) so other
     * services are notified, defaults to false
     */
    signal_changes: /* @__PURE__ */ boolean()
  }, ["id", "instance"]),
  body: /* @__PURE__ */ record(/* @__PURE__ */ json()),
  response: Booking2,
  name: "staff.bookings.patchExtdataInstance"
});
function query(input2 = {}, options) {
  return call(QUERY, input2, options);
}
var QUERY = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/bookings",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** start of the period to search, unix epoch in seconds. Defaults to now */
    period_start: /* @__PURE__ */ integer(),
    /** end of the period to search, unix epoch in seconds. Defaults to one hour from now */
    period_end: /* @__PURE__ */ integer(),
    /**
     * the booking type to search, such as desk, parking, locker, visitor or group-event.
     * Required
     * unless event_id or ical_uid is provided
     */
    type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** when true, deleted and non-deleted bookings are returned (overrides `deleted`) */
    include_deleted: /* @__PURE__ */ boolean(),
    /** when true, only deleted bookings are returned. Ignored if `include_deleted=true` */
    deleted: /* @__PURE__ */ boolean(),
    /**
     * when true, checked out and not checked out bookings are returned (overrides
     * `checked_out`)
     */
    include_checked_out: /* @__PURE__ */ boolean(),
    /**
     * when true, only checked out bookings are returned. Ignored if `include_checked_out=true`
     */
    checked_out: /* @__PURE__ */ boolean(),
    /**
     * only include bookings in any of these zones (e.g. a building or level), comma separated
     * zone
     * ids. When provided, bookings of all users in the zones are returned unless `user` or
     * `email`
     * is also set
     */
    zones: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * only include bookings owned by the user with this email. If none of `user`, `email` or
     * `zones` is set the signed in user's bookings are returned
     */
    email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only include bookings owned by this user id, use `current` for the signed in user */
    user: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * when `email` or `user` is set (or defaulted to the signed in user), also include bookings
     * that user made on behalf of others
     */
    include_booked_by: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /**
     * true only includes checked in bookings, false only includes bookings that have been
     * checked
     * out
     */
    checked_in: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** only include bookings last changed before this time, unix epoch in seconds */
    created_before: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** only include bookings last changed after this time, unix epoch in seconds */
    created_after: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /**
     * true only includes approved bookings, false only includes bookings that are not approved
     */
    approved: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** true only includes rejected bookings, false excludes them. Defaults to including both */
    rejected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /**
     * only include bookings whose extension data contains all of these key/value pairs, as a
     * JSON
     * object
     */
    extension_data: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only include bookings in this process state, a user defined value (see update_state) */
    state: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only include bookings belonging to this department, a user defined value */
    department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * return the bookings linked to this calendar event id (e.g. an Office365 or Google event
     * id).
     * When set, `type` is optional and the period, zone and user filters are ignored
     */
    event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * return the bookings linked to the calendar event with this iCal UID. When set, `type` is
     * optional and the period, zone and user filters are ignored
     */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the maximum number of bookings to return, defaults to 100 */
    limit: /* @__PURE__ */ integer("Int32"),
    /**
     * the number of bookings to skip, prefer following the `Link` header which pages with
     * `cursor`.
     * Ignored when `cursor` is set
     */
    offset: /* @__PURE__ */ integer("Int32"),
    /**
     * opaque position to continue listing from, used for pagination (take the next value from
     * the
     * `Link` header)
     */
    cursor: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * position within the expanded recurring bookings, used for pagination (take the next value
     * from the `Link` header)
     */
    recurrence: /* @__PURE__ */ integer("Int32"),
    /**
     * only include bookings with this permission level: PRIVATE, OPEN or PUBLIC. Ignored for
     * unauthenticated requests, which only see PUBLIC bookings
     */
    permission: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** internal use, a path suffix appended to the pagination `Link` header URL */
    link_ext: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** when true, linked (child) bookings in the results include their parent booking */
    include_parent_bookings: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean())
  }),
  body: null,
  response: /* @__PURE__ */ array(Booking2),
  name: "staff.bookings.query"
});
function reject(input2, options) {
  return call(REJECT, input2, options);
}
var REJECT = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/reject",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.reject"
});
function rejectInstance(input2, options) {
  return call(REJECT_INSTANCE, input2, options);
}
var REJECT_INSTANCE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/reject/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "instance"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.rejectInstance"
});
function show(input2, options) {
  return call(SHOW, input2, options);
}
var SHOW = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/bookings/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.show"
});
function showInstance(input2, options) {
  return call(SHOW_INSTANCE, input2, options);
}
var SHOW_INSTANCE = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/bookings/{id}/instance/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id", "instance"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.showInstance"
});
function update(input2, options) {
  return call(UPDATE, input2, options);
}
var UPDATE = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/bookings/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the maximum number of concurrent bookings of this type the user may hold in the
     * booking's
     * zones, used instead of the tenant's configured booking limit
     */
    limit_override: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id"]),
  body: Booking2,
  response: Booking2,
  name: "staff.bookings.update"
});
function updateInduction(input2, options) {
  return call(UPDATE_INDUCTION, input2, options);
}
var UPDATE_INDUCTION = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/update_induction",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the induction status: tentative, accepted or declined */
    induction: BookingInduction,
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id", "induction"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.updateInduction"
});
function updateInductionInstance(input2, options) {
  return call(UPDATE_INDUCTION_INSTANCE, input2, options);
}
var UPDATE_INDUCTION_INSTANCE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/update_induction/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the induction status: tentative, accepted or declined */
    induction: BookingInduction,
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "instance", "induction"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.updateInductionInstance"
});
function updateInstance(input2, options) {
  return call(UPDATE_INSTANCE, input2, options);
}
var UPDATE_INSTANCE = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/bookings/{id}/instance/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /**
     * the maximum number of concurrent bookings of this type the user may hold in the
     * booking's
     * zones, used instead of the tenant's configured booking limit
     */
    limit_override: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32"))
  }, ["id", "instance"]),
  body: Booking2,
  response: Booking2,
  name: "staff.bookings.updateInstance"
});
function updateState(input2, options) {
  return call(UPDATE_STATE, input2, options);
}
var UPDATE_STATE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/update_state",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /** the new user defined process state of the booking */
    state: /* @__PURE__ */ string(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
  }, ["id", "state"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.updateState"
});
function updateStateInstance(input2, options) {
  return call(UPDATE_STATE_INSTANCE, input2, options);
}
var UPDATE_STATE_INSTANCE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/bookings/{id}/update_state/{instance}",
  path_keys: ["id", "instance"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ integer(),
    /**
     * the occurrence of a recurring booking to act on, the instance id (the occurrence
     * start time
     * as a unix epoch in seconds) as returned in the booking `instance` field. Omit to act
     * on the
     * booking or whole series
     */
    instance: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the new user defined process state of the booking */
    state: /* @__PURE__ */ string(),
    /** the client or channel making the change, recorded for analytics */
    utm_source: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "instance", "state"]),
  body: null,
  response: Booking2,
  name: "staff.bookings.updateStateInstance"
});

// node_modules/@placeos/ts-client/dist/generated/staff/operations/calendars.js
var calendars_exports = {};
__export(calendars_exports, {
  availability: () => availability,
  checkPermission: () => checkPermission,
  freeBusy: () => freeBusy,
  query: () => query2
});
function availability(input2, options) {
  return call(AVAILABILITY, input2, options);
}
var AVAILABILITY = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/calendars/availability",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** search period start as a unix epoch in seconds */
    period_start: /* @__PURE__ */ integer(),
    /** search period end as a unix epoch in seconds */
    period_end: /* @__PURE__ */ integer(),
    /**
     * a comma separated list of calendar ids (email addresses) to include; for room
     * resource
     * calendars prefer `system_ids`
     */
    calendars: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * a comma separated list of zone ids (buildings or levels); all rooms (systems with a
     * calendar
     * email) in any of these zones are checked
     */
    zone_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** a comma separated list of room system ids to check */
    system_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * a comma separated list of room features, rooms found via `zone_ids` must have all of
     * them
     */
    features: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    capacity: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
    /** only return bookable (true) or non-bookable (false) rooms found via `zone_ids` */
    bookable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean())
  }, ["period_start", "period_end"]),
  body: null,
  response: /* @__PURE__ */ nullable(/* @__PURE__ */ array(CalendarsAvailability)),
  name: "staff.calendars.availability"
});
function checkPermission(input2, options) {
  return call(CHECK_PERMISSION, input2, options);
}
var CHECK_PERMISSION = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/calendars/{user_email}/permission",
  path_keys: ["user_email"],
  params: /* @__PURE__ */ parameters({
    /** email or UPN of the calendar owner */
    user_email: /* @__PURE__ */ string()
  }, ["user_email"]),
  body: null,
  response: /* @__PURE__ */ object({
    can_edit: /* @__PURE__ */ boolean()
  }, ["can_edit"]),
  name: "staff.calendars.checkPermission"
});
function freeBusy(input2, options) {
  return call(FREE_BUSY, input2, options);
}
var FREE_BUSY = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/calendars/free_busy",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** search period start as a unix epoch in seconds */
    period_start: /* @__PURE__ */ integer(),
    /**
     * search period end as a unix epoch in seconds, must be at least 5 minutes after
     * period_start
     */
    period_end: /* @__PURE__ */ integer(),
    /**
     * a comma separated list of calendar ids (email addresses) to include; for room
     * resource
     * calendars prefer `system_ids`
     */
    calendars: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * a comma separated list of zone ids (buildings or levels); all rooms (systems with a
     * calendar
     * email) in any of these zones are checked
     */
    zone_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** a comma separated list of room system ids to check */
    system_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * a comma separated list of room features, rooms found via `zone_ids` must have all of
     * them
     */
    features: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    capacity: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
    /** only return bookable (true) or non-bookable (false) rooms found via `zone_ids` */
    bookable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean())
  }, ["period_start", "period_end"]),
  body: null,
  response: /* @__PURE__ */ array(CalendarsAvailability),
  name: "staff.calendars.freeBusy"
});
function query2(input2 = {}, options) {
  return call(QUERY2, input2, options);
}
var QUERY2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/calendars",
  path_keys: [],
  params: /* @__PURE__ */ parameters({}),
  body: null,
  response: /* @__PURE__ */ array(PlaceCalendarCalendar),
  name: "staff.calendars.query"
});

// node_modules/@placeos/ts-client/dist/generated/staff/operations/events.js
var events_exports = {};
__export(events_exports, {
  addAttendee: () => addAttendee2,
  approve: () => approve2,
  approveAll: () => approveAll,
  book: () => book2,
  clashingAssets: () => clashingAssets2,
  create: () => create2,
  decline: () => decline,
  deleteAttendee: () => deleteAttendee,
  destroy: () => destroy2,
  edit: () => edit2,
  extensionMetadata: () => extensionMetadata,
  extensionMetadataWithoutSystemId: () => extensionMetadataWithoutSystemId,
  getMetadata: () => getMetadata,
  guestCheckin: () => guestCheckin2,
  guestList: () => guestList2,
  history: () => history,
  linkMasterMetadata: () => linkMasterMetadata,
  notifyChange: () => notifyChange,
  patchMetadata: () => patchMetadata,
  query: () => query3,
  reject: () => reject2,
  replaceMetadata: () => replaceMetadata,
  show: () => show2,
  update: () => update2
});
function addAttendee2(input2, options) {
  return call(ADD_ATTENDEE2, input2, options);
}
var ADD_ATTENDEE2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/{id}/attendee",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /**
     * the room (system) id the event is booked in, its resource calendar is searched when
     * `calendar` isn't provided
     */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the calendar the event id belongs to */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * (office365 only) when true, existing attendees are also emailed about the change,
     * otherwise
     * only the new attendee is notified
     */
    notify_existing_attendees: /* @__PURE__ */ boolean()
  }, ["id"]),
  body: PlaceCalendarEventAttendee,
  response: /* @__PURE__ */ union([PlaceCalendarEventAttendee, Attendee]),
  name: "staff.events.addAttendee"
});
function approve2(input2, options) {
  return call(APPROVE2, input2, options);
}
var APPROVE2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/{id}/approve",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id on the room's resource calendar */
    id: /* @__PURE__ */ string(),
    /** the room (system) accepting the meeting */
    system_id: /* @__PURE__ */ string()
  }, ["id", "system_id"]),
  body: null,
  response: /* @__PURE__ */ boolean(),
  name: "staff.events.approve"
});
function approveAll(input2, options) {
  return call(APPROVE_ALL, input2, options);
}
var APPROVE_ALL = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/approve_all",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** period start as a unix epoch in seconds */
    period_start: /* @__PURE__ */ integer(),
    /** period end as a unix epoch in seconds */
    period_end: /* @__PURE__ */ integer(),
    /**
     * comma separated resource calendar emails; only those resolving to a room (system) are
     * approved
     */
    calendars: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * comma separated list of zone ids, approves events for every room (system) in these
     * zones
     */
    zone_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** comma separated list of room (system) ids to approve events for */
    system_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only approve the event with this ical uid */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["period_start", "period_end"]),
  body: null,
  response: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  name: "staff.events.approveAll"
});
function book2(input2, options) {
  return call(BOOK2, input2, options);
}
var BOOK2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/book",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** the meeting title */
    title: /* @__PURE__ */ string(),
    /** start as a unix epoch in seconds */
    event_start: /* @__PURE__ */ integer(),
    /** end as a unix epoch in seconds */
    event_end: /* @__PURE__ */ integer(),
    /** comma separated attendee emails, the user is added as the host */
    attendees: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /** the room (system) id to book */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the meeting's IANA timezone, defaults to the room's */
    timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the meeting description */
    body_text: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["title", "event_start", "event_end"]),
  body: null,
  response: PlaceCalendarEvent,
  name: "staff.events.book",
  wire_names: { body_text: "body" }
});
function clashingAssets2(input2, options) {
  return call(CLASHING_ASSETS2, input2, options);
}
var CLASHING_ASSETS2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/clashing-assets",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * return the system if it is available instead of clashes, requires `system_id` on the
     * event,
     * defaults to false
     */
    return_available: /* @__PURE__ */ boolean(),
    /**
     * return the start and end time of each clash, can't be combined with `return_available`,
     * defaults to false
     */
    include_clash_time: /* @__PURE__ */ boolean()
  }),
  body: PlaceCalendarEvent,
  response: /* @__PURE__ */ array(/* @__PURE__ */ json()),
  name: "staff.events.clashingAssets"
});
function create2(input2, options) {
  return call(CREATE2, input2, options);
}
var CREATE2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events",
  path_keys: [],
  params: /* @__PURE__ */ parameters({}),
  body: PlaceCalendarEvent,
  response: PlaceCalendarEvent,
  name: "staff.events.create"
});
function decline(input2, options) {
  return call(DECLINE, input2, options);
}
var DECLINE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/{id}/decline",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /**
     * the room (system) id the event is booked in, its resource calendar is searched when
     * `calendar` isn't provided
     */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * calendar the event is on, defaults to the current user's calendar; the user needs
     * write
     * access to it
     */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** set to `false` to prevent attendees being notified, defaults to true */
    notify: /* @__PURE__ */ boolean()
  }, ["id"]),
  body: null,
  response: "text",
  name: "staff.events.decline"
});
function deleteAttendee(input2, options) {
  return call(DELETE_ATTENDEE, input2, options);
}
var DELETE_ATTENDEE = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/staff/v1/events/{id}/attendee/{email}",
  path_keys: ["id", "email"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /** the email of the attendee to delete */
    email: /* @__PURE__ */ string(),
    /**
     * the room (system) id the event is booked in, its resource calendar is searched when
     * `calendar` isn't provided
     */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the calendar the event id belongs to */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "email"]),
  body: null,
  response: "text",
  name: "staff.events.deleteAttendee"
});
function destroy2(input2, options) {
  return call(DESTROY2, input2, options);
}
var DESTROY2 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/staff/v1/events/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /**
     * the room (system) id the event is booked in, its resource calendar is searched when
     * `calendar` isn't provided
     */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * calendar the event is on, defaults to the current user's calendar; the user needs
     * write
     * access to it
     */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** set to `false` to prevent attendees being notified, defaults to true */
    notify: /* @__PURE__ */ boolean()
  }, ["id"]),
  body: null,
  response: "text",
  name: "staff.events.destroy"
});
function edit2(input2, options) {
  return call(EDIT2, input2, options);
}
var EDIT2 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/events/{id}/edit",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /**
     * the room (system) id the event is booked in, its resource calendar is searched when
     * `calendar` isn't provided
     */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** calendar the event is on, defaults to the user's calendar */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the new title */
    title: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the new start as a unix epoch in seconds */
    event_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** the new end as a unix epoch in seconds */
    event_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** comma separated attendee emails, replaces the people invited (rooms are kept) */
    attendees: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string()))
  }, ["id"]),
  body: null,
  response: PlaceCalendarEvent,
  name: "staff.events.edit"
});
function extensionMetadata(input2, options) {
  return call(EXTENSION_METADATA, input2, options);
}
var EXTENSION_METADATA = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events/extension_metadata/{system_id}",
  path_keys: ["system_id"],
  params: /* @__PURE__ */ parameters({
    /** only return metadata for this room (system) */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the extension data field to match, used together with `value` */
    field_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the value `field_name` must have */
    value: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only events ending after this time, unix epoch in seconds */
    period_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** only events starting before this time, unix epoch in seconds */
    period_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** comma separated list of event ids, recurring master ids or ical uids to match */
    event_ref: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string()))
  }, ["system_id"]),
  body: null,
  response: /* @__PURE__ */ array(EventMetadata),
  name: "staff.events.extensionMetadata"
});
function extensionMetadataWithoutSystemId(input2 = {}, options) {
  return call(EXTENSION_METADATA_WITHOUT_SYSTEM_ID, input2, options);
}
var EXTENSION_METADATA_WITHOUT_SYSTEM_ID = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events/extension_metadata",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** only return metadata for this room (system) */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the extension data field to match, used together with `value` */
    field_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the value `field_name` must have */
    value: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only events ending after this time, unix epoch in seconds */
    period_start: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** only events starting before this time, unix epoch in seconds */
    period_end: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** comma separated list of event ids, recurring master ids or ical uids to match */
    event_ref: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string()))
  }),
  body: null,
  response: /* @__PURE__ */ array(EventMetadata),
  name: "staff.events.extensionMetadataWithoutSystemId"
});
function getMetadata(input2, options) {
  return call(GET_METADATA, input2, options);
}
var GET_METADATA = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events/{id}/metadata/{system_id}",
  path_keys: ["id", "system_id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, on the host's or the room's calendar */
    id: /* @__PURE__ */ string(),
    /** the room (system) id the event is booked in */
    system_id: /* @__PURE__ */ string(),
    /** the event's ical uid, an alternative lookup for when the event id doesn't match */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "system_id"]),
  body: null,
  response: /* @__PURE__ */ json(),
  name: "staff.events.getMetadata"
});
function guestCheckin2(input2, options) {
  return call(GUEST_CHECKIN2, input2, options);
}
var GUEST_CHECKIN2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/{id}/guests/{guest_id}/check_in",
  path_keys: ["id", "guest_id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /** the email (or numeric id) of the guest to check in */
    guest_id: /* @__PURE__ */ string(),
    /** the room (system) id the event is booked in, required except for guest tokens */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * calendar to look the event up on, defaults to the room's resource calendar; the user
     * needs
     * write access to it
     */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** `true` to check in (default), `false` to check out */
    state: /* @__PURE__ */ boolean()
  }, ["id", "guest_id"]),
  body: null,
  response: Guest,
  name: "staff.events.guestCheckin"
});
function guestList2(input2, options) {
  return call(GUEST_LIST2, input2, options);
}
var GUEST_LIST2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events/{id}/guests",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id on the room's resource calendar */
    id: /* @__PURE__ */ string(),
    /** the room (system) id the event is booked in */
    system_id: /* @__PURE__ */ string(),
    /**
     * the event's ical uid, when provided the metadata is found without querying the
     * calendar
     */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "system_id"]),
  body: null,
  response: /* @__PURE__ */ array(Guest),
  name: "staff.events.guestList"
});
function history(input2, options) {
  return call(HISTORY, input2, options);
}
var HISTORY = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events/history",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** period start as a unix epoch in seconds */
    period_start: /* @__PURE__ */ integer(),
    /** period end as a unix epoch in seconds */
    period_end: /* @__PURE__ */ integer(),
    /**
     * comma separated list of resource calendar ids (email addresses) to filter by, prefer
     * `system_ids`
     */
    calendars: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * comma separated list of zone ids, includes events for every room (system) in these
     * zones
     */
    zone_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** comma separated list of room (system) ids to filter by */
    system_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return history for the event with this ical uid */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["period_start", "period_end"]),
  body: null,
  response: /* @__PURE__ */ array(History),
  name: "staff.events.history"
});
function linkMasterMetadata(input2, options) {
  return call(LINK_MASTER_METADATA, input2, options);
}
var LINK_MASTER_METADATA = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/{id}/metadata/{system_id}/link/{ical_uid}",
  path_keys: ["id", "system_id", "ical_uid"],
  params: /* @__PURE__ */ parameters({
    /** the event id to link */
    id: /* @__PURE__ */ string(),
    /** the event space associated with this event */
    system_id: /* @__PURE__ */ string(),
    /** the ical_uid of the event */
    ical_uid: /* @__PURE__ */ string()
  }, ["id", "system_id", "ical_uid"]),
  body: null,
  response: "text",
  name: "staff.events.linkMasterMetadata"
});
function notifyChange(input2, options) {
  return call(NOTIFY_CHANGE, input2, options);
}
var NOTIFY_CHANGE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/notify/{change}/{system_id}/{event_id}",
  path_keys: ["change", "system_id", "event_id"],
  params: /* @__PURE__ */ parameters({
    /** the type of change that has occured */
    change: EventsChangeType,
    /** the event space associated with this event */
    system_id: /* @__PURE__ */ string(),
    /** the event space associated with this event */
    event_id: /* @__PURE__ */ string()
  }, ["change", "system_id", "event_id"]),
  body: /* @__PURE__ */ nullable(PlaceCalendarEvent),
  response: "text",
  name: "staff.events.notifyChange"
});
function patchMetadata(input2, options) {
  return call(PATCH_METADATA, input2, options);
}
var PATCH_METADATA = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/events/{id}/metadata/{system_id}",
  path_keys: ["id", "system_id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, on the host's or the room's calendar */
    id: /* @__PURE__ */ string(),
    /** the room (system) id the event is booked in */
    system_id: /* @__PURE__ */ string(),
    /**
     * calendar to look the event up on when metadata doesn't exist yet, defaults to the
     * room's
     * resource calendar
     */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the event's ical uid, an alternative lookup for when the event id doesn't match */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** set the setup time stored against the event, before it starts */
    setup_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** set the breakdown time stored against the event, after it ends */
    breakdown_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** set the id of the calendar event blocking the room for setup */
    setup_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** set the id of the calendar event blocking the room for breakdown */
    breakdown_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "system_id"]),
  body: /* @__PURE__ */ record(/* @__PURE__ */ json()),
  response: /* @__PURE__ */ json(),
  name: "staff.events.patchMetadata"
});
function query3(input2, options) {
  return call(QUERY3, input2, options);
}
var QUERY3 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** period start as a unix epoch in seconds */
    period_start: /* @__PURE__ */ integer(),
    /** period end as a unix epoch in seconds */
    period_end: /* @__PURE__ */ integer(),
    /**
     * comma separated list of calendar ids (email addresses) to list events from, prefer
     * `system_ids` for room resource calendars
     */
    calendars: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * comma separated list of zone ids, events are listed for every room (system) in these
     * zones
     */
    zone_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * comma separated list of room (system) ids, events are listed from each room's
     * resource
     * calendar
     */
    system_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** include cancelled events, defaults to false */
    include_cancelled: /* @__PURE__ */ boolean(),
    /** only return events with this ical uid */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * optional advanced search filter in Microsoft Graph (Azure AD) OData filter syntax,
     * passed to
     * the calendar provider
     */
    filter: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * how to respond to calendar errors: `notify` (default) returns 206 with
     * X-Calendar-Errors
     * headers, `limit` returns 429 if any calendar was rate limited, `all` returns 500 on
     * any
     * calendar error
     */
    strict: EventsStrict
  }, ["period_start", "period_end"]),
  body: null,
  response: /* @__PURE__ */ array(PlaceCalendarEvent),
  name: "staff.events.query"
});
function reject2(input2, options) {
  return call(REJECT2, input2, options);
}
var REJECT2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/staff/v1/events/{id}/reject",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id on the room's resource calendar */
    id: /* @__PURE__ */ string(),
    /** the room (system) declining the meeting */
    system_id: /* @__PURE__ */ string()
  }, ["id", "system_id"]),
  body: null,
  response: /* @__PURE__ */ boolean(),
  name: "staff.events.reject"
});
function replaceMetadata(input2, options) {
  return call(REPLACE_METADATA, input2, options);
}
var REPLACE_METADATA = /* @__PURE__ */ operation({
  method: "PUT",
  path: "/api/staff/v1/events/{id}/metadata/{system_id}",
  path_keys: ["id", "system_id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, on the host's or the room's calendar */
    id: /* @__PURE__ */ string(),
    /** the room (system) id the event is booked in */
    system_id: /* @__PURE__ */ string(),
    /**
     * calendar to look the event up on when metadata doesn't exist yet, defaults to the
     * room's
     * resource calendar
     */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the event's ical uid, an alternative lookup for when the event id doesn't match */
    ical_uid: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** set the setup time stored against the event, before it starts */
    setup_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** set the breakdown time stored against the event, after it ends */
    breakdown_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /** set the id of the calendar event blocking the room for setup */
    setup_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** set the id of the calendar event blocking the room for breakdown */
    breakdown_event_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "system_id"]),
  body: /* @__PURE__ */ record(/* @__PURE__ */ json()),
  response: /* @__PURE__ */ json(),
  name: "staff.events.replaceMetadata"
});
function show2(input2, options) {
  return call(SHOW2, input2, options);
}
var SHOW2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/events/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /** room (system) id, looks the event up on the room's resource calendar */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** calendar to look the event up on, defaults to the current user's calendar */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: PlaceCalendarEvent,
  name: "staff.events.show"
});
function update2(input2, options) {
  return call(UPDATE2, input2, options);
}
var UPDATE2 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/staff/v1/events/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the event id, as found on the calendar being searched */
    id: /* @__PURE__ */ string(),
    /**
     * the room (system) id the event is currently booked in, its resource calendar is
     * searched when
     * `calendar` isn't provided and its metadata is updated
     */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the calendar the event id belongs to, defaults to the current user's calendar; the
     * user needs
     * write access to it
     */
    calendar: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * (office365 only) set to false when the only change is adding attendees, so that
     * existing
     * attendees aren't notified by email. Warning: while false, only the attendee changes
     * are
     * propagated to the provider - any other edits in the request body are ignored
     */
    notify_existing_attendees: /* @__PURE__ */ boolean()
  }, ["id"]),
  body: PlaceCalendarEvent,
  response: PlaceCalendarEvent,
  name: "staff.events.update"
});

// node_modules/@placeos/ts-client/dist/generated/staff/operations/staff.js
var staff_exports = {};
__export(staff_exports, {
  calendars: () => calendars,
  freeBusy: () => freeBusy2,
  groups: () => groups,
  manager: () => manager,
  photo: () => photo,
  query: () => query4,
  show: () => show3
});
function calendars(input2, options) {
  return call(CALENDARS, input2, options);
}
var CALENDARS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people/{id}/calendars",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the user's email address */
    id: /* @__PURE__ */ string()
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(PlaceCalendarCalendar),
  name: "staff.staff.calendars"
});
function freeBusy2(input2, options) {
  return call(FREE_BUSY2, input2, options);
}
var FREE_BUSY2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people/{id}/free_busy",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the person's email address */
    id: /* @__PURE__ */ string(),
    /** period start as a unix epoch in seconds */
    period_start: /* @__PURE__ */ integer(),
    /** period end as a unix epoch in seconds, at most a week after the start */
    period_end: /* @__PURE__ */ integer()
  }, ["id", "period_start", "period_end"]),
  body: null,
  response: /* @__PURE__ */ array(StaffBusy),
  name: "staff.staff.freeBusy"
});
function groups(input2, options) {
  return call(GROUPS, input2, options);
}
var GROUPS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people/{id}/groups",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** a user id OR user email address */
    id: /* @__PURE__ */ string()
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(PlaceCalendarGroup),
  name: "staff.staff.groups"
});
function manager(input2, options) {
  return call(MANAGER, input2, options);
}
var MANAGER = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people/{id}/manager",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** a user id OR user email address */
    id: /* @__PURE__ */ string()
  }, ["id"]),
  body: null,
  response: PlaceCalendarUser,
  name: "staff.staff.manager"
});
function photo(input2, options) {
  return call(PHOTO, input2, options);
}
var PHOTO = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people/{id}/photo",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** a user id OR user email address */
    id: /* @__PURE__ */ string()
  }, ["id"]),
  body: null,
  response: "bytes",
  name: "staff.staff.photo"
});
function query4(input2 = {}, options) {
  return call(QUERY4, input2, options);
}
var QUERY4 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * An optional search query to filter users by name or email. If both 'q' and 'filter'
     * parameters are provided, 'filter' takes precedence.
     */
    q: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * An optional advanced search filter using Azure AD filter syntax. Provides more control
     * over
     * the search criteria and takes precedence over the 'q' parameter. Supports both Azure AD
     * and
     * Google providers.
     */
    filter: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * the next page of results, a google page token or graph api URI. Normally taken from the
     * `Link` header of the previous response
     */
    next_page: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** a comma separated list of additional user fields to return (Office365 only) */
    additional_fields: /* @__PURE__ */ nullable(
      /* @__PURE__ */ array(/* @__PURE__ */ string())
    )
  }),
  body: null,
  response: /* @__PURE__ */ array(PlaceCalendarUser),
  name: "staff.staff.query"
});
function show3(input2, options) {
  return call(SHOW3, input2, options);
}
var SHOW3 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/staff/v1/people/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** a user id OR user email address */
    id: /* @__PURE__ */ string()
  }, ["id"]),
  body: null,
  response: PlaceCalendarUser,
  name: "staff.staff.show"
});

// libs/bookings/src/lib/request-body.ts
var DEPTH_MAX = 32;
var SKIP = /* @__PURE__ */ Symbol("skip");
function requestBody(schema, value) {
  const body = fit(schema.node, value, 0);
  return body === SKIP ? {} : body;
}
function fit(node, value, depth) {
  if (depth > DEPTH_MAX)
    throw new Error("Request schema is too deep");
  if (value === void 0)
    return SKIP;
  switch (node.kind) {
    case "nullable":
      return value === null ? null : fit(node.inner, value, depth + 1);
    case "json":
      return JSON.parse(JSON.stringify(value));
    case "integer":
      if (typeof value === "string" && /^-?\d+$/.test(value)) {
        return Number(value);
      }
      return value === null ? SKIP : value;
    case "literal":
      if (typeof value === "string" && !node.values.has(value)) {
        const lower = value.toLowerCase();
        if (node.values.has(lower))
          return lower;
      }
      return value === null ? SKIP : value;
    case "array":
      if (!Array.isArray(value))
        return value === null ? SKIP : value;
      return value.map((item) => fit(node.items, item, depth + 1)).filter((item) => item !== SKIP);
    case "record":
      if (!isRecord(value))
        return value === null ? SKIP : value;
      return fitEntries(Object.keys(value), value, () => node.values, depth);
    case "object":
      if (!isRecord(value))
        return value === null ? SKIP : value;
      return fitEntries(node.fields.map((_) => _.key), value, (key) => node.fields.find((_) => _.key === key).node, depth);
    case "union": {
      const fits = node.variants.some((variant) => checkRequest({ node: variant }, value).ok);
      if (fits)
        return value;
      const options = node.variants.map((variant) => fit(variant, value, depth + 1));
      const match = options.find((option, index) => option !== SKIP && checkRequest({ node: node.variants[index] }, option).ok);
      return match ?? options[0];
    }
    default:
      return value === null ? SKIP : value;
  }
}
function fitEntries(keys, value, nodeFor, depth) {
  const output2 = {};
  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(value, key))
      continue;
    const item = fit(nodeFor(key), value[key], depth + 1);
    if (item !== SKIP)
      output2[key] = item;
  }
  return output2;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// libs/bookings/src/lib/bookings.fn.ts
function bookingQuery(q) {
  return {
    period_start: q.period_start,
    period_end: q.period_end,
    type: q.type,
    zones: q.zones,
    user: q.user,
    email: q.email,
    include_checked_out: q.include_checked_out,
    include_booked_by: q.include_booked_by,
    include_deleted: q.include_deleted,
    deleted: q.deleted,
    event_id: q.event_id,
    ical_uid: q.ical_uid,
    limit: q.limit,
    rejected: q.rejected,
    include_parent_bookings: q.include_parent_bookings
  };
}
function bookedQuery(q, limit) {
  return {
    period_start: q.period_start,
    period_end: q.period_end,
    type: q.type,
    zones: q.zones,
    user: q.user,
    email: q.email,
    include_booked_by: q.include_booked_by,
    event_id: q.event_id,
    ical_uid: q.ical_uid,
    limit
  };
}
function bookingId(id) {
  const value = Number(id);
  if (`${id}`.trim() === "" || !Number.isSafeInteger(value)) {
    throw new Error(`Booking id is not an integer: ${id}`);
  }
  return value;
}
function toBooking(data) {
  return new Booking(data);
}
function mapPage(page, fn) {
  const next = page.next;
  return {
    data: page.data.map(fn),
    total: page.total,
    next_offset: page.next_offset,
    next: next ? () => next()?.then((_) => mapPage(_, fn)) ?? null : null
  };
}
function bookingUtmSource() {
  return `${appDetails().app_name}_${VERSION.hash}_${currentUser().email || ""}`;
}
function withAppVersion(data) {
  const booking_data = __spreadValues({}, data instanceof Booking ? data.toJSON() : data);
  delete booking_data.created_at;
  return __spreadProps(__spreadValues({}, booking_data), {
    extension_data: __spreadValues(__spreadValues({}, booking_data.extension_data || {}), appDetails())
  });
}
function bookingBody(data) {
  return requestBody(Booking2, withAppVersion(data));
}
async function queryBookings(q, options = {}) {
  return queryBookingsOrThrow(q, options).catch(() => []);
}
async function queryBookingsOrThrow(q, options = {}) {
  const list = await bookings_exports.query(bookingQuery(q), { signal: options.signal }).then(orThrow);
  return list.map(toBooking);
}
async function bookedResourceList(q, resource_count, options = {}) {
  try {
    let page = await bookings_exports.booked(bookedQuery(q, Math.max(200, resource_count || 0)), {
      signal: options.signal
    }).then(orThrowPage);
    const list = [...page.data];
    let count = 1;
    while (page.next && (!page.total || list.length < page.total) && count <= MAX_PAGES) {
      const next = page.next();
      if (!next)
        break;
      page = await next;
      list.push(...page.data);
      count += 1;
    }
    return unique(list);
  } catch (_) {
    return [];
  }
}
function isJsonRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function toBookingClash(item) {
  if (!isJsonRecord2(item))
    return null;
  const { asset_id, booking_start, booking_end } = item;
  if (typeof asset_id !== "string")
    return null;
  return {
    asset_id,
    booking_start: typeof booking_start === "number" ? booking_start : 0,
    booking_end: typeof booking_end === "number" ? booking_end : 0
  };
}
async function findBookingClashes(booking, q = {}) {
  try {
    const list = await bookings_exports.clashingAssets({
      return_available: q.return_available,
      include_clash_time: q.include_clash_time,
      body: requestBody(Booking2, booking.toJSON())
    }).then(orThrow);
    return q.include_clash_time ? list.map(toBookingClash).filter((_) => !!_) : list.filter((_) => typeof _ === "string");
  } catch (_) {
    return [];
  }
}
function queryPagedBookings(q, options = {}) {
  return bookings_exports.query(bookingQuery(q), { signal: options.signal }).then(orThrowPage).then((page) => mapPage(page, toBooking));
}
var MAX_PAGES = 50;
async function queryAllBookings(q, options = {}) {
  try {
    return unique(await queryAllBookingPages(q, options.signal), "id");
  } catch (_) {
    return [];
  }
}
async function queryAllBookingPages(q, signal2) {
  if (signal2?.aborted)
    return [];
  let page = await queryPagedBookings(q, { signal: signal2 });
  const list = [...page.data];
  let count = 1;
  while (page.next && count <= MAX_PAGES) {
    if (signal2?.aborted)
      return [];
    const next = page.next();
    if (!next)
      break;
    page = await next;
    list.push(...page.data);
    count += 1;
  }
  return signal2?.aborted ? [] : list;
}
function parentBookingId(id) {
  if (!id)
    throw new Error("Missing parent booking id");
  const parent_id = Number(id);
  return Number.isSafeInteger(parent_id) ? parent_id : id;
}
async function createBooking(data, q) {
  const booking = await bookings_exports.create(__spreadProps(__spreadValues(__spreadValues({
    utm_source: bookingUtmSource()
  }, q?.event_id ? { event_id: q.event_id } : {}), q?.ical_uid ? { ical_uid: q.ical_uid } : {}), {
    body: bookingBody(data)
  })).then(orThrow);
  return toBooking(booking);
}
async function updateBooking(id, data) {
  const booking = await bookings_exports.update({ id: bookingId(id), body: bookingBody(data) }).then(orThrow);
  return toBooking(booking);
}
async function updateBookingInstance(id, start_time, data) {
  const booking = await bookings_exports.updateInstance({
    id: bookingId(id),
    instance: start_time,
    body: bookingBody(data)
  }).then(orThrow);
  return toBooking(booking);
}
var saveBooking = async (data, q) => {
  const id = data.id;
  delete data.id;
  const instance = q?.instance;
  if (q)
    delete q.instance;
  return id ? instance ? updateBookingInstance(id, data.instance || data.booking_start, data) : updateBooking(id, data) : createBooking(cleanObject(data, ["", null, void 0]) || {}, q);
};
async function removeBooking(id, q = {}) {
  if (q.instance) {
    return removeBookingInstance(id, q.start_time);
  }
  return bookings_exports.destroy({ id: bookingId(id), utm_source: bookingUtmSource() }).then(orThrow).then(() => void 0);
}
async function removeBookingInstance(id, start_time) {
  return bookings_exports.destroyInstance({
    id: bookingId(id),
    instance: start_time,
    utm_source: bookingUtmSource()
  }).then(orThrow).then(() => void 0);
}
async function queryResourceAvailability(id_list, start, duration, ignore, type = "room", options = {}) {
  const bookings = await queryBookings({
    type,
    period_start: getUnixTime(start),
    period_end: getUnixTime(addMinutes(start, duration))
  }, options);
  return id_list.map((id) => !bookings.find((b) => (b.asset_id === id || b.asset_ids.includes(id)) && (!ignore || `${ignore}` !== `${b.id}`)));
}
async function linkedBookingsForEvent(event, type) {
  if (event.from_bookings) {
    return event.linked_bookings.filter((_) => _.booking_type === type).map((_) => new Booking(_));
  }
  const bookings = await queryBookingsOrThrow({
    type,
    event_id: event.id,
    period_start: getUnixTime(event.date),
    period_end: getUnixTime(addMinutes(event.date, event.duration)),
    limit: 500
  });
  return bookings.filter((_) => _.extension_data?.parent_id === event.id);
}
function replacedEventBookingIds(event, type) {
  if (event.from_bookings)
    return [];
  return (event.linked_bookings || []).filter((_) => {
    const parent_id = _.extension_data?.parent_id;
    return _.booking_type === type && !!parent_id && parent_id !== event.id;
  }).map((_) => _.id);
}
function bookingMatchesResource(booking, item) {
  if (item.id && booking.extension_data?.details?.id === item.id) {
    return true;
  }
  if (item.email && booking.attendees?.find((_) => _.email === item.email)) {
    return true;
  }
  return !!booking.asset_ids?.find((id) => item.items?.find((i) => i.item_ids?.includes(id)));
}
function detailsKey(details) {
  const data = JSON.parse(JSON.stringify(details ?? null));
  if (data && typeof data === "object")
    delete data.deliver_at_time;
  return JSON.stringify(data, (_, value) => value && typeof value === "object" && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : 1)) : value);
}
function attendeeEmails(list = []) {
  return list.map((_) => _.email?.toLowerCase()).sort().join(",");
}
function linkedBookingChanges(booking, desired) {
  const changes = {};
  if (booking.booking_start !== desired.booking_start || booking.booking_end !== desired.booking_end) {
    changes.booking_start = desired.booking_start;
    changes.booking_end = desired.booking_end;
    changes.all_day = desired.all_day;
  }
  for (const key of ["title", "description", "asset_name"]) {
    if (booking[key] !== desired[key])
      changes[key] = desired[key];
  }
  if (booking.user_email.toLowerCase() !== desired.user_email.toLowerCase()) {
    changes.user_email = desired.user_email;
  }
  if (booking.asset_id !== desired.asset_id) {
    changes.asset_id = desired.asset_id;
    changes.asset_ids = desired.asset_ids;
  }
  if ([...booking.zones].sort().join() !== [...desired.zones].sort().join()) {
    changes.zones = desired.zones;
  }
  if (attendeeEmails(booking.attendees) !== attendeeEmails(desired.attendees)) {
    changes.attendees = desired.attendees;
  }
  const details_changed = detailsKey(booking.extension_data?.details) !== detailsKey(desired.extension_data?.details);
  if (!details_changed && !Object.keys(changes).length)
    return null;
  return __spreadProps(__spreadValues({}, changes), { extension_data: desired.extension_data });
}
function visitorFlagExtension(item) {
  return __spreadValues(__spreadValues({}, readAttendeeFlags(item)), readAttendeeFlags(item.extension_data || {}));
}
async function createBookingsForEvent(event, type, resources) {
  const existing = await linkedBookingsForEvent(event, type);
  const zones = event.system?.zones || unique(flatten(event.resources.map((_) => _.zones))) || [];
  const kept = /* @__PURE__ */ new Set();
  const created_bookings = [];
  try {
    for (const id of replacedEventBookingIds(event, type)) {
      await removeBooking(id);
    }
    for (const item of resources) {
      const booking = existing.find((_) => !kept.has(_.id) && bookingMatchesResource(_, item));
      const assigned_space = type === "catering-order" && item.system_id ? event.resources.find((_) => _.id === item.system_id || _.email === item.system_id) : void 0;
      const resource_id = assigned_space?.id || item.system_id || item.email || item.id;
      const resource_name = assigned_space?.display_name || assigned_space?.name || item.name;
      const desired = new Booking({
        type,
        booking_type: type,
        date: event.date,
        duration: event.duration,
        description: event.title || item.name,
        user_email: event.host,
        asset_id: resource_id,
        asset_name: resource_name,
        title: event.title,
        attendees: item.email ? [new User(item)] : [],
        extension_data: __spreadValues({
          parent_id: event.id,
          name: resource_name,
          location_id: assigned_space?.id || event.location,
          details: item
        }, type === "visitor" ? visitorFlagExtension(item) : {}),
        zones: assigned_space?.zones || zones
      });
      if (booking) {
        kept.add(booking.id);
        const changes = linkedBookingChanges(booking, desired);
        if (changes)
          await updateBooking(booking.id, changes);
        continue;
      }
      created_bookings.push(event.from_bookings ? await createBooking(__spreadProps(__spreadValues({}, desired.toJSON()), {
        parent_id: parentBookingId(event.id)
      })) : await createBooking(desired.toJSON(), {
        ical_uid: event.ical_uid,
        event_id: event.id
      }));
    }
    for (const booking of existing) {
      if (!kept.has(booking.id))
        await removeBooking(booking.id);
    }
  } catch (error) {
    await Promise.all(created_bookings.filter((booking) => !!booking.id).map((booking) => removeBooking(booking.id).catch(() => void 0)));
    throw error;
  }
}

// libs/assets/src/lib/assets.fn.ts
function pickFields(value, keys) {
  const result = {};
  for (const key of keys) {
    if (value[key] !== void 0)
      result[key] = value[key];
  }
  return result;
}
var ASSET_TYPE_FIELDS = [
  "id",
  "name",
  "brand",
  "description",
  "model_number",
  "images",
  "category_id"
];
var ASSET_CATEGORY_FIELDS = [
  "id",
  "name",
  "description",
  "hidden",
  "parent_category_id"
];
function findOldestByName(list, name = "") {
  const match_name = name.trim().toLowerCase();
  return list.filter((_) => (_.name || "").trim().toLowerCase() === match_name).sort((a, b) => (a.created_at || 0) - (b.created_at || 0))[0];
}
function findHiddenCategory(list, name) {
  const own = list.filter((_) => _.authority_id);
  return findOldestByName(own, name) || findOldestByName(list, name);
}
var _hidden_categories = null;
var _category_types = /* @__PURE__ */ new Map();
var _hidden_type_ids = /* @__PURE__ */ new Map();
function queryHiddenCategories() {
  if (!_hidden_categories) {
    const request = asset_categories_exports.query({ hidden: true, limit: 500 }).then(orThrowPage).then((_) => _.data);
    request.catch(() => {
      if (_hidden_categories === request)
        _hidden_categories = null;
    });
    _hidden_categories = request;
  }
  return _hidden_categories;
}
function queryCategoryTypes(category_id) {
  if (!_category_types.has(category_id)) {
    const request = asset_types_exports.query({ category_id, limit: 500 }).then(orThrowPage).then((_) => _.data);
    request.catch(() => {
      if (_category_types.get(category_id) === request) {
        _category_types.delete(category_id);
      }
    });
    _category_types.set(category_id, request);
  }
  return _category_types.get(category_id);
}
async function ensureHiddenCategory(name) {
  let category = findHiddenCategory(await queryHiddenCategories(), name);
  if (category)
    return category;
  _hidden_categories = null;
  category = findHiddenCategory(await queryHiddenCategories(), name);
  if (category)
    return category;
  try {
    category = await saveAssetCategory({ name, hidden: true });
    _hidden_categories = null;
    return category;
  } catch (error) {
    _hidden_categories = null;
    category = findHiddenCategory(await queryHiddenCategories(), name);
    if (category)
      return category;
    throw error;
  }
}
async function ensureAssetType(category_id, name) {
  let type = findOldestByName(await queryCategoryTypes(category_id), name);
  if (type)
    return type;
  try {
    type = await saveAssetType({ name, brand: "PlaceOS", category_id });
    _category_types.delete(category_id);
    return type;
  } catch (error) {
    _category_types.delete(category_id);
    type = findOldestByName(await queryCategoryTypes(category_id), name);
    if (type)
      return type;
    throw error;
  }
}
function resolveHiddenAssetTypeId(category_name, type_name) {
  const key = `${category_name}/${type_name}`;
  if (!_hidden_type_ids.has(key)) {
    const request = ensureHiddenCategory(category_name).then((category) => ensureAssetType(category.id, type_name)).then((type) => type.id);
    request.catch(() => _hidden_type_ids.delete(key));
    _hidden_type_ids.set(key, request);
  }
  return _hidden_type_ids.get(key);
}
async function queryTypeAssetsForZones(type_id, zone_ids, options = {}) {
  const results = await Promise.all(zone_ids.map((zone_id) => queryAllAssetPages({ zone_id, type_id }, options).then((_) => _.data)));
  return flatten(results);
}
async function queryTypeAssetsInZone(type_id, zone_id, options = {}) {
  const response = await queryAllAssetPages({ zones: [zone_id], type_id }, options);
  return response.data;
}
function filter_hidden_items(response) {
  return __spreadProps(__spreadValues({}, response), {
    data: response.data.filter((item) => !item?.hidden)
  });
}
var PAGE_LIMIT = 500;
var MAX_PAGES2 = 100;
async function loadAllPages(first2) {
  let response = first2;
  const data = [...response.data];
  for (let page = 1; page < MAX_PAGES2; page++) {
    const next = response.next?.();
    if (!next)
      break;
    response = await next;
    data.push(...response.data);
  }
  return { total: response.total, next: () => null, data };
}
var _visible_category_ids = null;
function visible_category_ids() {
  if (_visible_category_ids)
    return _visible_category_ids;
  const request = asset_categories_exports.query({ limit: PAGE_LIMIT }).then(orThrowPage).then(loadAllPages).then((response) => new Set(response.data.filter((item) => !item?.hidden).map((item) => item.id))).finally(() => _visible_category_ids = null);
  _visible_category_ids = request;
  return request;
}
async function queryAssetCategories(query5 = {}, options = {}) {
  const call2 = { signal: options.signal };
  if (query5.hidden === true)
    return asset_categories_exports.query(query5, call2).then(orThrowPage);
  const _a = query5, { hidden } = _a, rest = __objRest(_a, ["hidden"]);
  return filter_hidden_items(await asset_categories_exports.query(rest, call2).then(orThrowPage));
}
async function queryAssetTypes(query5 = {}, options = {}) {
  const _a = query5, { hidden } = _a, rest = __objRest(_a, ["hidden"]);
  const call2 = { signal: options.signal };
  if (hidden === true)
    return asset_types_exports.query(rest, call2).then(orThrowPage);
  const [response, visible_ids] = await Promise.all([
    asset_types_exports.query(rest, call2).then(orThrowPage),
    visible_category_ids()
  ]);
  return __spreadProps(__spreadValues({}, response), {
    data: response.data.filter((item) => visible_ids.has(item.category_id))
  });
}
function saveAssetCategory(category) {
  const body = pickFields(category, ASSET_CATEGORY_FIELDS);
  return category.id ? asset_categories_exports.update({ id: category.id, body }).then(orThrow) : asset_categories_exports.create({ body }).then(orThrow);
}
var _GROUPS_CACHE = /* @__PURE__ */ new Map();
async function queryAllAssetPages(query5 = {}, options = {}) {
  return loadAllPages(await assets_exports.query(__spreadProps(__spreadValues({}, query5), { limit: query5.limit || PAGE_LIMIT }), { signal: options.signal }).then(orThrowPage));
}
async function queryAssetGroupsExtended(query5 = {}) {
  const cache_key = JSON.stringify({
    zones: query5.zones || query5.zone_id || "",
    category_id: query5.category_id || "",
    q: query5.q || "",
    type_id: query5.type_id || ""
  });
  const cached = _GROUPS_CACHE.get(cache_key);
  if (cached)
    return cached;
  const request = loadAssetGroups(query5);
  _GROUPS_CACHE.set(cache_key, request);
  request.catch(() => {
    if (_GROUPS_CACHE.get(cache_key) === request) {
      _GROUPS_CACHE.delete(cache_key);
    }
  });
  setTimeout(() => {
    if (_GROUPS_CACHE.get(cache_key) === request) {
      _GROUPS_CACHE.delete(cache_key);
    }
  }, 5 * 60 * 1e3);
  return request;
}
async function loadAssetGroups(query5) {
  const zone_id = query5.zone_id || query5.zones || void 0;
  const filters = { zone_id, q: query5.q || void 0 };
  const [types, assets] = await Promise.all([
    // Leaves out the types of hidden categories, such as desks
    queryAssetTypes(__spreadProps(__spreadValues({}, filters), {
      category_id: query5.category_id || void 0
    })),
    queryAllAssetPages(__spreadProps(__spreadValues({}, filters), { type_id: query5.type_id || void 0 }))
  ]);
  let groups2 = [...types.data];
  if (query5.type_id) {
    groups2 = groups2.filter((item) => item.id === query5.type_id);
  }
  const visible_type_ids = new Set(groups2.map((item) => item.id));
  const assets_by_type = /* @__PURE__ */ new Map();
  for (const asset of assets.data) {
    if (!visible_type_ids.has(asset.asset_type_id))
      continue;
    const list = assets_by_type.get(asset.asset_type_id) || [];
    list.push(asset);
    assets_by_type.set(asset.asset_type_id, list);
  }
  return groups2.map((group) => __spreadProps(__spreadValues({}, group), {
    assets: assets_by_type.get(group.id) || []
  }));
}
function saveAssetType(product) {
  const body = pickFields(product, ASSET_TYPE_FIELDS);
  return product.id ? asset_types_exports.update({ id: product.id, body }).then(orThrow) : asset_types_exports.create({ body }).then(orThrow);
}
async function queryGroupAvailability(query5, ignore = [], options = {}) {
  const ignored = new Set(ignore.map((id) => `${id}`));
  const [products, bookings] = await Promise.all([
    queryAssetGroupsExtended(query5),
    queryBookings(__spreadProps(__spreadValues({}, query5), { type: "asset-request" }), options)
  ]);
  const active_bookings = bookings.filter((_) => _.status !== "declined" && _.status !== "cancelled");
  return products.map((product) => __spreadProps(__spreadValues({}, product), {
    assets: product.assets.filter((asset) => ignored.has(asset.id) || !active_bookings.find((booking) => !ignored.has(`${booking.id}`) && (booking.asset_id === asset.id || booking.asset_ids?.includes(asset.id))))
  }));
}
function differenceBetweenAssetRequests(new_assets, old_assets) {
  if ((!new_assets || new_assets?.length <= 0) && old_assets?.length)
    return [];
  if (!old_assets)
    return [];
  const changed = [];
  for (const request of new_assets) {
    const match = old_assets.find((_) => _.id === request.id);
    if (!match || match.ref_id !== request.ref_id) {
      changed.push(request.id);
    }
  }
  return changed;
}
async function validateAssetRequestsForResource({ id, ical_uid, from_booking, from_bookings }, { date, duration, all_day, host, location_name, location_id, zones, reset_state }, new_assets = [], force_create = false) {
  const requests = await queryBookings({
    period_start: getUnixTime(date),
    period_end: getUnixTime(addMinutes(date, duration)),
    type: "asset-request",
    zones: zones.join(",")
  });
  const native = !!(from_booking || from_bookings);
  const bookings = id && (ical_uid || native) ? (await queryBookings({
    period_start: getUnixTime(startOfDay(date)),
    period_end: getUnixTime(endOfDay(date)),
    type: "asset-request",
    email: host,
    event_id: native ? "" : id,
    ical_uid
  })).filter((_) => !native || String(_.extension_data?.parent_id) === String(id)) : [];
  const booking_list = bookings.map((_) => [
    _.id,
    new AssetRequest(_.extension_data.request)
  ]);
  new_assets?.forEach((_) => _.conflict = false);
  let changed = force_create ? new_assets.map((_) => _.id) : differenceBetweenAssetRequests(new_assets, booking_list.map(([_, r]) => r));
  if (reset_state) {
    const has_state = bookings.filter((_) => _.approved || _.rejected);
    changed = unique([
      ...changed,
      ...has_state.map((_) => _.extension_data.request_id)
    ]);
  }
  const unchanged = booking_list.filter(([_, request]) => !changed.includes(request.id));
  const changed_requests = booking_list.filter(([_, { id: id2 }]) => changed.includes(id2));
  const changed_assets = new_assets.filter(({ id: id2 }) => changed.includes(id2));
  const filtered = requests.filter((req) => !req.rejected && (!bookings.find((b) => b.id === req.id) || unchanged.find(([id2]) => req.event_id === id2)));
  let used_ids = flatten(filtered.map((_) => _.asset_ids));
  for (const [_, request] of unchanged) {
    used_ids = [
      ...used_ids,
      ...flatten(request.items.map((_2) => _2.item_ids))
    ];
  }
  const available_groups = await queryGroupAvailability({
    period_start: getUnixTime(date),
    period_end: getUnixTime(addMinutes(date, duration)),
    type: "asset-request",
    zones: (zones || []).join(",")
  }, bookings.map((_) => _.id));
  const processed_requests = changed_assets.map((request) => {
    const asset_ids = flatten(request.items.map(({ id: id2, item_ids, quantity }) => {
      const selected_ids = item_ids || [];
      const assets = available_groups.find((_) => _.id === id2)?.assets;
      if (!assets)
        return selected_ids;
      const list = [];
      return new Array(quantity).fill(0).map((_, idx) => {
        const item = used_ids.includes(selected_ids[idx]) || list.includes(selected_ids[idx]) || !selected_ids[idx] ? assets?.find(({ id: id3 }) => {
          return !used_ids.includes(id3) && !list.includes(id3);
        })?.id : selected_ids[idx];
        if (!item) {
          request.conflict = true;
          throw "Unable to find available asset for request";
        }
        list.push(item);
        return item;
      });
    }));
    if (!asset_ids.length || asset_ids.some((id2) => !id2)) {
      request.conflict = true;
      throw "Unable to find available asset for request";
    }
    const booking = bookings.find((_) => _.asset_ids.find((id2) => request.items?.find((i) => i.item_ids?.includes(id2))));
    used_ids = [...used_ids, ...asset_ids];
    const asset_data = {
      type: "asset-request",
      booking_type: "asset-request",
      date,
      duration,
      all_day,
      description: location_name,
      user_email: host,
      asset_id: asset_ids[0],
      asset_ids,
      asset_name: request.items.map((_) => _.name).join(", "),
      title: request.items.map((_) => _.name).join(", "),
      approved: !reset_state && booking?.approved && !request._changed,
      rejected: !reset_state && booking?.rejected && !request._changed,
      extension_data: {
        parent_id: id,
        request_id: request.id,
        location_id,
        request: new AssetRequest(__spreadProps(__spreadValues({}, request), { event: null }))
      },
      zones: zones || []
    };
    return () => native ? createBooking(__spreadProps(__spreadValues({}, new Booking(asset_data).toJSON()), {
      parent_id: parentBookingId(id)
    })) : createBooking(new Booking(asset_data), {
      ical_uid,
      event_id: id
    });
  });
  return async () => {
    await Promise.all(changed_requests.map(([id2]) => removeBooking(id2)));
    await Promise.all(processed_requests.map((create3) => create3()));
  };
}

// libs/assets/src/lib/parking-assets.fn.ts
var PARKING_CATEGORY_NAME = "_PARKING_";
var PARKING_TYPE_NAME = "_PARKING_SPACES_";
function resolveParkingTypeId() {
  return resolveHiddenAssetTypeId(PARKING_CATEGORY_NAME, PARKING_TYPE_NAME);
}
async function queryParkingSpacesForZones(zone_ids, options = {}) {
  if (!zone_ids?.length)
    return [];
  return queryTypeAssetsForZones(await resolveParkingTypeId(), zone_ids, options);
}
var PARKING_USER_TYPE_NAME = "_PARKING_USERS_";
function resolveParkingUserTypeId() {
  return resolveHiddenAssetTypeId(PARKING_CATEGORY_NAME, PARKING_USER_TYPE_NAME);
}
function toParkingUser(asset) {
  const data = jsonRecord(asset.other_data);
  return {
    id: asset.id,
    name: asset.identifier || "",
    email: jsonText(data.email),
    car_model: jsonText(data.car_model),
    car_colour: jsonText(data.car_colour),
    plate_number: jsonText(data.plate_number),
    phone: jsonText(data.phone),
    notes: asset.notes || "",
    deny: String(data.deny) === "true",
    special_needs: String(data.special_needs) === "true"
  };
}
async function queryParkingUsers(zone_id, options = {}) {
  const assets = await queryTypeAssetsForZones(await resolveParkingUserTypeId(), [zone_id], options);
  return assets.map(toParkingUser);
}

// libs/components/src/lib/recurring-clash-modal.component.ts
var _forTrack02 = ($index, $item) => $item.booking_start;
function RecurringClashModalComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 10)(1, "td", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 15);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const clash_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, clash_r1.booking_start * 1e3, "EEE, MMM d, yyyy"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(6, 6, clash_r1.booking_start * 1e3, ctx_r1.time_format()), " - ", \u0275\u0275pipeBind2(7, 9, clash_r1.booking_end * 1e3, ctx_r1.time_format()), " ");
  }
}
async function openRecurringClashModal(data, dialog) {
  const ref = dialog.open(RecurringClashModalComponent, {
    data
  });
  const confirmed = ref.componentInstance.event.pipe(first((_) => _.reason === "done"), map(() => ({ reason: "done" })));
  const result = await Promise.race([
    firstValueFrom(confirmed),
    firstValueFrom(ref.closed)
  ]);
  return { reason: result?.reason ?? null };
}
var RecurringClashModalComponent = class _RecurringClashModalComponent {
  constructor() {
    this.event = new EventEmitter();
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.time_format = inject(SettingsService).time_format_signal;
  }
  get clashes() {
    return this._data.clashes || [];
  }
  onConfirm() {
    this.event.emit({ reason: "done" });
    this._dialog_ref.close({ reason: "done" });
  }
  static {
    this.\u0275fac = function RecurringClashModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RecurringClashModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RecurringClashModalComponent, selectors: [["placeos-recurring-clash-modal"]], outputs: { event: "event" }, decls: 35, vars: 21, consts: [[1, "relative"], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "h-14", "w-[calc(100%-1rem)]", "min-w-[20rem]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], [1, "flex", "max-h-[60vh]", "w-full", "max-w-[calc(100vw-2rem)]", "flex-col", "items-center", "space-y-4", "overflow-auto", "px-4", "py-2", "sm:max-w-md"], [1, "border-base-200", "bg-warning", "text-warning-content", "flex", "items-center", "space-x-2", "rounded-xl", "border", "p-2", "shadow-sm"], [1, "text-5xl"], [1, "border-base-300", "bg-base-100", "max-h-48", "w-full", "overflow-auto", "rounded-sm", "border"], [1, "w-full", "text-sm"], [1, "bg-base-200", "sticky", "top-0"], [1, "p-2", "text-left"], [1, "border-base-300", "border-t"], [1, "text-base-content/70", "text-center", "text-xs"], [1, "bg-base-200", "sticky", "bottom-0", "m-2", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border-none", "p-2"], ["btn", "", "ripple", "", "appDialogClose", "", 1, "inverse", "bg-base-100", "flex-1"], ["btn", "", "ripple", "", 1, "flex-1", 3, "click"], [1, "p-2"]], template: function RecurringClashModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "main", 3)(6, "div", 4)(7, "icon", 5);
        \u0275\u0275text(8, "warning");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 6)(13, "table", 7)(14, "thead", 8)(15, "tr")(16, "th", 9);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "th", 9);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "tbody");
        \u0275\u0275repeaterCreate(23, RecurringClashModalComponent_For_24_Template, 8, 12, "tr", 10, _forTrack02);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(25, "p", 11);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "footer", 12)(29, "button", 13);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "button", 14);
        \u0275\u0275listener("click", function RecurringClashModalComponent_Template_button_click_32_listener() {
          return ctx.onConfirm();
        });
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "translate");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, "BOOKINGS.RECURRING_CLASHES_TITLE"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, "BOOKINGS.RECURRING_CLASHES_MSG"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 11, "FORM.DATE"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 13, "COMMON.TIME"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.clashes);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 15, "BOOKINGS.RECURRING_CLASHES_CONFIRM"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 17, "COMMON.CANCEL"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 19, "BOOKINGS.CONTINUE_BOOKING"), " ");
      }
    }, dependencies: [
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      TranslatePipe,
      DatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecurringClashModalComponent, [{
    type: Component,
    args: [{
      selector: "placeos-recurring-clash-modal",
      template: `
        <div class="relative">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 h-14 w-[calc(100%-1rem)] min-w-[20rem] rounded-sm border-none p-2"
            >
                <h2 appDialogTitle class="px-2 text-xl font-medium">
                    {{ 'BOOKINGS.RECURRING_CLASHES_TITLE' | translate }}
                </h2>
            </header>
            <main
                class="flex max-h-[60vh] w-full max-w-[calc(100vw-2rem)] flex-col items-center space-y-4 overflow-auto px-4 py-2 sm:max-w-md"
            >
                <div
                    class="border-base-200 bg-warning text-warning-content flex items-center space-x-2 rounded-xl border p-2 shadow-sm"
                >
                    <icon class="text-5xl">warning</icon>
                    <p>
                        {{ 'BOOKINGS.RECURRING_CLASHES_MSG' | translate }}
                    </p>
                </div>
                <div
                    class="border-base-300 bg-base-100 max-h-48 w-full overflow-auto rounded-sm border"
                >
                    <table class="w-full text-sm">
                        <thead class="bg-base-200 sticky top-0">
                            <tr>
                                <th class="p-2 text-left">
                                    {{ 'FORM.DATE' | translate }}
                                </th>
                                <th class="p-2 text-left">
                                    {{ 'COMMON.TIME' | translate }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            @for (clash of clashes; track clash.booking_start) {
                                <tr class="border-base-300 border-t">
                                    <td class="p-2">
                                        {{
                                            clash.booking_start * 1000
                                                | date: 'EEE, MMM d, yyyy'
                                        }}
                                    </td>
                                    <td class="p-2">
                                        {{
                                            clash.booking_start * 1000
                                                | date: time_format()
                                        }}
                                        -
                                        {{
                                            clash.booking_end * 1000
                                                | date: time_format()
                                        }}
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
                <p class="text-base-content/70 text-center text-xs">
                    {{ 'BOOKINGS.RECURRING_CLASHES_CONFIRM' | translate }}
                </p>
            </main>
            <footer
                class="bg-base-200 sticky bottom-0 m-2 flex items-center justify-center space-x-2 rounded-sm border-none p-2"
            >
                <button
                    btn
                    ripple
                    class="inverse bg-base-100 flex-1"
                    appDialogClose
                >
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button btn ripple class="flex-1" (click)="onConfirm()">
                    {{ 'BOOKINGS.CONTINUE_BOOKING' | translate }}
                </button>
            </footer>
        </div>
    `,
      imports: [
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        TranslatePipe,
        DatePipe
      ]
    }]
  }], null, { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RecurringClashModalComponent, { className: "RecurringClashModalComponent", filePath: "libs/components/src/lib/recurring-clash-modal.component.ts", lineNumber: 128 });
})();

// libs/events/src/lib/calendar.fn.ts
function availabilityQuery(q) {
  return {
    period_start: q.period_start,
    period_end: q.period_end,
    calendars: q.calendars,
    zone_ids: q.zone_ids,
    system_ids: q.system_ids,
    features: q.features,
    capacity: q.capacity
  };
}
function toSpace(system) {
  return new Space(__spreadProps(__spreadValues({}, system), {
    zones: [...system.zones || []],
    features: [...system.features || []],
    images: [...system.images || []],
    camera_snapshot_urls: [...system.camera_snapshot_urls || []]
  }));
}
function toCalendar(item) {
  return new Calendar({
    id: item.id,
    resource: item.system ? toSpace(item.system) : void 0,
    availability: (item.availability || []).map((block) => ({
      date: block.starts_at * 1e3,
      duration: differenceInMinutes(block.ends_at * 1e3, block.starts_at * 1e3),
      status: block.status
    }))
  });
}
async function queryCalendars() {
  const list = await calendars_exports.query().then(orThrow);
  return list.map((c) => new Calendar(c));
}
async function queryCalendarAvailability(q, options = {}) {
  const list = await calendars_exports.availability(availabilityQuery(q), { signal: options.signal }).then(orThrow);
  return (list || []).map(toCalendar);
}
var calendarsToSpaces = (list, org) => list.filter((cal) => !!cal.resource).map((cal) => new Space(__spreadProps(__spreadValues({}, cal.resource), {
  level: org?.levelWithID(cal.resource.zones),
  availability: cal.availability
}))).filter((space) => space.bookable);
async function querySpaceFreeBusy(q, org, options = {}) {
  const list = await calendars_exports.freeBusy(availabilityQuery(q), { signal: options.signal }).then(orThrow);
  return calendarsToSpaces(list.map(toCalendar), org);
}

// libs/events/src/lib/calendar.service.ts
var CalendarService = class _CalendarService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._calendars = signal(
      [],
      ...ngDevMode ? [{ debugName: "_calendars" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._calendars_request = null;
    this.calendar_list = this._calendars.asReadonly();
    this.query = () => queryCalendars();
    this.freeBusy = (q) => querySpaceFreeBusy(q, this._org);
    this.availability = (q) => queryCalendarAvailability(q);
    this._waitForOrg();
  }
  async init() {
    if (this._settings.get("app.events.use_bookings"))
      return;
    this._initialised.next(true);
  }
  get calendars() {
    return this._calendars();
  }
  async loadCalendars() {
    if (this._calendars().length)
      return;
    this._calendars_request = this._calendars_request || queryCalendars().then((list) => this._calendars.set(list)).catch((error) => {
      log("CalendarService", "Failed to load calendars", error, "warn");
    }).finally(() => this._calendars_request = null);
    await this._calendars_request;
  }
  _waitForOrg() {
    const check = () => {
      if (this._org.initialised())
        return this.init();
      this.timeout("init", check, 100);
    };
    check();
  }
  static {
    this.\u0275fac = function CalendarService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CalendarService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CalendarService, factory: _CalendarService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CalendarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/events/src/lib/events.fn.ts
function toCalendarEvent(data) {
  return new CalendarEvent(data);
}
function eventBody(data) {
  return requestBody(PlaceCalendarEvent, new CalendarEvent(withAppVersion2(data)).toJSON());
}
function withAppVersion2(data) {
  return __spreadProps(__spreadValues({}, data), {
    extension_data: __spreadValues(__spreadValues({}, data.extension_data || {}), appDetails())
  });
}
async function createEvent(data) {
  const item = await events_exports.create({ body: eventBody(data) }).then(orThrow);
  return toCalendarEvent(item);
}
async function updateEvent(id, data, q = {}) {
  const item = await events_exports.update({
    id,
    calendar: q.calendar,
    system_id: q.system_id,
    notify_existing_attendees: q.notify_existing_attendees,
    body: eventBody(data)
  }).then(orThrow);
  return toCalendarEvent(item);
}
var saveEvent = async (data, q) => {
  const id = data.update_master ? data.recurring_event_id || data.id : data.id;
  delete data?.status;
  return id ? updateEvent(id, __spreadProps(__spreadValues({}, data), { id }), q) : createEvent(data);
};
function removeEvent(id, q = {}) {
  return events_exports.destroy({ id, calendar: q.calendar, system_id: q.system_id }).then(orThrow).then(() => void 0);
}
async function removeEventGuest(id, guest, q = {}) {
  await events_exports.deleteAttendee({
    id,
    email: guest.email,
    calendar: q.calendar,
    system_id: q.system_id
  }).then(orThrow);
  return new GuestUser();
}
async function querySpaceAvailability(id_list, start, duration, ignore, type, ignore_period = [0, 0], options = {}) {
  const end = addMinutes(start, duration).valueOf();
  const ignore_ids = [ignore ?? []].flat().filter((id) => id_list.includes(id));
  const [spaces, ignore_check] = await Promise.all([
    queryCalendarAvailability({
      system_ids: id_list.join(),
      period_start: getUnixTime(start),
      period_end: getUnixTime(end)
    }, options).catch(() => []),
    ignore_ids.length ? querySpaceFreeBusy({
      period_start: getUnixTime(start),
      period_end: getUnixTime(end),
      system_ids: ignore_ids.join()
    }, void 0, options) : Promise.resolve([])
  ]);
  const short_list = id_list.map((id) => !!spaces.find((s) => s.id === id || s.resource?.id === id));
  for (const space of ignore_check) {
    if (!id_list.includes(space.id))
      continue;
    const availability2 = space.availability.filter((i) => !(i.date === ignore_period[0] && i.duration === ignore_period[1]));
    short_list[id_list.indexOf(space.id)] = !availability2.find((i) => i.status !== "free");
  }
  return short_list;
}
function eventSpaceIds(event) {
  const ids = (event?.resources || []).map((_) => _.id).filter(Boolean);
  if (ids.length)
    return ids;
  const fallback = event?.system?.id || event?.id;
  return fallback ? [fallback] : [];
}
async function findEventClashes(event, q = {}) {
  try {
    const list = await events_exports.clashingAssets({
      return_available: q.return_available,
      include_clash_time: q.include_clash_time,
      body: requestBody(PlaceCalendarEvent, event.toJSON())
    }).then(orThrow);
    return q.include_clash_time ? list.map(toEventClash).filter((_) => !!_) : list.filter((_) => typeof _ === "string");
  } catch (_) {
    return [];
  }
}
function toEventClash(item) {
  if (!isJsonRecord(item))
    return null;
  const { system_id, event_start, event_end } = item;
  if (typeof system_id !== "string")
    return null;
  return {
    asset_id: system_id,
    booking_start: typeof event_start === "number" ? event_start : 0,
    booking_end: typeof event_end === "number" ? event_end : 0
  };
}

// libs/bookings/src/lib/booking-form.model.ts
function bookingAttachments(booking = new Booking()) {
  booking = booking || new Booking();
  const extension_data = booking.extension_data || {};
  return [
    ...extension_data.attachments || [],
    ...extension_data.p2_document_names || []
  ].filter((item) => !!item);
}
function bookingHostUser(booking = new Booking()) {
  if (!booking?.user_email)
    return currentUser();
  return new User({
    id: booking.user_id || "",
    email: booking.user_email,
    name: booking.user_name || booking.user_email
  });
}
function bookingFormValue(booking = new Booking()) {
  const extension_data = booking.extension_data || {};
  const visitor_name = booking.booking_type === "visitor" ? extension_data.visitor_name || booking.asset_name || "" : booking.asset_name || booking.description;
  return {
    id: booking.id || "",
    parent_id: booking.parent_id || "",
    event_id: booking.event_id || "",
    ical_uid: extension_data.ical_uid || "",
    date: booking.date ?? 0,
    date_end: booking.date_end ?? 0,
    all_day: booking.all_day ?? false,
    name: extension_data.name || booking.asset_name || "",
    duration: booking.duration ?? 0,
    booking_type: booking.booking_type,
    zones: booking.zones || [],
    title: booking.title || "",
    description: booking.description || "",
    booking_asset: {},
    resources: [],
    company: extension_data.company || "",
    asset_id: booking.asset_id || "",
    asset_name: visitor_name || "",
    assets: extension_data.assets || [],
    attendees: booking.attendees || [],
    map_id: extension_data.map_id || "",
    featured: extension_data.featured || false,
    user: bookingHostUser(booking),
    user_id: booking.user_id || "",
    group: booking.group ?? {},
    user_email: booking.user_email || "",
    user_name: booking.user_name || "",
    timezone: booking.timezone || "",
    booked_by: currentUser(),
    booked_by_id: booking.booked_by_id || "",
    booked_by_email: booking.booked_by_email || "",
    // Empty when no secondary resource is requested.
    secondary_resource: extension_data.other_asset_type || extension_data.secondary_resource || "",
    location: extension_data.location || "",
    attendance_type: extension_data.attendance_type || "ANY",
    phone: extension_data.phone || "",
    permission: booking.permission || "PRIVATE",
    images: booking.images || [],
    tags: booking?.tags || [],
    plate_number: extension_data.plate_number || "",
    vehicle_type: extension_data.vehicle_type || "car",
    request_type: extension_data.request_type || "standard",
    requires_manual_approval: extension_data.requires_manual_approval ?? false,
    space_restrictions: extension_data.space_restrictions ?? false,
    extra_space_restrictions: extension_data.extra_space_restrictions ?? [],
    approver_group: extension_data.approver_group || "",
    prefer_booked_location_first: extension_data.prefer_booked_location_first ?? false,
    pass_number: extension_data.pass_number || "",
    international: extension_data.international ?? false,
    visitor_internal_or_external: toVisitorInternalOrExternal(extension_data.visitor_internal_or_external),
    recurrence_custom: extension_data.recurrence_custom ?? false,
    recurrence_type: booking.recurrence_type || "none",
    recurrence_days: booking.recurrence_days ?? 0,
    recurrence_nth_of_month: booking.recurrence_nth_of_month ?? 0,
    recurrence_interval: booking.recurrence_interval ?? 0,
    recurrence_end: booking.recurrence_end ?? 0,
    recurrence_instances: extension_data.recurrence_instances ?? 0,
    notes: extension_data.notes || "",
    attachments: bookingAttachments(booking),
    update_master: false,
    self_registered: false,
    is_assgined: false
  };
}
function setBookingAsset(model2, resource2) {
  if (!resource2) {
    model2.update((m) => __spreadProps(__spreadValues({}, m), { asset_id: "" }));
    return;
  }
  model2.update((m) => __spreadProps(__spreadValues({}, m), {
    asset_id: resource2.id,
    asset_name: resource2.name,
    name: resource2.display_name || resource2.name || resource2.id,
    map_id: resource2.map_id || resource2.id,
    description: resource2.name,
    zones: resource2.zone ? [resource2.zone?.parent_id, resource2.zone?.id] : [],
    booking_asset: resource2
  }));
}
function generateBookingForm(booking = new Booking(), injector) {
  const started = booking.state === "started";
  const model2 = signal(
    bookingFormValue(booking),
    ...ngDevMode ? [{ debugName: "model" }] : (
      /* istanbul ignore next */
      []
    )
  );
  guardModelUndefinedWrites(model2, bookingFormValue(new Booking()));
  const require_plate_number = settingSignal("parking.require_plate_number", false);
  const require_space_restriction = settingSignal("parking.require_space_restriction", false);
  const space_restriction_options = settingSignal("parking.request_space_restrictions", []);
  const space_restriction_required = computed(
    () => !!require_space_restriction() && (space_restriction_options() || []).some((_) => !!_?.id),
    ...ngDevMode ? [{ debugName: "space_restriction_required" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const require_visitor_reason = settingSignal("visitors.reason_required", false);
  const lock_locker_times = settingSignal("lockers.disabled_date_select", false);
  const times_locked = computed(
    () => model2().booking_type === "locker" && !!lock_locker_times(),
    ...ngDevMode ? [{ debugName: "times_locked" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const booking_form = form(model2, (p) => {
    required(p.date);
    required(p.asset_id);
    email(p.asset_id, {
      when: ({ valueOf }) => valueOf(p.booking_type) === "visitor"
    });
    required(p.plate_number, {
      when: ({ valueOf }) => valueOf(p.booking_type) === "parking" && require_plate_number()
    });
    validate(p.plate_number, ({ value, valueOf }) => valueOf(p.booking_type) === "parking" && require_plate_number() && !`${value() || ""}`.trim() ? { kind: "required" } : void 0);
    required(p.title, {
      when: ({ valueOf }) => valueOf(p.booking_type) === "visitor" && require_visitor_reason()
    });
    validate(p.title, ({ value, valueOf }) => valueOf(p.booking_type) === "visitor" && require_visitor_reason() && !`${value() || ""}`.trim() ? { kind: "required" } : void 0);
    validate(p.space_restrictions, ({ value, valueOf }) => valueOf(p.booking_type) === "parking" && space_restriction_required() && !value() ? { kind: "required" } : void 0);
    validate(p.duration, ({ value, valueOf }) => {
      const date = valueOf(p.date);
      if (value() <= 0)
        return { kind: "duration" };
      return date && isAfter(Date.now(), addMinutes(date, value())) ? { kind: "duration" } : void 0;
    });
    disabled(p.date, ({ value }) => {
      if (started || times_locked())
        return true;
      return value() < Date.now() && !!untracked(model2).id;
    });
    disabled(p.duration, () => times_locked());
  }, { injector });
  onFieldChange(model2, (v) => v.user, (user) => {
    if (!user)
      return;
    model2.update((m) => __spreadProps(__spreadValues({}, m), {
      user,
      user_id: user?.id ?? "",
      user_email: user?.email ?? "",
      user_name: user?.name ?? ""
    }));
  }, injector);
  onFieldChange(model2, (v) => v.resources, (resources) => {
    if (untracked(model2).booking_type === "visitor")
      return;
    setBookingAsset(model2, (resources || [])[0]);
  }, injector);
  current_user.subscribe((user) => {
    if (!user)
      return;
    model2.update((m) => __spreadProps(__spreadValues({}, m), {
      booked_by: user,
      booked_by_id: user?.id,
      booked_by_email: user?.email
    }));
  });
  const time_sync = setupFormTimeSync(model2, {}, injector);
  booking_form._time_sync = time_sync;
  model2._time_sync = time_sync;
  return { model: model2, form: booking_form, time_sync };
}

// libs/bookings/src/lib/booking-form.payload.ts
var BOOKING_MODEL_KEYS = new Set(Object.keys(new Booking()));
var BOOKING_FORM_KEYS = new Set(Object.keys(bookingFormValue(new Booking())));
var BOOKING_EXTENSION_FIELD_BLACKLIST = /* @__PURE__ */ new Set([
  "resources",
  "assets",
  "level"
]);
function formExtensionData(data = {}) {
  const extra = {};
  for (const key in data) {
    if (BOOKING_FORM_KEYS.has(key) && !BOOKING_MODEL_KEYS.has(key) && !BOOKING_EXTENSION_FIELD_BLACKLIST.has(key)) {
      extra[key] = data[key];
    }
  }
  return extra;
}
function formBookingData(value) {
  const data = {};
  for (const key in value) {
    if (key === "extension_data") {
      data.extension_data = formExtensionData(value.extension_data);
    } else if (
      // `asset_ids` is spread into the form model from the booking being
      // edited and never updated when `asset_id` changes, so sending it
      // back would overwrite the new resource with the old one. The
      // `Booking` constructor rebuilds it from `asset_id`.
      key !== "asset_ids" && !BOOKING_EXTENSION_FIELD_BLACKLIST.has(key) && (BOOKING_FORM_KEYS.has(key) || BOOKING_MODEL_KEYS.has(key))
    ) {
      data[key] = value[key];
    }
  }
  return data;
}
function buildBookingExtensionData(value, group_members) {
  const type = value.booking_type;
  return __spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadProps(__spreadValues(__spreadValues({}, formExtensionData(value.extension_data)), value.extension_data?.payment_id ? { payment_id: value.extension_data.payment_id } : {}), {
    // `group` is a getter on `Booking`, so the constructor skips the
    // top-level form value — it has to be set into `extension_data` here.
    group: value.group,
    // `assets` is ignored by the constructor's auto-copy, so map it here.
    assets: value.assets.map((_) => _.toJSON())
  }), type === "desk" ? {
    assigned_asset_id: value.asset_id,
    assigned_asset_name: value.asset_name || value.asset_id
  } : {}), type === "visitor" ? {
    international: !!value.international,
    visitor_internal_or_external: toVisitorInternalOrExternal(value.visitor_internal_or_external),
    visitor_name: value.asset_name || value.asset_id || ""
  } : {}), type === "parking" ? {
    requires_manual_approval: !!value.requires_manual_approval,
    user_groups: [
      ...value.user && value.user.email?.toLowerCase() !== currentUser()?.email?.toLowerCase() ? value.user.groups || [] : currentUser()?.groups || []
    ]
  } : {}), group_members.length ? { group_members } : {}), {
    department: value.user?.department || currentUser()?.department
  });
}
function bookingSaveQuery(value, booking) {
  const { event_id, parent_id } = value;
  const q = event_id ? { ical_uid: value.ical_uid, event_id } : parent_id ? { booking_id: parent_id } : {};
  if (booking.instance && !value.update_master) {
    q.instance = true;
    q.start_time = booking.booking_start;
  }
  return q;
}

// libs/bookings/src/lib/booking-group.utilities.ts
function isGroupBooking(booking) {
  return !!booking?.parent_id || !!booking?.group || !!booking?.extension_data?.group_members?.length;
}
function groupName(existing) {
  return existing || `grp-${randomString(24)}`;
}
function visitorMemberPatch(member, base_form, opts) {
  const member_name = member.name || member.email;
  return __spreadProps(__spreadValues({}, base_form), {
    id: opts.id,
    parent_id: opts.parent_id,
    group: opts.group_name,
    asset_id: member.email,
    asset_name: member_name,
    international: member.international || !!member.extension_data?.international,
    visitor_internal_or_external: toVisitorInternalOrExternal(member.extension_data?.visitor_internal_or_external),
    company: member.company || member.organisation,
    phone: member.phone,
    zones: unique([
      ...opts.org_zones || [],
      ...base_form.zones?.length ? base_form.zones : opts.existing_zones?.length ? opts.existing_zones : opts.fallback_zones || []
    ].filter((_) => _)),
    assets: [],
    attendees: [
      new User({
        name: member_name,
        email: member.email,
        organisation: member.company || member.organisation,
        phone: member.phone
      })
    ]
  });
}
function mapGroupMembers(type, members = []) {
  const user_list = unique(type === "visitor" ? members || [] : [currentUser(), ...members || []], "email");
  return user_list.filter((member) => !!member?.email).map((member) => ({
    id: member.id || "",
    name: member.name || member.email,
    email: member.email,
    company: member.company || member.organisation || "",
    phone: member.phone || "",
    international: !!member.international || !!member.extension_data?.international,
    visitor_internal_or_external: toVisitorInternalOrExternal(member.extension_data?.visitor_internal_or_external)
  }));
}
function mapGroupMembersFromBookings(bookings = [], is_visitor = false) {
  return unique(bookings.map((booking) => {
    const group_member = (booking.extension_data?.group_members || []).find((member) => member?.email === booking.asset_id);
    return is_visitor ? new User({
      name: group_member?.name || booking.extension_data?.visitor_name || booking.asset_name || booking.asset_id,
      email: booking.asset_id,
      organisation: group_member?.company || booking.extension_data?.company,
      phone: group_member?.phone || booking.extension_data?.phone,
      extension_data: {
        international: !!(group_member?.international || booking.extension_data?.international),
        visitor_internal_or_external: group_member?.visitor_internal_or_external === "external" ? "external" : toVisitorInternalOrExternal(booking.extension_data?.visitor_internal_or_external)
      }
    }) : new User({
      id: booking.user_id,
      name: booking.user_name || booking.user_email,
      email: booking.user_email,
      organisation: booking.extension_data?.company,
      phone: booking.extension_data?.phone
    });
  }).filter((member) => !!member?.email), "email");
}
function mapGroupMembersFromExtension(members = [], is_visitor = false) {
  return unique((members || []).filter((member) => !!member?.email).map((member) => new User({
    id: member.id || "",
    name: member.name || member.email,
    email: member.email,
    organisation: member.company || member.organisation || "",
    phone: member.phone || "",
    extension_data: __spreadValues(__spreadProps(__spreadValues({}, member.extension_data || {}), {
      international: !!member.international
    }), is_visitor ? {
      visitor_internal_or_external: toVisitorInternalOrExternal(member.visitor_internal_or_external)
    } : {}),
    international: is_visitor ? !!member.international : false
  })), "email");
}
function matchGroupSiblings(existing_siblings, members, is_visitor) {
  const keyOf = (booking) => is_visitor ? booking.asset_id : booking.user_email;
  const sibling_map = {};
  for (const booking of existing_siblings) {
    const key = keyOf(booking);
    if (key)
      sibling_map[key] = booking;
  }
  const member_keys = new Set(members.map((m) => m.email));
  const to_delete = existing_siblings.filter((booking) => {
    const key = keyOf(booking);
    return key && !member_keys.has(key);
  });
  return { sibling_map, to_delete };
}
async function rollbackGroupBookings(booking_ids) {
  const rollback_errors = (await Promise.allSettled(booking_ids.map((id) => removeBooking(id)))).filter((_) => _.status === "rejected");
  if (rollback_errors.length) {
    console.error("Failed to rollback group bookings", rollback_errors);
  }
}

// libs/events/src/lib/calendar-links.ts
function formatUTC(date) {
  const utc_date = localToTimezone(date, "UTC");
  return `${format(utc_date, "yyyyMMdd")}T${format(utc_date, "HHmmss")}Z`;
}
function formatAllDay(date) {
  return `${format(date, "yyyyMMdd")}`;
}
function escapeText(text) {
  return (text || "").replace(/\\|;|,|\n/g, (match) => {
    switch (match) {
      case "\\":
        return "\\\\";
      case ";":
        return "\\;";
      case ",":
        return "\\,";
      case "\n":
        return "\\n";
      default:
        return match;
    }
  });
}
function generateCalendarFileLink(event) {
  if (!event)
    return "data:text/calendar;charset=utf8,";
  const chunks = [];
  const description = escapeText(`${event.body || ""}${event.id ? "\n\n[ID|" + event.id + "]" : ""}`);
  const location2 = escapeText(`${event.location}`);
  chunks.push(["BEGIN", "VCALENDAR"]);
  chunks.push(["VERSION", "2.0"]);
  chunks.push(["BEGIN", "VEVENT"]);
  chunks.push(["UID", `${event.id || "uid-" + Date.now()}`]);
  chunks.push(["DTSTAMP", formatUTC(/* @__PURE__ */ new Date())]);
  if (event.meeting_url) {
    chunks.push(["URL", `${event.meeting_url}`]);
  }
  if (event.all_day) {
    chunks.push(["DTSTART;VALUE=DATE", formatAllDay(event.date)]);
    chunks.push(["DTEND;VALUE=DATE", formatAllDay(addDays(event.date, 1))]);
  } else {
    chunks.push(["DTSTART", formatUTC(event.date)]);
    chunks.push([
      "DTEND",
      formatUTC(addMinutes(event.date, event.duration || 60))
    ]);
  }
  chunks.push(["SUMMARY", escapeText(event.title)]);
  chunks.push(["DESCRIPTION", description]);
  chunks.push(["LOCATION", location2]);
  const hostEmail = event.host || event.user_email || `no-reply@place.tech`;
  const hostName = event.organiser?.name || hostEmail.split("@")[0] || "Staff";
  chunks.push([
    "ORGANIZER",
    `CN=${escapeText(hostName)}:mailto:${hostEmail}`
  ]);
  chunks.push(["END", "VEVENT"]);
  chunks.push(["END", "VCALENDAR"]);
  const content = chunks.map(([key, value]) => `${key}:${value}`).join("\r\n");
  const url_data = encodeURIComponent(content);
  return `data:text/calendar;charset=utf8,${url_data}`;
}
function generateGoogleCalendarLink(event) {
  const fmt = event.all_day ? formatAllDay : formatUTC;
  const details = {
    action: "TEMPLATE",
    text: event.title,
    details: `${event.body || ""}${event.id ? "\n\n[ID|" + event.id + "]" : ""}`,
    location: event.location,
    trp: false,
    dates: `${fmt(event.date)}/${fmt(addMinutes(event.date, event.duration ?? 60))}`
  };
  const emails = (event.attendees || []).map((_) => _.email || _);
  const resources = ((event.resources?.length ? event.resources : null) || [event.system]).map((_) => _?.email || _);
  if (emails.length || resources.length)
    details.add = unique([...emails, ...resources]).filter((_) => !!_).join(",");
  return `https://calendar.google.com/calendar/render?${toQueryString(details)}`;
}
function dateToISO(date) {
  return `${format(date, "yyyy-MM-dd")}T${format(date, "HH:mm:ss")}`;
}
function generateMicrosoftCalendarLink(event, type = "office", _status = "free") {
  if (!event.date)
    event.date = Date.now();
  const data = {
    // path: '/calendar/deeplink/compose',
    // rru: 'addevent',
    startdt: dateToISO(event.date),
    enddt: dateToISO(addMinutes(event.date, event.duration ?? 60)),
    subject: event.title,
    body: `${event.body || ""}${event.id ? "\n\n\n[ID|" + event.id + "]" : ""}`,
    location: event.location,
    allday: event.all_day ?? false
    // availability: status,
    // freebusy: status,
  };
  if (event.all_day)
    delete data.enddt;
  const emails = (event.attendees || []).map((_) => _.email || _);
  const resources = ((event.resources?.length ? event.resources : null) || [event.system]).map((_) => _?.email || _);
  if (emails.length || resources.length)
    data.to = unique([...emails, ...resources]).filter((_) => !!_).join(",");
  return type === "office" ? `https://outlook.office.com/calendar/deeplink/compose?${toQueryString(data)}` : `https://outlook.live.com/calendar/deeplink/compose?${toQueryString(data)}`;
}

// libs/bookings/src/lib/booking-link-modal.component.ts
var BookingLinkModalComponent = class _BookingLinkModalComponent {
  constructor() {
    this._event = inject(DIALOG_DATA);
    this.outlook_link = generateMicrosoftCalendarLink(this._event);
    this.google_link = generateGoogleCalendarLink(this._event);
    this.ical_link = generateCalendarFileLink(this._event);
  }
  static {
    this.\u0275fac = function BookingLinkModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BookingLinkModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookingLinkModalComponent, selectors: [["booking-link-modal"]], decls: 25, vars: 21, consts: [[1, "w-full", "p-4", "pb-2"], [1, "relative", "flex", "flex-col", "items-center", "space-y-4", "p-4"], ["btn", "", "ripple", "", "target", "_blank", "rel", "noopener noreferer", 1, "inverse", "flex", "w-64", "items-center", "space-x-2", "rounded-sm", "p-2", "pr-4", 3, "href"], ["src", "assets/icons/outlook.svg", 1, "w-6"], ["src", "assets/icons/gcal.svg", 1, "w-6"], [1, "text-xl"], ["icon", "", "ripple", "", "appDialogClose", "", 1, "absolute", "top-2", "right-0"]], template: function BookingLinkModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275text(1);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 1)(4, "a", 2);
        \u0275\u0275element(5, "img", 3);
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "a", 2);
        \u0275\u0275element(10, "img", 4);
        \u0275\u0275elementStart(11, "span");
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "a", 2);
        \u0275\u0275pipe(15, "safe");
        \u0275\u0275elementStart(16, "icon", 5);
        \u0275\u0275text(17, "download");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "span");
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(21, "button", 6);
        \u0275\u0275pipe(22, "translate");
        \u0275\u0275elementStart(23, "icon");
        \u0275\u0275text(24, "close");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 8, "BOOKING.LINK_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("href", ctx.outlook_link, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, "BOOKING.LINK_OUTLOOK"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", ctx.google_link, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 12, "BOOKING.LINK_GOOGLE"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", \u0275\u0275pipeBind2(15, 14, ctx.ical_link, "url"), \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 17, "BOOKING.LINK_ICAL"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(22, 19, "COMMON.CLOSE"));
      }
    }, dependencies: [IconComponent, DialogCloseDirective, TranslatePipe, SafePipe], styles: ["\n[_nghost-%COMP%] {\n  position: relative;\n}\n/*# sourceMappingURL=booking-link-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookingLinkModalComponent, [{
    type: Component,
    args: [{ selector: "booking-link-modal", template: `
        <div class="w-full p-4 pb-2">
            {{ 'BOOKING.LINK_HEADER' | translate }}
        </div>
        <div class="relative flex flex-col items-center space-y-4 p-4">
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="outlook_link"
                target="_blank"
                rel="noopener noreferer"
            >
                <img src="assets/icons/outlook.svg" class="w-6" />
                <span>{{ 'BOOKING.LINK_OUTLOOK' | translate }}</span>
            </a>
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="google_link"
                target="_blank"
                rel="noopener noreferer"
            >
                <img src="assets/icons/gcal.svg" class="w-6" />
                <span>{{ 'BOOKING.LINK_GOOGLE' | translate }}</span>
            </a>
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="ical_link | safe: 'url'"
                target="_blank"
                rel="noopener noreferer"
            >
                <icon class="text-xl">download</icon>
                <span>{{ 'BOOKING.LINK_ICAL' | translate }}</span>
            </a>
        </div>
        <button
            [attr.aria-label]="'COMMON.CLOSE' | translate"
            icon
            ripple
            appDialogClose
            class="absolute top-2 right-0"
        >
            <icon>close</icon>
        </button>
    `, imports: [IconComponent, TranslatePipe, DialogCloseDirective, SafePipe], styles: ["/* angular:styles/component:css;726748c2414197d0b1210ead97f5552a150ccdc9b0475e0053e8ed5e76b597ad;/home/runner/work/user-interfaces/user-interfaces/libs/bookings/src/lib/booking-link-modal.component.ts */\n:host {\n  position: relative;\n}\n/*# sourceMappingURL=booking-link-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookingLinkModalComponent, { className: "BookingLinkModalComponent", filePath: "libs/bookings/src/lib/booking-link-modal.component.ts", lineNumber: 75 });
})();

// libs/assets/src/lib/desk-assets.fn.ts
var DESK_CATEGORY_NAME = "_DESKS_";
var DESK_TYPE_NAME = "_DESKS_";
function resolveDeskTypeId() {
  return resolveHiddenAssetTypeId(DESK_CATEGORY_NAME, DESK_TYPE_NAME);
}
async function queryDeskAssets(zone_id, options = {}) {
  return queryDeskAssetsForZones([zone_id], options);
}
async function queryDeskAssetsForZones(zone_ids, options = {}) {
  if (!zone_ids.length)
    return [];
  return queryTypeAssetsForZones(await resolveDeskTypeId(), zone_ids, options);
}
async function queryDeskAssetsInZone(zone_id, options = {}) {
  if (!zone_id)
    return [];
  return queryTypeAssetsInZone(await resolveDeskTypeId(), zone_id, options);
}
function findDeskByLegacyId(desks, id) {
  if (!id)
    return void 0;
  return desks.find((desk) => desk.id === id) || desks.find((desk) => desk.place_id === id) || desks.find((desk) => desk.map_id === id);
}
function deskZone(zone) {
  const result = parseResponse(Zone, zone, { missing_fields: "zero" });
  if (result.ok === false)
    throw new Error(`Invalid desk zone ${zone.id}`);
  return result.value;
}
function deskFromAsset(asset, zone) {
  const security = asset.security_system_groups?.[0] || "";
  return new Desk(__spreadProps(__spreadValues(__spreadValues(__spreadValues({}, jsonRecord(asset.other_data)), jsonRecord(asset.client_ids)), asset), {
    name: asset.identifier || asset.name,
    map_id: asset.map_id || asset.id,
    zone: deskZone(zone || { id: asset.zone_id }),
    groups: [...asset.place_groups || []],
    features: [...asset.features || []],
    images: [...asset.images || []],
    security
  }));
}

// libs/bookings/src/lib/booking-resource.loaders.ts
var _in_flight = /* @__PURE__ */ new Map();
function shareInFlight(key, load) {
  const scoped_key = `${isMock() ? "mock" : "live"}|${key}`;
  const existing = _in_flight.get(scoped_key);
  if (existing)
    return existing;
  const request = load().finally(() => _in_flight.delete(scoped_key));
  _in_flight.set(scoped_key, request);
  return request;
}
function childMetadata(zone_id, name) {
  return shareInFlight(`metadata|${zone_id}|${name}`, () => metadata_exports.childrenMetadata({ id: zone_id, name }).then(orThrow));
}
function deskAssets(zone_id) {
  return shareInFlight(`desk-assets|${zone_id}`, () => queryDeskAssetsInZone(zone_id));
}
async function loadParkingResources(org, use_region, options = {}) {
  const levels = (use_region ? org.levelsForRegion() : org.levelsForBuilding()).filter((_) => _.tags.includes("parking"));
  const spaces = await queryParkingSpacesForZones(levels.map((l) => l.id), options);
  return spaces.map((s) => __spreadProps(__spreadValues({}, s), {
    id: s.id || s.map_id,
    name: s.name || "",
    bookable: !!s.bookable,
    groups: [...s.place_groups || []],
    features: [...s.features || []],
    images: [...s.images || []],
    zone: org.levelWithID([s.zone_id])
  }));
}
async function loadDeskResources(org, use_region) {
  const zone_id = use_region ? org.building?.parent_id : org.building?.id;
  if (!zone_id)
    return [];
  const assets = await deskAssets(zone_id);
  return assets.map((asset) => deskFromAsset(asset, org.levelWithID([asset.zone_id])));
}
async function loadMetadataResources(org, type, use_region) {
  const map_metadata = (_) => (_?.metadata[type]?.details instanceof Array ? _.metadata[type].details : []).map((d) => __spreadProps(__spreadValues({}, d), {
    id: d.id || d.map_id,
    zone: _.zone
  }));
  const id = use_region ? org.building?.parent_id : org.building?.id;
  if (!id)
    return [];
  if (use_region) {
    const buildings = org.buildings.filter((_) => _.parent_id === id);
    const lists = await Promise.all(buildings.map((_) => childMetadata(_.id, type).then((data2) => flatten(data2.map(map_metadata)))));
    return flatten(lists);
  }
  const data = await childMetadata(id, type);
  return flatten(data.map(map_metadata));
}
function assignedDeskBuilding(org, user_email, use_assets) {
  const buildings = org.building_list() || [];
  const email2 = user_email?.toLowerCase();
  if (!buildings.length || !email2)
    return Promise.resolve(null);
  const building_ids = buildings.map((building) => building.id);
  const key = `assigned-desk|${use_assets}|${email2}|${building_ids.join(",")}`;
  return shareInFlight(key, async () => {
    if (use_assets) {
      const lists = await Promise.all(building_ids.map((id) => deskAssets(id).catch(() => [])));
      const index2 = lists.findIndex((desks) => desks.some((item) => item.assigned_to?.toLowerCase() === email2));
      return index2 >= 0 ? building_ids[index2] : null;
    }
    const map_metadata = (meta) => (meta?.metadata?.desks?.details instanceof Array ? meta.metadata.desks.details : []).map((desk) => new Desk(__spreadProps(__spreadValues({}, desk), { zone: meta.zone })));
    const desk_lists = await Promise.all(building_ids.map((id) => childMetadata(id, "desks").then((data) => flatten(data.map(map_metadata))).catch(() => [])));
    const index = desk_lists.findIndex((list) => list.some((desk) => desk.assigned_to?.toLowerCase() === email2));
    return index >= 0 ? building_ids[index] : null;
  });
}
async function hasAssignedDesk(org, user_email, use_assets) {
  return !!await assignedDeskBuilding(org, user_email, use_assets);
}

// libs/assets/src/lib/locker-assets.fn.ts
var LOCKER_CATEGORY_NAME = "_LOCKERS_";
var LOCKER_BANK_TYPE_NAME = "_LOCKER_BANKS_";
var LOCKER_TYPE_NAME = "_LOCKERS_";
function resolveLockerBankTypeId() {
  return resolveHiddenAssetTypeId(LOCKER_CATEGORY_NAME, LOCKER_BANK_TYPE_NAME);
}
function resolveLockerTypeId() {
  return resolveHiddenAssetTypeId(LOCKER_CATEGORY_NAME, LOCKER_TYPE_NAME);
}
async function queryLockerBankAssetsForZones(zone_ids, options = {}) {
  if (!zone_ids?.length)
    return [];
  return queryTypeAssetsForZones(await resolveLockerBankTypeId(), zone_ids, options);
}
async function queryLockerAssetsForZones(zone_ids, options = {}) {
  if (!zone_ids?.length)
    return [];
  return queryTypeAssetsForZones(await resolveLockerTypeId(), zone_ids, options);
}

// libs/bookings/src/lib/booking.utilities.ts
function parseJsonText(value) {
  if (typeof value !== "string")
    return value ?? null;
  if (!value)
    return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
function parseStringList(value, fallback = []) {
  const list = parseJsonText(value);
  return Array.isArray(list) ? list.filter((_) => typeof _ === "string") : fallback;
}
function parseNumberPair(value, fallback) {
  const list = parseJsonText(value);
  if (!Array.isArray(list) || list.length < 2)
    return fallback;
  const [first2, second] = list;
  return typeof first2 === "number" && typeof second === "number" ? [first2, second] : fallback;
}
var PARKING_BLOCKOUT_TYPE = "blockout";
function isParkingBlockout(booking) {
  return booking?.extension_data?.request_type === PARKING_BLOCKOUT_TYPE;
}
function lockerBankFromAsset(asset) {
  const data = jsonRecord(asset.other_data);
  return {
    id: asset.id,
    map_id: asset.map_id || jsonText(data.map_id),
    level_id: asset.zone_id,
    name: asset.identifier || jsonText(data.name),
    height: Number(data.height) || 3,
    notes: asset.notes || "",
    zones: [...asset.zones || [asset.zone_id].filter((_) => _)],
    tags: parseStringList(data.tags),
    images: parseStringList(data.images),
    lockers: []
  };
}
function lockerFromAsset(asset, banks) {
  const data = jsonRecord(asset.other_data);
  const bank_id = asset.parent_id || "";
  const bank = banks.find((_) => _.id === bank_id);
  return {
    id: asset.id,
    bank_id,
    map_id: asset.map_id || jsonText(data.map_id),
    assigned_to: asset.assigned_to || jsonText(data.assigned_to),
    assigned_name: asset.assigned_name || jsonText(data.assigned_name),
    name: asset.identifier || jsonText(data.name),
    accessible: data.accessible === "true",
    bookable: asset.bookable !== false,
    position: parseNumberPair(data.position, [0, 0]),
    size: parseNumberPair(data.size, [1, 1]),
    bank,
    zone: bank?.zone,
    features: asset.features ? [...asset.features] : parseStringList(data.features)
  };
}
async function findNearbyFeature(map_url, centered_at, desk_ids = []) {
  const details = await getMapDetails(map_url);
  const centerOf = (id) => {
    const bounds = details.element_bounds.get(id);
    return bounds ? { x: bounds.x + bounds.w / 2, y: bounds.y + bounds.h / 2 } : null;
  };
  const point = (typeof centered_at === "string" ? centerOf(centered_at) : centered_at) || { x: 0.5, y: 0.5 };
  let dist = 10;
  let closest = "";
  for (const desk of desk_ids) {
    const { x, y } = centerOf(desk) || { x: 2, y: 2 };
    const d = Math.sqrt((x - point.x) * (x - point.x) + (y - point.y) * (y - point.y));
    if (d < dist) {
      dist = d;
      closest = desk;
    }
  }
  return closest;
}
function newBookingFromCalendarEvent(event) {
  const date = event.date || event.event_start * 1e3;
  const duration = event.duration ?? (event.event_end - event.event_start) / 60;
  const recurrence = event.recurrence?.pattern ? toBookingRecurrence(fromEventRecurrence(event.recurrence), date) : {};
  const rooms = [event.system, ...event.resources || []].filter((_) => !!_?.id);
  const { system_id } = event;
  const asset_ids = unique([...rooms.map((_) => _.id), system_id].filter((_) => !!_));
  return new Booking(__spreadProps(__spreadValues({
    id: event.id,
    user_id: event.organiser?.id || event.host,
    user_email: event.host,
    user_name: event.organiser?.name || event.host,
    // An empty title uses the booking type default.
    title: event.title || void 0,
    date,
    duration,
    all_day: event.all_day,
    timezone: event.timezone,
    asset_id: asset_ids[0],
    asset_ids,
    asset_name: event.system?.display_name || event.system?.name,
    zones: unique(rooms.flatMap((_) => _.zones || [])),
    booking_type: "room",
    approved: event.status === "approved"
  }, recurrence), {
    extension_data: __spreadValues({}, event)
  }));
}
async function loadLockerBanksForScope(org, scope_id, options = {}) {
  if (!scope_id)
    return [];
  const assets = await queryLockerBankAssetsForZones([scope_id], options).catch(() => []);
  const banks = assets.map(lockerBankFromAsset);
  for (const bank of banks) {
    bank.zone = org.levelWithID(bank.zones || []);
  }
  return banks;
}
async function loadLockersForScope(org, scope_id, banks, options = {}) {
  if (!scope_id)
    return [];
  const assets = await queryLockerAssetsForZones([scope_id], options).catch(() => []);
  const lockers = assets.map((_) => lockerFromAsset(_, banks));
  for (const bank of banks) {
    const parent = __spreadProps(__spreadValues({}, bank), { lockers: [] });
    bank.lockers = lockers.filter((_) => _.bank_id === bank.id).map((_) => __spreadProps(__spreadValues({}, _), { bank: parent }));
  }
  return lockers.filter((_) => _.bank);
}
async function loadLockerResources(org, scope_id, options = {}) {
  const banks = await loadLockerBanksForScope(org, scope_id, options);
  if (options.signal?.aborted)
    return [];
  return loadLockersForScope(org, scope_id, banks, options);
}

// libs/bookings/src/lib/booking-resource.utilities.ts
function resourceMatches(resource2, id) {
  if (!resource2 || !id)
    return false;
  return resource2.id === id || resource2.map_id === id;
}
function findResourceById(resources, id) {
  return (resources || []).find((_) => resourceMatches(_, id));
}
function resourceReserved(resource2, reserved_ids) {
  return !!(resource2 && (resource2.id && reserved_ids.has(resource2.id) || resource2.map_id && reserved_ids.has(resource2.map_id)));
}
function reserveResource(resource2, reserved_ids) {
  if (!resource2)
    return;
  if (resource2.id)
    reserved_ids.add(resource2.id);
  if (resource2.map_id)
    reserved_ids.add(resource2.map_id);
}
async function nearbyResources(map_url, id, resources, count, reserved_ids = /* @__PURE__ */ new Set()) {
  const nearby_resources = [];
  let asset_list = resources.filter((_) => !resourceReserved(_, reserved_ids) && !resourceMatches(_, id));
  for (let i = 0; i < count; i++) {
    const item = await findNearbyFeature(map_url, id, asset_list.map((_) => _.map_id || _.id));
    if (item) {
      const resource2 = resources.find((_) => resourceMatches(_, item));
      if (!resource2 || resourceReserved(resource2, reserved_ids)) {
        asset_list = asset_list.filter((_) => !resourceMatches(_, item));
        continue;
      }
      nearby_resources.push(resource2);
      reserveResource(resource2, reserved_ids);
      asset_list = asset_list.filter((_) => !resourceMatches(_, item));
    }
  }
  return nearby_resources;
}
function preferredAllocationPool(available, user_groups) {
  if (!user_groups.length)
    return available;
  const tagMatch = (asset) => !!asset.tags?.some((tag) => user_groups.includes(tag));
  const homebaseMatch = (asset) => !!asset.homebase && user_groups.includes(asset.homebase);
  const tag_matched = available.filter(tagMatch);
  const homebase_matched = available.filter(homebaseMatch);
  const both_matched = tag_matched.filter(homebaseMatch);
  if (both_matched.length)
    return both_matched;
  if (homebase_matched.length)
    return homebase_matched;
  if (tag_matched.length)
    return tag_matched;
  return available;
}
function pickAutoAllocatedResource(available) {
  const zone_map = {};
  for (const asset of available) {
    const zone_id = asset.zone?.id || "unknown";
    if (!zone_map[zone_id])
      zone_map[zone_id] = [];
    zone_map[zone_id].push(asset);
  }
  let best_zone_id = "";
  let best_count = 0;
  for (const zone_id in zone_map) {
    if (zone_map[zone_id].length > best_count) {
      best_count = zone_map[zone_id].length;
      best_zone_id = zone_id;
    }
  }
  const candidates = zone_map[best_zone_id];
  return candidates[Math.floor(Math.random() * candidates.length)];
}

// libs/bookings/src/lib/desk-questions-modal.component.ts
var _forTrack03 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.value;
function DeskQuestionsModalComponent_Conditional_0_For_5_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 11)(1, "input", 12);
    \u0275\u0275listener("change", function DeskQuestionsModalComponent_Conditional_0_For_5_For_7_Template_input_change_1_listener() {
      const answer_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const question_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.setAnswer(question_r4.id, answer_r3.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const answer_r3 = ctx.$implicit;
    const question_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("name", question_r4.id)("checked", ctx_r4.model()[question_r4.id] === answer_r3.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", answer_r3.label, " ");
  }
}
function DeskQuestionsModalComponent_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 10);
    \u0275\u0275repeaterCreate(6, DeskQuestionsModalComponent_Conditional_0_For_5_For_7_Template, 3, 3, "label", 11, _forTrack12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const question_r4 = ctx.$implicit;
    const \u0275$index_9_r6 = ctx.$index;
    const \u0275$count_9_r7 = ctx.$count;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("mb-4", !(\u0275$index_9_r6 === \u0275$count_9_r7 - 1));
    \u0275\u0275advance();
    \u0275\u0275property("id", "question-" + question_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", question_r4.text);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-labelledby", "question-" + question_r4.id);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.answers);
  }
}
function DeskQuestionsModalComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "h2", 2);
    \u0275\u0275text(2, "COVID-19 Questionnaire");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "main", 3);
    \u0275\u0275repeaterCreate(4, DeskQuestionsModalComponent_Conditional_0_For_5_Template, 8, 5, "div", 4, _forTrack03);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "footer", 5)(7, "button", 6);
    \u0275\u0275listener("click", function DeskQuestionsModalComponent_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.submit());
    });
    \u0275\u0275text(8, "Submit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 7)(10, "icon");
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r4.questions);
  }
}
function DeskQuestionsModalComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1)(1, "p", 3);
    \u0275\u0275text(2, " Your request to work from the office has been rejected based on your response to the compulsory Covid-19 questions. Please feel free to submit a new request when circumstances change in a way that changes your answer to the questions. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 7)(4, "icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
  }
}
var DeskQuestionsModalComponent = class _DeskQuestionsModalComponent {
  constructor() {
    this.event = new EventEmitter();
    this.model = signal(
      {
        travelled: false,
        unwell: false,
        contact: false
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model);
    this.questions = [
      {
        id: "travelled",
        text: "Have you travelled overseas within the last 14 days?"
      },
      {
        id: "unwell",
        text: "Are you unwell or experiencing any cold or flu-like symptoms?"
      },
      {
        id: "contact",
        text: "Have you had contact with anyone with suspected COVID-19?"
      }
    ];
    this.answers = [
      { value: true, label: "Yes" },
      { value: false, label: "No" }
    ];
    this.failure = signal(
      false,
      ...ngDevMode ? [{ debugName: "failure" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Set the answer of one question */
  setAnswer(id, value) {
    this.model.update((m) => __spreadProps(__spreadValues({}, m), { [id]: value }));
  }
  submit() {
    this.form().markAsTouched();
    if (Object.values(this.model()).find((value) => value === true)) {
      this.failure.set(true);
      return;
    }
    this.event.emit({ reason: "done" });
  }
  static {
    this.\u0275fac = function DeskQuestionsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DeskQuestionsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeskQuestionsModalComponent, selectors: [["desk-question-modal"]], outputs: { event: "event" }, decls: 2, vars: 1, consts: [[1, "relative"], ["failure", "", 1, "relative", "pt-8"], [1, "p-4", "text-xl"], [1, "p-4"], [1, "flex", "flex-col", 3, "mb-4"], [1, "flex", "items-center", "justify-center", "p-2"], ["btn", "", "ripple", "", 3, "click"], ["aria-label", "Close", "close", "", "icon", "", "ripple", "", "appDialogClose", ""], [1, "flex", "flex-col"], [3, "id"], ["role", "radiogroup", 1, "flex", "gap-4"], [1, "flex", "items-center", "gap-2"], ["type", "radio", 3, "change", "name", "checked"]], template: function DeskQuestionsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, DeskQuestionsModalComponent_Conditional_0_Template, 12, 0, "div", 0)(1, DeskQuestionsModalComponent_Conditional_1_Template, 6, 0, "main", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(!ctx.failure() ? 0 : 1);
      }
    }, dependencies: [IconComponent, DialogCloseDirective], styles: ["\nmain[_ngcontent-%COMP%] {\n  width: 24rem;\n  max-width: calc(100vw - 4.5rem);\n}\n[close][_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n}\n/*# sourceMappingURL=desk-questions-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeskQuestionsModalComponent, [{
    type: Component,
    args: [{ selector: "desk-question-modal", template: `
        @if (!failure()) {
            <div class="relative">
                <h2 class="p-4 text-xl">COVID-19 Questionnaire</h2>
                <main class="p-4">
                    @for (question of questions; track question.id) {
                        <div class="flex flex-col" [class.mb-4]="!$last">
                            <label [id]="'question-' + question.id">
                                {{ question.text }}<span>*</span>
                            </label>
                            <div
                                role="radiogroup"
                                class="flex gap-4"
                                [attr.aria-labelledby]="
                                    'question-' + question.id
                                "
                            >
                                @for (answer of answers; track answer.value) {
                                    <label class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            [name]="question.id"
                                            [checked]="
                                                model()[question.id] ===
                                                answer.value
                                            "
                                            (change)="
                                                setAnswer(
                                                    question.id,
                                                    answer.value
                                                )
                                            "
                                        />
                                        {{ answer.label }}
                                    </label>
                                }
                            </div>
                        </div>
                    }
                </main>
                <footer class="flex items-center justify-center p-2">
                    <button btn ripple (click)="submit()">Submit</button>
                </footer>
                <button aria-label="Close" close icon ripple appDialogClose>
                    <icon>close</icon>
                </button>
            </div>
        } @else {
            <main failure class="relative pt-8">
                <p class="p-4">
                    Your request to work from the office has been rejected based
                    on your response to the compulsory Covid-19 questions.
                    Please feel free to submit a new request when circumstances
                    change in a way that changes your answer to the questions.
                </p>
                <button aria-label="Close" close icon ripple appDialogClose>
                    <icon>close</icon>
                </button>
            </main>
        }
    `, imports: [IconComponent, DialogCloseDirective], styles: ["/* angular:styles/component:css;c7f37c1e60a5fae4a31dda6fbae0d3cc845b39f17b3f09824fe872f6bf4e7f79;/home/runner/work/user-interfaces/user-interfaces/libs/bookings/src/lib/desk-questions-modal.component.ts */\nmain {\n  width: 24rem;\n  max-width: calc(100vw - 4.5rem);\n}\n[close] {\n  position: absolute;\n  top: 0.5rem;\n  right: 0.5rem;\n}\n/*# sourceMappingURL=desk-questions-modal.component.css.map */\n"] }]
  }], null, { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeskQuestionsModalComponent, { className: "DeskQuestionsModalComponent", filePath: "libs/bookings/src/lib/desk-questions-modal.component.ts", lineNumber: 88 });
})();

// libs/components/src/lib/attached-resource-config-modal.component.ts
var _c06 = (a0) => ({ name: a0 });
function AttachedResourceConfigModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function AttachedResourceConfigModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("ngModelChange", function AttachedResourceConfigModalComponent_Conditional_6_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveNotesSetting($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.require_notes())("label", \u0275\u0275pipeBind1(1, 2, "RESOURCE.REQUIRE_NOTES"));
    \u0275\u0275control();
  }
}
function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "button", 19);
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const set_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      set_r4.rules.push(["", ""]);
      return \u0275\u0275resetView(ctx_r1.show_rules.set(set_r4.id));
    });
    \u0275\u0275elementStart(2, "div", 20)(3, "icon", 21);
    \u0275\u0275text(4, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const set_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.show_rules.set(ctx_r1.show_rules() !== set_r4.id ? set_r4.id : ""));
    });
    \u0275\u0275elementStart(9, "div", 20)(10, "icon", 21);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 22);
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r5);
      const \u0275$index_24_r6 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rulesets.splice(\u0275$index_24_r6, 1));
    });
    \u0275\u0275elementStart(16, "div", 23)(17, "icon", 21);
    \u0275\u0275text(18, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const set_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "RESOURCE.RULESET_ADD_RULE"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.show_rules() === set_r4.id ? "expand_less" : "expand_more");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 6, ctx_r1.show_rules() === set_r4.id ? "RESOURCE.RULESET_HIDE_RULES" : "RESOURCE.RULESET_SHOW_RULES"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 8, "RESOURCE.RULESET_REMOVE_RULES"), " ");
  }
}
function AttachedResourceConfigModalComponent_For_11_For_15_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r9 = ctx.$implicit;
    \u0275\u0275property("value", type_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r9.name, " ");
  }
}
function AttachedResourceConfigModalComponent_For_11_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "div", 24);
    \u0275\u0275elementStart(2, "app-form-field", 12)(3, "app-select", 25);
    \u0275\u0275twoWayListener("ngModelChange", function AttachedResourceConfigModalComponent_For_11_For_15_Template_app_select_ngModelChange_3_listener($event) {
      const rule_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(rule_r8[0], $event) || (rule_r8[0] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(4, AttachedResourceConfigModalComponent_For_11_For_15_For_5_Template, 2, 2, "app-option", 26, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-form-field", 12)(7, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AttachedResourceConfigModalComponent_For_11_For_15_Template_input_ngModelChange_7_listener($event) {
      const rule_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(rule_r8[1], $event) || (rule_r8[1] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "div", 14);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 28);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_For_15_Template_button_click_11_listener() {
      const \u0275$index_82_r10 = \u0275\u0275restoreView(_r7).$index;
      const set_r4 = \u0275\u0275nextContext().$implicit;
      return \u0275\u0275resetView(set_r4.rules.splice(\u0275$index_82_r10, 1));
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rule_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", rule_r8[0]);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.rule_types);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", rule_r8[1]);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 4, "RESOURCE.RULESET_VALUE_REQUIRED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 6, "RESOURCE.RULESET_REMOVE_RULES"));
  }
}
function AttachedResourceConfigModalComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 11)(2, "app-form-field", 12)(3, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function AttachedResourceConfigModalComponent_For_11_Template_input_ngModelChange_3_listener($event) {
      const set_r4 = \u0275\u0275restoreView(_r3).$implicit;
      \u0275\u0275twoWayBindingSet(set_r4.name, $event) || (set_r4.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(4, "div", 14);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 15);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, AttachedResourceConfigModalComponent_For_11_ng_template_11_Template, 22, 10, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 16);
    \u0275\u0275repeaterCreate(14, AttachedResourceConfigModalComponent_For_11_For_15_Template, 15, 8, "div", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const set_r4 = ctx.$implicit;
    const menu_r11 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", set_r4.name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "RESOURCE.RULESET_NAME_REQUIRED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", menu_r11);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 8, "COMMON.MORE_OPTIONS"));
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("height", (ctx_r1.show_rules() === set_r4.id ? 4 * set_r4.rules.length : 0) + "em");
    \u0275\u0275advance();
    \u0275\u0275repeater(set_r4.rules);
  }
}
function zoneRulesetLoader(metadata_name) {
  const requests = {};
  return (zone_id, fresh = false) => {
    if (!zone_id)
      return Promise.resolve([]);
    if (!requests[zone_id] || fresh) {
      requests[zone_id] = metadata_exports.show({ id: zone_id, name: metadata_name }).then(orThrow).then((data) => data[metadata_name]).then((_) => _.details instanceof Array ? _.details : []).catch(() => []);
    }
    return requests[zone_id];
  };
}
var RULE_TYPES = [
  { id: "after_hour", name: "After Hour of Day" },
  { id: "before_hour", name: "Before Hour of Day" },
  { id: "min_length", name: "Min. Meeting Length" },
  { id: "max_length", name: "Max. Meeting Length" },
  { id: "is_before", name: "Is Hours before Meeting" },
  { id: "within_hours", name: "Within Hours before Meeting" },
  { id: "visitor_type", name: "Visitor Type" },
  { id: "groups", name: "User in Groups" }
];
var AttachedResourceConfigModalComponent = class _AttachedResourceConfigModalComponent extends AsyncHandler {
  newId() {
    return "ruleset-" + Math.floor(Math.random() * 99999999);
  }
  constructor() {
    super();
    this._data = inject(DIALOG_DATA);
    this.event = new EventEmitter();
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_rules = signal(
      "",
      ...ngDevMode ? [{ debugName: "show_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.require_notes = signal(
      this._data.require_notes,
      ...ngDevMode ? [{ debugName: "require_notes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._pending_notes = null;
    this.resource_name = this._data.resource_name || "Catering";
    this.rule_types = RULE_TYPES;
    this.can_save_notes = computed(
      () => !!this._data.saveNotes,
      ...ngDevMode ? [{ debugName: "can_save_notes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    const _data = this._data;
    this.rulesets = (_data.config || []).map((set2) => {
      set2.rules = set2.rules.map((i) => [
        i[0],
        JSON.stringify(i[1])
      ]);
      return set2;
    });
  }
  saveNotesSetting(value) {
    this._pending_notes = value;
    this.timeout("save-notes", () => this._saveNotes(), 1e3);
  }
  ngOnDestroy() {
    this._saveNotes();
    super.ngOnDestroy();
  }
  _saveNotes() {
    if (this._pending_notes === null)
      return;
    this._data.saveNotes?.(this._pending_notes);
    this._pending_notes = null;
  }
  /**
   * Emit the rulesets for the opener to save. The opener sets `loading` back
   * to false when the save fails, so the user can try again.
   */
  saveChanges() {
    if (this.loading())
      return;
    this.loading.set(true);
    const rulesets = this.rulesets.map((set2) => {
      return __spreadProps(__spreadValues({}, set2), {
        rules: set2.rules.map((i) => {
          let value = i[1];
          try {
            value = JSON.parse(i[1]);
          } catch {
          }
          return [i[0], value];
        })
      });
    });
    this.event.emit({ reason: "done", metadata: rulesets });
  }
  static {
    this.\u0275fac = function AttachedResourceConfigModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttachedResourceConfigModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AttachedResourceConfigModalComponent, selectors: [["attached-resource-config-modal"]], outputs: { event: "event" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 16, vars: 14, consts: [["menu", ""], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "max-w-lg", "min-w-xl", "space-y-4", "overflow-auto", "px-4", "pt-2", "pb-4", "text-center"], [3, "ngModel", "label"], ["btn", "", "ripple", "", 1, "w-full", 3, "click"], [1, "ruleset", "mb-2"], [1, "border-base-200", "flex", "items-center", "justify-end", "border-t", "border-solid", "px-4", "py-2"], ["btn", "", "ripple", "", 1, "w-36", 3, "click"], [3, "ngModelChange", "ngModel", "label"], [1, "mb-2", "flex", "items-center", "space-x-2"], [1, "no-subscript", "flex-1"], ["name", "name", "placeholder", "Zone ID, Category or Tag", "required", "", 3, "ngModelChange", "ngModel"], ["error", ""], ["icon", "", "ripple", "", 1, "h-12", "w-12", "rounded-sm", 3, "cdkMenuTriggerFor"], ["name", "rules", 1, "overflow-hidden"], [1, "relative", "flex", "h-16", "items-center", "space-x-2", "pl-7"], ["cdkMenu", ""], ["cdkMenuItem", "", 1, "w-52", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "text-2xl"], ["cdkMenuItem", "", 3, "click"], [1, "text-error", "flex", "items-center", "space-x-2"], [1, "border-base-200", "absolute", "top-1/2", "left-3", "h-32", "w-4", "-translate-y-full", "border-b-2", "border-l-2"], ["name", "booking-type", "placeholder", "Select Rule", 3, "ngModelChange", "ngModel"], [3, "value"], ["name", "value", "placeholder", "Rule value", "required", "", 3, "ngModelChange", "ngModel"], ["icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border", 3, "click"]], template: function AttachedResourceConfigModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "h2", 2);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, AttachedResourceConfigModalComponent_Conditional_4_Template, 4, 3, "button", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "main", 4);
        \u0275\u0275conditionalCreate(6, AttachedResourceConfigModalComponent_Conditional_6_Template, 2, 4, "settings-toggle", 5);
        \u0275\u0275elementStart(7, "button", 6);
        \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_Template_button_click_7_listener() {
          return ctx.rulesets.push({ id: ctx.newId(), name: "", rules: [] });
        });
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(10, AttachedResourceConfigModalComponent_For_11_Template, 16, 10, "div", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "footer", 8)(13, "button", 9);
        \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_Template_button_click_13_listener() {
          return ctx.saveChanges();
        });
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 5, "RESOURCE.RULESET_HEADER", \u0275\u0275pureFunction1(12, _c06, ctx.resource_name)), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.can_save_notes() ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "RESOURCE.RULESET_NEW"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.rulesets);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 10, "COMMON.SAVE"), " ");
      }
    }, dependencies: [
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      SettingsToggleComponent,
      IconComponent,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      RequiredValidator,
      NgModel,
      TranslatePipe
    ], styles: ["\n[name=rules][_ngcontent-%COMP%] {\n  transition: height 200ms;\n}\n/*# sourceMappingURL=attached-resource-config-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttachedResourceConfigModalComponent, [{
    type: Component,
    args: [{ selector: "attached-resource-config-modal", template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{
                    'RESOURCE.RULESET_HEADER'
                        | translate: { name: resource_name }
                }}
            </h2>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        <main
            class="max-w-lg min-w-xl space-y-4 overflow-auto px-4 pt-2 pb-4 text-center"
        >
            @if (can_save_notes()) {
                <settings-toggle
                    [ngModel]="require_notes()"
                    (ngModelChange)="saveNotesSetting($event)"
                    [label]="'RESOURCE.REQUIRE_NOTES' | translate"
                ></settings-toggle>
            }
            <button
                btn
                ripple
                class="w-full"
                (click)="rulesets.push({ id: newId(), name: '', rules: [] })"
            >
                {{ 'RESOURCE.RULESET_NEW' | translate }}
            </button>
            @for (set of rulesets; track set; let i = $index) {
                <div class="ruleset mb-2">
                    <div class="mb-2 flex items-center space-x-2">
                        <app-form-field class="no-subscript flex-1">
                            <input
                                name="name"
                                placeholder="Zone ID, Category or Tag"
                                [(ngModel)]="set.name"
                                required
                            />
                            <div error>
                                {{
                                    'RESOURCE.RULESET_NAME_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                        <button
                            icon
                            ripple
                            class="h-12 w-12 rounded-sm"
                            [cdkMenuTriggerFor]="menu"
                            [attr.aria-label]="
                                'COMMON.MORE_OPTIONS' | translate
                            "
                        >
                            <icon>more_vert</icon>
                        </button>
                        <ng-template #menu
                            ><div cdkMenu>
                                <button
                                    cdkMenuItem
                                    class="w-52"
                                    (click)="
                                        set.rules.push($any(['', '']));
                                        show_rules.set(set.id)
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">add</icon>
                                        <div>
                                            {{
                                                'RESOURCE.RULESET_ADD_RULE'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (click)="
                                        show_rules.set(
                                            show_rules() !== set.id
                                                ? set.id
                                                : ''
                                        )
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">{{
                                            show_rules() === set.id
                                                ? 'expand_less'
                                                : 'expand_more'
                                        }}</icon>
                                        <div>
                                            {{
                                                (show_rules() === set.id
                                                    ? 'RESOURCE.RULESET_HIDE_RULES'
                                                    : 'RESOURCE.RULESET_SHOW_RULES'
                                                ) | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (click)="rulesets.splice(i, 1)"
                                >
                                    <div
                                        class="text-error flex items-center space-x-2"
                                    >
                                        <icon class="text-2xl">delete</icon>
                                        <div>
                                            {{
                                                'RESOURCE.RULESET_REMOVE_RULES'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            </div></ng-template
                        >
                    </div>
                    <div
                        name="rules"
                        class="overflow-hidden"
                        [style.height]="
                            (show_rules() === set.id
                                ? 4 * set.rules.length
                                : 0) + 'em'
                        "
                    >
                        @for (rule of set.rules; track rule; let i = $index) {
                            <div
                                class="relative flex h-16 items-center space-x-2 pl-7"
                            >
                                <div
                                    class="border-base-200 absolute top-1/2 left-3 h-32 w-4 -translate-y-full border-b-2 border-l-2"
                                ></div>
                                <app-form-field class="no-subscript flex-1">
                                    <app-select
                                        name="booking-type"
                                        [(ngModel)]="rule[0]"
                                        placeholder="Select Rule"
                                    >
                                        @for (type of rule_types; track type) {
                                            <app-option [value]="type.id">
                                                {{ type.name }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <app-form-field class="no-subscript flex-1">
                                    <input
                                        name="value"
                                        placeholder="Rule value"
                                        [(ngModel)]="rule[1]"
                                        required
                                    />
                                    <div error>
                                        {{
                                            'RESOURCE.RULESET_VALUE_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                                <button
                                    icon
                                    ripple
                                    class="border-error text-error h-12 w-12 rounded-sm border"
                                    [attr.aria-label]="
                                        'RESOURCE.RULESET_REMOVE_RULES'
                                            | translate
                                    "
                                    (click)="set.rules.splice(i, 1)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </div>
                        }
                    </div>
                </div>
            }
        </main>
        <footer
            class="border-base-200 flex items-center justify-end border-t border-solid px-4 py-2"
        >
            <button btn ripple class="w-36" (click)="saveChanges()">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </footer>
    `, imports: [
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      SettingsToggleComponent,
      TranslatePipe,
      IconComponent,
      FormsModule
    ], styles: ["/* angular:styles/component:css;e42970bb9b1cb2f175261260cd89c08d4c8b2fb74f6c959cde75a7e627b2b6e7;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/attached-resource-config-modal.component.ts */\n[name=rules] {\n  transition: height 200ms;\n}\n/*# sourceMappingURL=attached-resource-config-modal.component.css.map */\n"] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AttachedResourceConfigModalComponent, { className: "AttachedResourceConfigModalComponent", filePath: "libs/components/src/lib/attached-resource-config-modal.component.ts", lineNumber: 309 });
})();

// libs/assets/src/lib/asset.utilities.ts
var getAssetRulesForZone = zoneRulesetLoader("assets_config");
function assetAvailable(item, rules, event) {
  const current_date = Date.now();
  const event_date = new Date(event.date);
  const isRuleMatch = (rule) => item.name === rule.name || item.category?.name?.includes(rule.name) || event.resources?.some((resource2) => resource2.zones?.includes(rule.name)) || event.space?.zones?.includes(rule.name) || rule.name === "*";
  const countMatches = (rule) => rule.rules.reduce((matches, condition) => {
    switch (condition[0]) {
      case "is_before":
        return matches + (isBefore(current_date, subHours(event_date, condition[1])) ? 1 : 0);
      case "within_hours":
        return matches + (isAfter(current_date, subHours(event_date, condition[1])) ? 1 : 0);
      case "after_hour":
        return matches + (isAfter(event_date, setHours(event_date, condition[1])) ? 1 : 0);
      case "before_hour":
        return matches + (isBefore(event_date, setHours(event_date, condition[1])) ? 1 : 0);
      case "min_length":
        return matches + (event.duration >= stringToMinutes(condition[1]) ? 1 : 0);
      case "max_length":
        return matches + (event.duration <= stringToMinutes(condition[1]) ? 1 : 0);
      case "visitor_type":
        return matches + (event.ext("visitor_type") === condition[1] ? 1 : 0);
      default:
        return matches + 1;
    }
  }, 0);
  for (const rule of rules) {
    if (isRuleMatch(rule)) {
      if (countMatches(rule) < rule.rules.length) {
        return false;
      }
    }
  }
  return true;
}

// libs/assets/src/lib/asset-state.service.ts
function assetOptionsMatch(a, b) {
  const keys = Array.from(/* @__PURE__ */ new Set([
    ...Object.keys(a),
    ...Object.keys(b)
  ]));
  return keys.every((key) => Object.is(a[key], b[key]));
}
var AssetStateService = class _AssetStateService {
  constructor() {
    this._org = inject(OrganisationService);
    this._settings_service = inject(SettingsService);
    this._injector = inject(Injector);
    this._options = signal(
      { date: Date.now() },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._search = signal(
      "",
      ...ngDevMode ? [{ debugName: "_search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category = signal(
      [],
      ...ngDevMode ? [{ debugName: "_category" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._rules = signal(
      [],
      ...ngDevMode ? [{ debugName: "_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._available_groups = signal(
      [],
      ...ngDevMode ? [{ debugName: "_available_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category_list = signal(
      [],
      ...ngDevMode ? [{ debugName: "_category_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._settings = signal(
      {},
      ...ngDevMode ? [{ debugName: "_settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_requested = false;
    this._network_consumed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_network_consumed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category_list_request = null;
    this._options_debounced = debounced(this._options, 300, {
      injector: this._injector,
      equal: assetOptionsMatch
    });
    this._requests_ready = computed(
      () => {
        const building = this._org.active_building();
        const overrides = this._settings_service.overrides();
        return this._network_consumed() && this._assetsEnabled() && this._org.initialised() && !!building?.id && overrides.length >= (this._org.settings?.length || 0) + 2;
      },
      ...ngDevMode ? [{ debugName: "_requests_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._building_id = computed(
      () => this._requests_ready() ? this._org.active_building()?.id || "" : "",
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_params = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_load_params" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: () => ({
        building_id: this._building_id(),
        pending: this._options_debounced.isLoading(),
        options: this._options_debounced.value()
      }),
      computation: ({ building_id, pending, options }, previous) => {
        if (!building_id || !options)
          return void 0;
        if (pending)
          return previous?.value;
        const { zone, zone_id, date, duration, ignore } = options;
        return {
          building_id,
          zone: zone || zone_id || building_id,
          date,
          duration,
          ignore
        };
      },
      equal: jsonEqual
    }));
    this.search = this._search.asReadonly();
    this.category = this._category.asReadonly();
    this.options = this._options.asReadonly();
    this.loading = this._loading.asReadonly();
    this.rules = computed(
      () => {
        this._requestNetwork();
        return this._rules();
      },
      ...ngDevMode ? [{ debugName: "rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.available_groups = computed(
      () => {
        this._requestNetwork();
        return this._available_groups();
      },
      ...ngDevMode ? [{ debugName: "available_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.category_list = computed(
      () => {
        this._requestNetwork();
        return this._category_list();
      },
      ...ngDevMode ? [{ debugName: "category_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visible_category_ids = computed(
      () => this._category_list().map((item) => item.id),
      ...ngDevMode ? [{ debugName: "visible_category_ids" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filtered_assets = computed(
      () => {
        this._requestNetwork();
        const search = this._search().toLowerCase();
        const category = this._category();
        const visible_categories = this.visible_category_ids();
        const assets = this._available_groups();
        const rules = this._rules();
        const { date, duration, resources } = this._options();
        const event = new CalendarEvent({ date, duration, resources });
        return assets.filter((_) => _.assets?.length && visible_categories.includes(_.category_id) && (!category.length || category.includes(_.category_id)) && ((_.name || "").toLowerCase().includes(search) || (_.description || "").toLowerCase().includes(search)) && assetAvailable(_, rules, event));
      },
      ...ngDevMode ? [{ debugName: "filtered_assets" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings = computed(
      () => {
        this._requestNetwork();
        return this._settings();
      },
      ...ngDevMode ? [{ debugName: "settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled_rooms = computed(
      () => {
        this._requestNetwork();
        return this._settings().disabled_rooms || [];
      },
      ...ngDevMode ? [{ debugName: "disabled_rooms" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect((onCleanup) => {
      const params = this._load_params();
      if (!params)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => {
        this._loadRules(params.zone, controller.signal);
        this._loadAvailableGroups(params, controller.signal);
      });
    });
    effect((onCleanup) => {
      const building_id = this._building_id();
      if (!building_id)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => {
        this._loadSettings(building_id, controller.signal);
        this._loadCategories();
      });
    });
    effect(() => {
      const visible_ids = this.visible_category_ids();
      const selected_categories = this._category();
      const valid_categories = selected_categories.filter((item) => visible_ids.includes(item));
      if (valid_categories.length !== selected_categories.length) {
        this._category.set(valid_categories);
      }
    });
  }
  _requestNetwork() {
    if (this._network_requested)
      return;
    this._network_requested = true;
    queueMicrotask(() => this._network_consumed.set(true));
  }
  _assetsEnabled() {
    return this._settings_service.get("app.has_assets") !== false;
  }
  setSearch(value) {
    this._search.set(`${value}`);
  }
  toggleCategory(value) {
    const categories = untracked(this._category);
    if (categories.includes(value)) {
      this._category.set(categories.filter((_) => _ !== value));
    } else {
      this._category.set([...categories, value]);
    }
  }
  getOptions() {
    return this._options();
  }
  setOptions(options) {
    const current = untracked(this._options);
    const next = __spreadValues(__spreadValues({}, current), options);
    if (assetOptionsMatch(current, next)) {
      return;
    }
    this._options.set(next);
  }
  _appendLoading(value) {
    this._loading.set(this._loading() + value);
  }
  _removeLoading(value) {
    this._loading.set(this._loading().split(value).join(""));
  }
  /** Load the asset rules of the zone. The rules are cached per zone */
  async _loadRules(zone_id, signal2) {
    this._appendLoading("[Rules]");
    const rules = await getAssetRulesForZone(zone_id);
    this._removeLoading("[Rules]");
    if (!signal2.aborted)
      this._rules.set(rules);
  }
  /** Load the asset groups that are free for the period. `signal` aborts it */
  async _loadAvailableGroups({ zone, date, duration, ignore }, signal2) {
    const query5 = {
      zones: zone,
      period_start: getUnixTime(startOfMinute(date)),
      period_end: getUnixTime(endOfMinute(addMinutes(date, duration || 30))),
      type: "asset-request",
      rejected: false
    };
    this._appendLoading("[Availability]");
    const list = await queryGroupAvailability(query5, ignore, {
      signal: signal2
    }).catch((e) => {
      if (!signal2.aborted)
        console.error(e);
      return [];
    });
    this._removeLoading("[Availability]");
    if (signal2.aborted)
      return;
    const sorted_list = list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    this._available_groups.set(sorted_list);
  }
  async _loadCategories() {
    if (this._category_list_request)
      return this._category_list_request;
    this._category_list_request = queryAssetCategories().then((categories) => {
      this._category_list.set([...categories.data].sort((a, b) => (a.name || "").localeCompare(b.name || "")).filter((c) => !c.hidden));
      return categories;
    }).finally(() => this._category_list_request = null);
    return this._category_list_request;
  }
  /** Load the asset settings of the building. `signal` aborts it */
  async _loadSettings(building_id, signal2) {
    const settings = await metadata_exports.show({ id: building_id, name: "assets-settings" }, { signal: signal2 }).then(orThrow).then((data) => data["assets-settings"]).then((metadata) => jsonRecord(metadata?.details)).catch(() => ({}));
    if (!signal2.aborted)
      this._settings.set(settings);
  }
  static {
    this.\u0275fac = function AssetStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AssetStateService, factory: _AssetStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/payments/src/lib/payment-line-items.ts
var PAYABLE_BOOKING_TYPES = {
  desk: "desk",
  parking: "parking",
  locker: "locker",
  room: "room"
};
function bookingLineItems(booking) {
  const resource_type = PAYABLE_BOOKING_TYPES[booking.type];
  if (!resource_type)
    return [];
  return booking.resources.filter((resource2) => !!resource2?.id).map((resource2) => ({
    resource_type,
    resource_id: resource2.id,
    zone_id: resource2.zone_id,
    name: resource2.name || resource2.id,
    start: Math.floor(booking.date / 1e3),
    duration: booking.duration,
    quantity: 1
  }));
}
function cateringLineItems(orders, zone_id) {
  return orders.flatMap((order) => order.items.filter((item) => item.quantity > 0).map((item) => ({
    resource_type: "catering",
    resource_id: item.id,
    zone_id,
    name: item.name,
    quantity: item.quantity,
    option_ids: item.option_list.map((option) => option.id)
  })));
}

// libs/payments/src/lib/payment.types.ts
var FINAL_PAYMENT_STATES = [
  "succeeded",
  "partially_refunded",
  "refunded",
  "cancelled",
  "failed"
];

// libs/payments/src/lib/payments.service.ts
var PAYMENT_BINDING = "payments";
var PAYMENT_MODULE = "Payments";
var LOCAL_HOSTS = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "[::1]"]);
function isPaymentContext({ isSecureContext, location: location2 } = window) {
  return isSecureContext || LOCAL_HOSTS.has(location2.hostname);
}
var POLL_INTERVAL_MS = 2e3;
var MAX_POLLS = 450;
var MAX_FAILED_CHECKS = 3;
var CAPTURE_ATTEMPTS = 3;
var CAPTURE_RETRY_MS = 1e3;
var PaymentsService = class _PaymentsService {
  constructor() {
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._checkout = inject(PAYMENT_CHECKOUT);
    this._secure = isPaymentContext();
    this.is_enabled = computed(
      () => {
        this._org.active_building();
        return this._org.initialised() && this.enabled;
      },
      ...ngDevMode ? [{ debugName: "is_enabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._config_params = computed(() => this.is_enabled() ? {
      building: this._org.active_building()?.id,
      binding: this._org.binding?.(PAYMENT_BINDING) ?? null
    } : void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_config_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._config = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_config" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: this._config_params,
      loader: () => this.call("get_config")
    }));
    this.config = computed(
      () => this._config.hasValue() ? this._config.value() : null,
      ...ngDevMode ? [{ debugName: "config" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.config_error = computed(
      () => {
        const error = this._config.error();
        return error ? errorMessage(error) || `${error}` : "";
      },
      ...ngDevMode ? [{ debugName: "config_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.privileged = computed(
      () => !!this.config()?.privileged,
      ...ngDevMode ? [{ debugName: "privileged" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currency = computed(
      () => this.config()?.currency || this._org.currency_code,
      ...ngDevMode ? [{ debugName: "currency" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /**
   * Whether the active building or the organisation has a payment driver,
   * and the page is in a secure context or on a local host
   */
  get enabled() {
    return !!this._module;
  }
  /** Whether new bookings and events in this app take a payment */
  get can_checkout() {
    return this._checkout && this.enabled;
  }
  /** Payment driver module. `null` without a driver or a secure context */
  get _module() {
    if (!this._secure)
      return null;
    return this._org.module?.(PAYMENT_BINDING, PAYMENT_MODULE) ?? null;
  }
  /** Whether the driver supports the optional feature */
  hasCapability(capability) {
    return !!this.config()?.capabilities?.includes(capability);
  }
  /** Call a method of the payment driver with type checked arguments */
  async call(method, ...args) {
    const mod = this._module;
    if (!mod)
      throw i18n("PAYMENTS.NOT_ENABLED");
    return mod.execute(method, args).catch((e) => {
      const msg = e?.msg;
      throw typeof msg === "string" && msg ? msg : e;
    });
  }
  /**
   * Show the price of the items and ask the user to pay. Resolves when the
   * payment is authorized, the user cancels or the items are free.
   * Rejects when the driver fails.
   */
  async checkout(details) {
    if (!details.items.length)
      return { status: "free" };
    const quote = await this.call("quote", details.items);
    if (quote.total <= 0)
      return { status: "free" };
    const methods = this.hasCapability("saved_methods") ? await this.call("list_payment_methods").catch(() => []) : [];
    const keys = checkoutKeys();
    const data = {
      quote,
      description: details.description,
      methods,
      can_save_method: this.hasCapability("saved_methods"),
      pay: (options) => this._pay(details, quote, options, keys),
      resume: (id, options) => this._resume(id, options),
      cancel: (id) => this.call("cancel_payment", id)
    };
    const { PaymentCheckoutModalComponent } = await import("./payment-checkout-modal.component-OXIPIYEB.js");
    const ref = this._dialog.open(PaymentCheckoutModalComponent, { data, disableClose: true });
    const payment = await new Promise((resolve) => ref.closed.subscribe((result) => resolve(result)));
    return payment ? { status: "paid", payment } : { status: "cancelled" };
  }
  /**
   * Take an authorized payment and link it to the saved booking or event.
   * The items of `exclude_resource_ids` are not taken, e.g. rooms that
   * declined. Tries again after a failure, as a repeated capture is safe.
   */
  async capture(payment, reference, exclude_resource_ids = []) {
    for (let attempt = 1; ; attempt++) {
      try {
        return await this.call("capture_payment", payment.id, reference, exclude_resource_ids);
      } catch (e) {
        if (attempt >= CAPTURE_ATTEMPTS)
          throw e;
        await delay(CAPTURE_RETRY_MS * attempt);
      }
    }
  }
  /** Release or refund a payment, e.g. when the booking fails to save */
  cancel(payment) {
    return this.call("cancel_payment", payment.id);
  }
  /**
   * Release the payment of a booking that did not save. Resolves with the
   * error to show: `error`, or when the release also fails, a message with
   * the payment ID, so the user can ask support to release the payment
   */
  release(payment, error) {
    return this.cancel(payment).then(() => error, (e) => i18n("PAYMENTS.RELEASE_FAILED", {
      id: payment.id,
      error: errorMessage(e) || e
    }));
  }
  /**
   * Open the hosted page to add a payment method. Resolves when the user
   * closes the page. Throws when the browser blocks the window.
   */
  async addPaymentMethod(window_ref = this.openWindow()) {
    if (!window_ref)
      throw i18n("PAYMENTS.POPUP_BLOCKED");
    const session = await this.call("create_setup_session", completeUrl("setup")).catch((e) => {
      window_ref.close();
      throw e;
    });
    window_ref.location.href = session.url;
    await waitForClose(window_ref);
  }
  /**
   * Open an empty window for a hosted page. Call it in a click handler, so
   * the browser does not block it. `null` when the browser blocks it.
   */
  openWindow() {
    return openPaymentWindow();
  }
  /**
   * Complete an open payment of the user on a new link to the hosted page,
   * then take it for its reference. Only use it for a payment with a
   * `reference`, so that the user does not pay for nothing. Resolves with
   * the latest payment, also when the user closes the page first. Throws
   * when the browser blocks the window, as the user cannot see the page.
   */
  async completePayment(payment, window_ref = this.openWindow()) {
    const reference = payment.reference;
    if (!reference)
      throw i18n("PAYMENTS.NO_REFERENCE");
    if (!window_ref)
      throw i18n("PAYMENTS.POPUP_BLOCKED");
    const result = await this._resume(payment.id, {
      window: window_ref,
      cancel: false
    }).catch((e) => {
      if (e instanceof PaymentWindowClosedError || e instanceof PaymentEndedError || e instanceof CheckoutCancelledError) {
        return this.call("get_payment", payment.id);
      }
      throw e;
    });
    return result.status === "authorized" ? this.capture(result, reference) : result;
  }
  /**
   * Wait for a payment to reach a final or authorized state. Throws
   * `PaymentWindowClosedError` when the user closes the hosted page first,
   * and leaves the payment open. Throws `CheckoutCancelledError` and
   * cancels the payment when the signal aborts or the wait times out.
   * When that cancel fails, throws `PaymentWindowClosedError` with the
   * error, so the user can reopen or cancel the payment again.
   */
  async waitForPayment(id, { window: window_ref, signal: signal2, cancel = true } = {}) {
    const stop = () => this._release(id, cancel);
    let closed_checks = 0;
    let failed_checks = 0;
    for (let i = 0; i < MAX_POLLS; i++) {
      if (signal2?.aborted)
        break;
      const payment = await this.call("get_payment", id).catch(async (e) => {
        if (++failed_checks < MAX_FAILED_CHECKS)
          return null;
        await stop();
        if (cancel)
          throw new PaymentEndedError(errorMessage(e));
        throw e;
      });
      if (signal2?.aborted)
        break;
      if (payment)
        failed_checks = 0;
      if (payment && isComplete(payment))
        return payment;
      if (window_ref?.closed && ++closed_checks > 2) {
        throw new PaymentWindowClosedError(id);
      }
      await delay(POLL_INTERVAL_MS, signal2);
    }
    await stop();
    throw new CheckoutCancelledError();
  }
  async _pay(details, quote, options, keys) {
    const key = keys.next(`${options.method_id}:${!!options.save_method}`);
    const session = await this.call("create_checkout", {
      idempotency_key: key,
      items: details.items,
      expected_total: quote.total,
      description: details.description,
      payment_method_id: options.method_id,
      save_method: options.save_method,
      return_url: completeUrl("success"),
      cancel_url: completeUrl("cancel")
    }).catch((e) => {
      options.window?.close();
      throw e;
    });
    keys.done(key);
    return this._waitOnHostedPage(session.payment_id, session.url, options);
  }
  /**
   * Get a new link to the hosted page of an open payment and wait for it.
   * The provider can complete the payment after the user closes the page,
   * so a payment that is already complete resolves with no new link.
   */
  async _resume(id, options) {
    const close = (e) => {
      options.window?.close();
      throw e;
    };
    const settle = (request) => request.catch((e) => options.signal?.aborted ? null : close(e));
    const stopped = async () => {
      options.window?.close();
      await this._release(id, options.cancel !== false);
      throw new CheckoutCancelledError();
    };
    const current = await settle(this.call("get_payment", id));
    if (options.signal?.aborted || !current)
      return stopped();
    if (isComplete(current)) {
      options.window?.close();
      return paidOrThrow(current);
    }
    const session = await settle(this.call("get_payment_link", id, completeUrl("success")).catch((e) => this._completeOrThrow(id, e)));
    if (options.signal?.aborted || !session)
      return stopped();
    if ("status" in session) {
      options.window?.close();
      return paidOrThrow(session);
    }
    return this._waitOnHostedPage(id, session.url, options);
  }
  /**
   * The payment when it is complete, else throws `error`. The provider can
   * complete a payment after a check, and then refuses a new link to it.
   */
  async _completeOrThrow(id, error) {
    const payment = await this.call("get_payment", id).catch(() => null);
    if (payment && isComplete(payment))
      return payment;
    throw error;
  }
  /** Show the hosted page when there is one, then wait for the payment */
  async _waitOnHostedPage(id, url, options) {
    if (url) {
      if (options.window)
        options.window.location.href = url;
      options.on_url?.(url);
    } else
      options.window?.close();
    const payment = await this.waitForPayment(id, {
      window: options.window,
      signal: options.signal,
      cancel: options.cancel
    });
    return paidOrThrow(payment);
  }
  /**
   * Cancel a payment that the app stops waiting for. When the cancel
   * fails, throws `PaymentWindowClosedError`, as the payment is still open.
   */
  async _release(id, cancel) {
    if (!cancel)
      return;
    await this.call("cancel_payment", id).catch((e) => {
      throw new PaymentWindowClosedError(id, errorMessage(e) || i18n("PAYMENTS.PAYMENT_FAILED"));
    });
  }
  static {
    this.\u0275fac = function PaymentsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentsService, factory: _PaymentsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function checkoutKeys() {
  let last = null;
  return {
    next(options) {
      if (last?.options !== options) {
        last = { options, key: crypto.randomUUID() };
      }
      return last.key;
    },
    done(key) {
      if (last?.key === key)
        last = null;
    }
  };
}
function paidOrThrow(payment) {
  if (payment.status === "authorized" || payment.status === "succeeded") {
    return payment;
  }
  if (payment.status === "partially_refunded") {
    throw new PaymentWindowClosedError(payment.id, i18n("PAYMENTS.PAYMENT_FAILED"));
  }
  throw new PaymentEndedError();
}
function isComplete(payment) {
  return payment.status === "authorized" || FINAL_PAYMENT_STATES.includes(payment.status);
}
function completeUrl(state) {
  const url = new URL("assets/payment-complete.html", document.baseURI);
  url.searchParams.set("state", state);
  return url.href;
}
function delay(ms, signal2) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal2?.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}
async function waitForClose(window_ref) {
  if (!window_ref)
    return;
  for (let i = 0; i < 1800 && !window_ref.closed; i++) {
    await delay(1e3);
  }
}

// libs/bookings/src/lib/booking-form.service.ts
var BOOKING_TYPES = ["desk", "parking", "locker", "catering"];
var STORAGE_KEYS = {
  booking_form: "PLACEOS.booking_form",
  booking_form_options: "PLACEOS.booking_form_options",
  booking_form_filters: "PLACEOS.booking_form_filters",
  last_booked_booking: "PLACEOS.last_booked_booking",
  last_booked_count: "PLACEOS.last_booked_count",
  last_group_booking_ids: "PLACEOS.last_group_booking_ids",
  last_group_booking_errors: "PLACEOS.last_group_booking_errors"
};
function resourceSettled(ref) {
  const status = ref.status();
  return status === "resolved" || status === "local" || status === "error";
}
function bookingOptionsMatch(a, b) {
  const keys = Array.from(/* @__PURE__ */ new Set([
    ...Object.keys(a),
    ...Object.keys(b)
  ]));
  return keys.every((key) => a[key] === b[key]);
}
var AVAILABILITY_SELECTION_FIELDS = /* @__PURE__ */ new Set([
  "resources",
  "booking_asset",
  "asset_id",
  "asset_name",
  "map_id",
  "name",
  "description",
  "zones"
]);
function availabilityFormMatch(a, b) {
  if (!a || !b)
    return a === b;
  const keys = /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].every((key) => AVAILABILITY_SELECTION_FIELDS.has(key) || Object.is(a[key], b[key]));
}
function assetDateValue(date) {
  const date_value = date instanceof Date ? date.valueOf() : Number(date);
  return Number.isFinite(date_value) ? date_value : null;
}
function assetDurationValue(duration) {
  const duration_value = Number(duration);
  return Number.isFinite(duration_value) ? duration_value : null;
}
function assetWindowKey(date, duration) {
  const date_value = assetDateValue(date);
  const duration_value = assetDurationValue(duration);
  return date_value && duration_value ? `${date_value}:${duration_value}` : "";
}
var DESK_ONLY_FIELDS = [
  "secondary_resource",
  "recurrence_type",
  "recurrence_days",
  "recurrence_nth_of_month",
  "recurrence_interval",
  "recurrence_end",
  "recurrence_instances",
  "recurrence_custom"
];
function knownBookingType(type) {
  return type && type !== " " ? type : void 0;
}
function isCrossTypeEdit(booking, type) {
  const booking_type = knownBookingType(booking?.booking_type);
  return !!booking?.id && !!booking_type && booking_type !== type;
}
var BookingFormService = class _BookingFormService extends AsyncHandler {
  get last_count() {
    return parseInt(sessionStorage.getItem(STORAGE_KEYS.last_booked_count) || "1", 10);
  }
  set last_count(value) {
    sessionStorage.setItem(STORAGE_KEYS.last_booked_count, String(value));
  }
  /** Apply a partial patch to the booking form model. */
  _patch(value, _opts) {
    this.model.update((m) => __spreadValues(__spreadValues({}, m), value));
  }
  /**
   * The fields the user has actually edited, with their current values.
   *
   * Reads the signal-forms dirty flags rather than diffing against a
   * default. Programmatic writes (`_patch`, `model.set`) do not mark a field
   * dirty, so this returns user input — which is what makes it safe to
   * replay over a freshly loaded booking. One exception: the recurrence
   * field adjusts a recurrence when the date changes, and that write goes
   * through `setUserValues`.
   */
  _userEditedValues() {
    const form2 = this.form;
    if (!form2)
      return {};
    const model2 = untracked(this.model);
    const edits = {};
    for (const key of Object.keys(model2 || {})) {
      const field = form2[key];
      if (typeof field !== "function")
        continue;
      try {
        if (field()?.dirty?.())
          edits[key] = model2[key];
      } catch {
        continue;
      }
    }
    return edits;
  }
  /**
   * Stash the user's in-progress edits for the reset that is about to run.
   *
   * Merges rather than replaces. A flow resets twice in a row — `loadForm`
   * then `newForm` — and the first `form().reset()` clears the dirty flags
   * `_userEditedValues` reads, so a plain assignment would overwrite a real
   * capture with an empty one on the second call.
   */
  _captureUserEdits() {
    const pending = this._pending_user_edits;
    const values = __spreadValues(__spreadValues({}, pending?.values), this._userEditedValues());
    const { group, members } = this._options();
    const options = pending?.options ?? (group || members?.length ? { group, members } : {});
    const has_edits = Object.keys(values).length || Object.keys(options).length;
    this._pending_user_edits = has_edits ? { values, options } : null;
  }
  /**
   * The stashed edits that apply to a reset for the given booking type.
   *
   * A change from one booking flow to a different one does not reset the
   * form, so the stash can hold edits from the form of a different booking
   * type. A locker request, a recurrence, and a group selection apply only
   * to a desk form, because no other form shows them. All other edits
   * apply to each form.
   */
  _userEditsFor(type) {
    const edits = this._pending_user_edits;
    if (!edits || type === "desk")
      return edits;
    const values = __spreadValues({}, edits.values);
    for (const key of DESK_ONLY_FIELDS)
      delete values[key];
    return { values, options: {} };
  }
  /**
   * Re-apply the user's edits over the booking that a reset loaded.
   *
   * A replayed start time or duration moves the end time with it. If the
   * end time stays at the value of the loaded booking, the time sync
   * calculates the duration from it and discards the user's value.
   */
  _replayUserEdits(edits) {
    if (!edits)
      return;
    this._patch(edits.values);
    const { date, duration, all_day } = this.model();
    const window_changed = "date" in edits.values || "duration" in edits.values;
    if (all_day || !window_changed)
      return;
    this._patch({ date_end: addMinutes(date, duration).valueOf() });
  }
  /**
   * Apply a change the user made in a control that has no `[formField]`
   * binding.
   *
   * Marks each changed field dirty, as `[formField]` does, so
   * `_userEditedValues` keeps the change across a form reset.
   */
  setUserValues(value) {
    this._patch(value);
    for (const key of Object.keys(value)) {
      this.form[key]?.().markAsDirty();
    }
  }
  _syncAssetOptions() {
    const { date, duration } = untracked(this.model);
    const next_asset_window = assetWindowKey(date, duration);
    if (!next_asset_window || this._asset_window === next_asset_window) {
      return;
    }
    const date_value = assetDateValue(date);
    const duration_value = assetDurationValue(duration);
    if (!date_value || !duration_value)
      return;
    this._asset_window = next_asset_window;
    this._assets.setOptions({
      date: date_value,
      duration: duration_value
    });
  }
  _startNetwork() {
    this._network_requested = true;
    this._network_consumed.set(true);
  }
  /**
   * Stop the resource, rule and availability loads when the user leaves
   * the booking flows. Opening or loading a form starts them again. Calls
   * that wait for the loads keep them active until they resolve.
   */
  releaseNetwork() {
    this._network_consumed.set(false);
  }
  /** Keep the loads active while `work` runs */
  async _holdNetwork(work) {
    this._network_holds.update((count) => count + 1);
    try {
      return await work();
    } finally {
      this._network_holds.update((count) => count - 1);
    }
  }
  /** Load the resource list again after a failure */
  reloadResources() {
    this._resources_resource.reload();
  }
  get booking() {
    return this._booking();
  }
  /** Resolve with the resources for the current booking type once loaded */
  async listResources() {
    this._startNetwork();
    return this._holdNetwork(async () => {
      await firstValueWhere(computed(() => this._resourcesReady()), (ready) => ready, this._injector);
      return this.resources();
    });
  }
  /** Resolve with the available resources for the current selection */
  async listAvailableResources() {
    this._startNetwork();
    return this._holdNetwork(async () => {
      await firstValueWhere(computed(() => this._resourcesReady() && this._booking_rules_params_debounced.value() === this._booking_rules_params() && // Rules stay idle when there are no buildings to load.
      (!this._booking_rules_params() || resourceSettled(this._booking_rules_resource))), (ready) => ready, this._injector);
      return this._computeAvailableResources(this._options(), this.resources(), this.booking_rules(), this.model());
    });
  }
  /**
   * Whether the resource list matches the current building and type.
   *
   * Callers check this with the other conditions in one pass. An org reload
   * can make the requests unready after an earlier check passes, and that
   * resets the resources to an idle, empty state.
   */
  _resourcesReady() {
    return this._requests_ready() && this._resource_params_debounced.value() === this._resource_params() && resourceSettled(this._resources_resource);
  }
  /** Resolve once the given resource has finished loading */
  _whenSettled(ref) {
    return firstValueWhere(ref.isLoading, (loading) => !loading, this._injector);
  }
  /**
   * Load the resource list for the given booking type. `signal` aborts the
   * parking and locker requests. Desk lists share requests between callers,
   * so they do not take it.
   */
  _loadResourcesForType(type, signal2) {
    switch (type) {
      case "desk":
        this._loading.set(i18n("BOOKINGS.DESKS_LOADING"));
        return this._finishResourceLoad(this.loadResourceList("desks"), signal2);
      case "parking":
        this._loading.set(i18n("BOOKINGS.PARKING_LOADING"));
        return this._finishResourceLoad(this.loadParkingResources({ signal: signal2 }), signal2);
      case "locker":
        this._loading.set(i18n("BOOKINGS.LOCKERS_LOADING"));
        return this._finishResourceLoad(this._loadLockerResources({ signal: signal2 }), signal2);
    }
    return Promise.resolve([]);
  }
  /**
   * Set the failed and loading state when a resource load ends. An aborted
   * load leaves the state to the load that replaced it.
   */
  _finishResourceLoad(load, signal2) {
    return load.then((list) => {
      if (!signal2?.aborted)
        this._resources_failed.set(false);
      return list;
    }).catch(() => {
      if (!signal2?.aborted)
        this._resources_failed.set(true);
      return [];
    }).then((list) => {
      if (!signal2?.aborted)
        this._loading.set("");
      return list;
    });
  }
  _computeHasAssignedDesk(user_email = currentUser()?.email) {
    return hasAssignedDesk(this._org, user_email, this._settings.get("app.desks.use_assets"));
  }
  /**
   * Whether the given user has a resource of `type` reserved (assigned) to
   * them. Only desk/parking/locker support assignment; any other type resolves
   * to `false` so it is never blocked by the reserved-resource restriction.
   */
  async _computeHasAssignedResource(type, user_email = currentUser()?.email) {
    if (type === "desk")
      return this._computeHasAssignedDesk(user_email);
    const email2 = user_email?.toLowerCase();
    if (!email2)
      return false;
    const resources = await this._loadRawResourcesForType(type).catch(() => []);
    return resources.some((resource2) => resource2.assigned_to?.toLowerCase() === email2);
  }
  /**
   * Load the resource list for `type` without the loading-message side effects
   * of `_loadResourcesForType`, so it can be used for background checks (e.g.
   * detecting an assigned resource during submission).
   */
  _loadRawResourcesForType(type) {
    switch (type) {
      case "parking":
        return this.loadParkingResources();
      case "locker":
        return this._loadLockerResources();
    }
    return Promise.resolve([]);
  }
  async _computeAvailableResources(options, resources, restrictions, raw) {
    const { all_day, user } = raw;
    let { date, duration } = raw;
    if (all_day) {
      ({ date, duration } = this._allDayTimeRange(date));
    }
    const favourites = this._favourites[options.type]?.() || [];
    const default_zone = (this._settings.get("app.use_region") ? this._org.region?.id : this._org.building?.id) || this._org.organisation.id;
    const zones = options.zones?.length ? options.zones.join(",") : options.zone_id || default_zone;
    let booked_ids = [];
    if (!isMock()) {
      booked_ids = await this._bookedResourceList({
        period_start: getUnixTime(date),
        period_end: getUnixTime(addMinutes(date, duration)),
        type: options.type,
        zones
      }, resources.length);
      if (options.type === "desk" && raw.recurrence_type && raw.recurrence_type !== "none") {
        const recurring_clashes = await this._recurringBookedResourceList(resources, zones, raw);
        booked_ids = unique([...booked_ids, ...recurring_clashes]);
      }
    }
    this._resource_use = {};
    for (const id of booked_ids) {
      this._resource_use[id] = " ";
    }
    return resources.filter((asset) => {
      const is_restricted = rulesForResource({
        date,
        duration,
        resource: asset,
        host: this._bookingRulesHost(user)
      }, restrictions[asset.zone?.id] || restrictions[asset.zone?.parent_id] || restrictions[this._org.building?.id] || []).hidden;
      const zone_filter = options.zones?.length ? options.zones.some((zone_id) => zone_id === asset.zone?.id || zone_id === asset.zone?.parent_id) : options.zone_id ? options.zone_id === asset.zone?.id || options.zone_id === asset.zone?.parent_id : true;
      return !is_restricted && (!options.show_fav || favourites.includes(asset.id)) && (!asset.groups?.length || asset.groups.some((grp) => currentUser().groups.includes(grp))) && asset.bookable !== false && (!options.features || options.features?.every((_) => asset.features.includes(_))) && zone_filter && !booked_ids.includes(asset.id);
    });
  }
  _bookedResourceList(query5, resource_count) {
    const key = JSON.stringify(__spreadProps(__spreadValues({}, query5), { resource_count }));
    const existing = this._booked_resource_requests.get(key);
    if (existing)
      return existing;
    const request = new Promise((resolve, reject3) => {
      this._booked_resource_debounce.push({
        query: query5,
        resource_count,
        resolve,
        reject: reject3
      });
      this.timeout("booked-resource", () => {
        const queue = this._booked_resource_debounce;
        this._booked_resource_debounce = [];
        const latest = queue[queue.length - 1];
        bookedResourceList(latest.query, latest.resource_count).then((result) => queue.forEach((item) => item.resolve(result)), (error) => queue.forEach((item) => item.reject(error)));
      });
    }).finally(() => this._booked_resource_requests.delete(key));
    this._booked_resource_requests.set(key, request);
    return request;
  }
  resourceUserName(id) {
    return this._resource_use[id];
  }
  get timezone() {
    const use_building_timezone = this.setting("use_building_timezone");
    return use_building_timezone ? this._org.building?.timezone || "" : "";
  }
  /**
   * Reset the form to `booking`, or to an empty booking of `type`.
   * A booking without an `id` takes the configured `default_duration`, so
   * set a different length on the model after this call.
   */
  newForm(type, booking = new Booking({})) {
    this._resetForm(type, booking, true);
  }
  /**
   * Reset the form to `booking`. Set `start_network` to start the resource,
   * rule and availability loads. When the user is not loaded, the reset
   * waits for the user and keeps the same choice.
   */
  _resetForm(type, booking, start_network) {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => {
        this._captureUserEdits();
        this._resetForm(type, booking, start_network);
      });
      return;
    }
    const user_edits = this._userEditsFor(type);
    this._pending_user_edits = null;
    if (isCrossTypeEdit(booking, type))
      booking = new Booking({});
    if (start_network)
      this._startNetwork();
    this._calendar.loadCalendars();
    if (type !== this._options().type) {
      this._clearStoredForm();
    }
    this.setOptions({ type });
    this._asset_window = untracked(() => {
      const { date, duration } = this._assets.getOptions();
      return assetWindowKey(date, duration);
    });
    const initial_date = booking.date;
    const initial_duration = booking.duration;
    if (!booking.id) {
      booking.all_day = this.setting("all_day_default");
    }
    this.model.set(bookingFormValue(new Booking()));
    this.form().reset();
    this._patch(cleanObject(__spreadProps(__spreadValues(__spreadProps(__spreadValues({}, booking.extension_data), {
      attachments: bookingAttachments(booking)
    }), booking), {
      _in_progress: booking.state === "started" || booking.state === "in_progress",
      // `Booking` has no `user` object, only the flat `user_*`
      // fields, so the host has to be rebuilt from those. Without
      // it the form keeps the signed-in user and editing a
      // delegate booking reassigns the host on save.
      user: bookingHostUser(booking)
    }), [null, void 0, ""]), { emitEvent: false });
    const default_duration = Number(this.setting("default_duration"));
    if (!booking.id && default_duration > 0) {
      this._patch({
        duration: default_duration,
        date_end: addMinutes(this.model().date, default_duration).valueOf()
      });
    }
    this._replayUserEdits(user_edits);
    this._patch({ booking_type: this._formBookingType() });
    this.applyDurationSettings();
    this._syncAssetOptions();
    const form_change = effect(() => {
      this._form_value.set(this.model());
      this._syncAssetOptions();
      this.storeForm();
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "form_change" } : (
      /* istanbul ignore next */
      {}
    )), { injector: this._injector }));
    this.subscription("form_change", {
      unsubscribe: () => form_change.destroy()
    });
    this._syncWindowIfUnchanged("date", initial_date, initial_duration, booking.date, booking.duration);
    this._booking.set(new Booking(booking));
    this._options.set(__spreadValues({
      type: this._options().type
    }, user_edits?.options));
    this.storeForm();
    this.timeout("set-resource", async () => {
      const resources = this.model().resources;
      if (!resources?.length)
        return;
      const item_list = await this.listResources();
      const new_list = resources.map((asset) => item_list.find((_) => _.id == asset.id) || asset);
      this._patch({ resources: new_list });
    });
  }
  constructor() {
    super();
    this._router = inject(Router);
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._payments = inject(PaymentsService);
    this._assets = inject(AssetStateService);
    this._calendar = inject(CalendarService);
    this._injector = inject(Injector);
    this._options = signal(
      {
        type: "desk"
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booking = signal(
      null,
      ...ngDevMode ? [{ debugName: "_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._resource_use = {};
    this._resources_failed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_resources_failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._favourites = {
      " ": settingSignal("favorites", [], true),
      room: settingSignal(SETTING_KEYS.FAVORITE_ROOMS, [], true),
      group: signal([]),
      desk: settingSignal(SETTING_KEYS.FAVORITE_DESKS, [], true),
      locker: settingSignal(SETTING_KEYS.FAVORITE_LOCKERS, [], true),
      parking: settingSignal(SETTING_KEYS.FAVORITE_PARKING_SPACES, [], true),
      staff: settingSignal("favorites", [], true),
      visitor: settingSignal("favorites", [], true),
      "group-event": settingSignal("favorites", [], true),
      "asset-request": settingSignal("favorites", [], true),
      "catering-order": settingSignal("favorites", [], true)
    };
    this._network_requested = false;
    this._network_consumed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_network_consumed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_holds = signal(
      0,
      ...ngDevMode ? [{ debugName: "_network_holds" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_active = computed(
      () => this._network_consumed() || this._network_holds() > 0,
      ...ngDevMode ? [{ debugName: "_network_active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booked_resource_requests = /* @__PURE__ */ new Map();
    this._booked_resource_debounce = [];
    this._recurring_clash_requests = /* @__PURE__ */ new Map();
    this.last_success = new Booking(JSON.parse(sessionStorage.getItem(STORAGE_KEYS.last_booked_booking) || "{}"));
    this.loading = this._loading.asReadonly();
    this.options = this._options.asReadonly();
    this._form_ref = generateBookingForm(new Booking(), this._injector);
    this.form = this._form_ref.form;
    this.model = this._form_ref.model;
    this._asset_window = "";
    this.view = signal(
      "form",
      ...ngDevMode ? [{ debugName: "view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._pending_user_edits = null;
    this._requests_ready = computed(
      () => {
        const region = this._org.active_region();
        const building = this._org.active_building();
        const overrides = this._settings.overrides();
        const required_overrides = (this._org.settings?.length || 0) + 2;
        return this._org.initialised() && (!this._org.regions.length || !!region?.id) && !!building?.id && // The override count can be satisfied by placeholder `{}` building
        // settings before `loadBuildingData` populates them, so also wait
        // for the active building's metadata to actually land. Otherwise
        // building/region-level settings (e.g. assigned_resource_booking)
        // read as their defaults during the load window.
        this._org.active_building_loaded() && overrides.length >= required_overrides;
      },
      ...ngDevMode ? [{ debugName: "_requests_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._form_value = signal(
      null,
      ...ngDevMode ? [{ debugName: "_form_value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._form_value_debounced = debounced(this._form_value, 500, {
      injector: this._injector,
      equal: availabilityFormMatch
    });
    this._resource_params = computed(() => {
      const building = this._org.active_building();
      if (!building?.id)
        return void 0;
      return { building: building.id, type: this._options().type };
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_resource_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._resource_params_debounced = debounced(this._resource_params, 300, { injector: this._injector, equal: Object.is });
    this._resources_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_resources_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._resource_params_debounced.value() : void 0,
      loader: ({ params, abortSignal }) => this._loadResourcesForType(params.type, abortSignal)
    }));
    this.resources = computed(
      () => {
        const loaded = this._resource_params_debounced.value();
        const current = this._resource_params();
        if (loaded?.type !== current?.type || loaded?.building !== current?.building) {
          return [];
        }
        return this._resources_resource.value() ?? [];
      },
      ...ngDevMode ? [{ debugName: "resources" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => {
        const list = [];
        for (const { features } of this.resources()) {
          features instanceof Array ? features.forEach((_) => list.push(_)) : null;
        }
        return unique(list).sort((a, b) => a.localeCompare(b));
      },
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booking_rules_params = computed(() => {
      const list = this._org.building_list();
      const { type } = this._options();
      return list.length ? { ids: list.map((bld) => bld.id), type } : void 0;
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._booking_rules_params_debounced = debounced(this._booking_rules_params, 300, { injector: this._injector, equal: Object.is });
    this._booking_rules_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._booking_rules_params_debounced.value() : void 0,
      loader: ({ params, abortSignal }) => {
        const { ids, type } = params;
        const name = `${type}_booking_rules`;
        return Promise.all(ids.map((id) => metadata_exports.show({ id, name }, { signal: abortSignal }).then(orThrow).then((data) => data[name]?.details))).then((building_rules) => {
          const mapping = {};
          building_rules.forEach((details, index) => {
            mapping[ids[index]] = Array.isArray(details) ? [...details] : [];
          });
          return mapping;
        }).catch(() => ({}));
      }
    }));
    this.booking_rules = computed(
      () => {
        return this._booking_rules_resource.value() ?? {};
      },
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._assigned_desk_params = computed(() => {
      const ids = this._org.building_list().map((bld) => bld.id);
      const email2 = currentUser()?.email;
      return ids.length && email2 ? { ids, email: email2 } : void 0;
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_assigned_desk_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._has_assigned_desk_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_has_assigned_desk_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._assigned_desk_params() : void 0,
      loader: () => this._computeHasAssignedDesk()
    }));
    this.has_assigned_desk = computed(
      () => {
        return this._has_assigned_desk_resource.value() ?? false;
      },
      ...ngDevMode ? [{ debugName: "has_assigned_desk" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._available_params = computed(() => {
      if (!this._network_active() || !this._requests_ready()) {
        return void 0;
      }
      if (this._resources_resource.isLoading() || this._booking_rules_resource.isLoading()) {
        return void 0;
      }
      return {
        options: this._options(),
        resources: this.resources(),
        rules: this.booking_rules(),
        // Rules and resource groups can depend on the user's groups
        groups: user_group_names(),
        form: this._form_value_debounced.value()
      };
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_available_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => a === b || !!a && !!b && a.resources === b.resources && a.rules === b.rules && a.form === b.form && jsonEqual(a.options, b.options) && jsonEqual(a.groups, b.groups) }));
    this._available_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_available_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._available_params(),
      loader: ({ params: { options, resources, rules, form: form2 } }) => {
        const raw = form2;
        if (!(raw?.date > 0 && raw?.duration > 0)) {
          return Promise.resolve([]);
        }
        if (!resources.length)
          return Promise.resolve([]);
        this._loading.set(i18n("BOOKINGS.LOADING_AVAILABILITY", { type: options.type }));
        return this._computeAvailableResources(options, resources, rules, raw).catch(() => []).then((available) => {
          this._loading.set("");
          return available;
        });
      }
    }));
    this.available_resources = computed(
      () => {
        return this._available_resource.value() ?? [];
      },
      ...ngDevMode ? [{ debugName: "available_resources" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.load_failed = this._resources_failed.asReadonly();
    this.subscription("router.bookings", this._router.events.subscribe((booking) => {
      const url = booking instanceof NavigationEnd ? booking.urlAfterRedirects || booking.url : "";
      if (booking instanceof NavigationEnd && !url.includes("book") && !BOOKING_TYPES.find((_) => url.includes(_))) {
        this.clearForm();
      }
    }));
    this._org.waitUntilInitialised().then(() => this.setOptions({}));
    this._form_value.set(this.model());
    effect(() => {
      const overrides = this._settings.overrides();
      if (overrides?.length)
        this.applyDurationSettings();
    });
  }
  /** Push the current building's duration and bookable-hours settings into the time sync. */
  applyDurationSettings() {
    const handle = this._form_ref.time_sync;
    const period = this.setting("all_day_period");
    handle?.updateOptions({
      min_duration: this.setting("min_duration") ?? 30,
      max_duration: this.setting("max_duration") ?? 0,
      default_duration: this.setting("default_duration") ?? 60,
      custom_duration_options: this.setting("custom_duration_options") ?? [],
      bookable_hours: this.setting("bookable_hours") ?? null,
      timezone: this.timezone,
      all_day_start: period?.start,
      all_day_end: period?.end
    });
  }
  /**
   * Start and end times (ms) of the booking window for a form value.
   * All-day values use the configured all-day period.
   */
  bookingWindow(value) {
    if (value.all_day) {
      const { date, date_end } = this._allDayTimeRange(value.date);
      return { start: date, end: date_end };
    }
    return {
      start: value.date,
      end: addMinutes(value.date, value.duration).valueOf()
    };
  }
  _allDayTimeRange(date) {
    const period = this.setting("all_day_period");
    return getAllDayTimeRange(date, this.timezone, period?.start, period?.end);
  }
  /**
   * Re-apply the supplied booking window after async form setup only if no
   * other consumer has already changed it.
   */
  _syncWindowIfUnchanged(timeout_name, initial_date, initial_duration, date, duration) {
    this.timeout(timeout_name, async () => {
      const window2 = this.model();
      if (window2.date !== initial_date || window2.duration !== initial_duration) {
        return;
      }
      this._patch({ date, duration });
    });
  }
  setView(value) {
    this.view.set(value);
  }
  setOptions(value) {
    const current = this._options();
    const next = __spreadValues(__spreadValues({}, current), value);
    if (bookingOptionsMatch(current, next))
      return;
    this._options.set(next);
  }
  setFeature(feature, enable) {
    if (!feature?.length)
      return;
    const features = this._options()?.features || [];
    if (enable && !features.includes(feature)) {
      this.setOptions({ features: [...features, feature] });
    }
    if (!enable && features.includes(feature)) {
      this.setOptions({
        features: features.filter((e) => e !== feature)
      });
    }
  }
  resetForm() {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.resetForm());
      return;
    }
    if (!sessionStorage.getItem(STORAGE_KEYS.booking_form)) {
      return this.newForm(this._options().type);
    }
    const booking = this._booking();
    this.model.set(__spreadProps(__spreadValues({}, bookingFormValue(new Booking())), {
      user: currentUser(),
      booked_by: currentUser()
    }));
    this.form().reset();
    this._patch(cleanObject(__spreadProps(__spreadValues(__spreadValues({}, booking || {}), booking?.extension_data || {}), {
      attachments: bookingAttachments(booking),
      user: bookingHostUser(booking),
      _in_progress: booking?.state === "started"
    }), [null, void 0, ""]));
    this._options.set({ type: this._options().type });
  }
  /**
   * Reset the form and its stored state. This does not start the loads: a
   * flow can clear the form while the user leaves it.
   */
  clearForm() {
    this._clearStoredForm();
    this._resetForm(this._options().type, new Booking({}), false);
  }
  _clearStoredForm() {
    sessionStorage.removeItem(STORAGE_KEYS.booking_form);
    sessionStorage.removeItem(STORAGE_KEYS.booking_form_options);
    sessionStorage.removeItem(STORAGE_KEYS.booking_form_filters);
  }
  storeForm() {
    if (typeof sessionStorage === "undefined")
      return;
    sessionStorage.setItem(STORAGE_KEYS.booking_form, JSON.stringify(__spreadValues(__spreadValues({}, this._booking()), cleanObject(__spreadValues({}, this.model()), [null, void 0, ""]))));
    sessionStorage.setItem(STORAGE_KEYS.booking_form_filters, JSON.stringify(this._options() || {}));
  }
  loadForm(expected_type) {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.loadForm(expected_type));
      return;
    }
    this._captureUserEdits();
    const user_edits = this._userEditsFor(expected_type);
    queueMicrotask(() => this._pending_user_edits = null);
    this._startNetwork();
    this._calendar.loadCalendars();
    const data = JSON.parse(sessionStorage.getItem(STORAGE_KEYS.booking_form) || "{}");
    const booking = new Booking(data);
    if (expected_type && isCrossTypeEdit(booking, expected_type)) {
      return this.newForm(expected_type);
    }
    const initial_date = booking.date;
    const initial_duration = booking.duration;
    this.setOptions(__spreadValues({}, JSON.parse(sessionStorage.getItem(STORAGE_KEYS.booking_form_filters) || "{}")));
    this._booking.set(booking);
    this.model.set(__spreadProps(__spreadValues({}, bookingFormValue(new Booking())), {
      user: currentUser(),
      booked_by: currentUser()
    }));
    this.form().reset();
    const booking_data = cleanObject(__spreadProps(__spreadValues(__spreadValues(__spreadValues({}, data), booking || {}), booking?.extension_data || {}), {
      attachments: bookingAttachments(booking),
      user: bookingHostUser(booking),
      _in_progress: booking?.state === "started"
    }), [null, void 0, ""]);
    this._patch(booking_data, { emitEvent: false });
    this._replayUserEdits(user_edits);
    if (expected_type) {
      this._patch({
        booking_type: knownBookingType(this.model().booking_type) || expected_type
      });
    }
    this.applyDurationSettings();
    this._form_value.set(this.model());
    this._syncAssetOptions();
    this.storeForm();
    this._syncWindowIfUnchanged("load-date", initial_date, initial_duration, booking.date, booking.duration);
    this.setOptions(__spreadValues({}, JSON.parse(sessionStorage.getItem(STORAGE_KEYS.booking_form_filters) || "{}")));
  }
  clearOldState() {
    sessionStorage.removeItem(STORAGE_KEYS.last_booked_booking);
    sessionStorage.removeItem(STORAGE_KEYS.last_booked_count);
    this._loading.set("");
    this.last_success = new Booking();
  }
  openBookingLinkModal(force = false) {
    this.form().markAsTouched();
    if (!this.form().valid() && !force)
      return;
    const event = new Booking(__spreadValues(__spreadValues({}, this.booking), this.model()));
    this._dialog.open(BookingLinkModalComponent, { data: event });
  }
  async confirmPost() {
    await this.checkQuestions();
    const options = this._options();
    const value = this.model();
    const content = i18n(options.group ? "BOOKINGS.CONFIRM_MSG_GROUP" : "BOOKINGS.CONFIRM_MSG", {
      type: options.type,
      date: format(value.date, "dd MMM yyyy") + (value.duration < 12 * 60 ? " at " + format(value.date, "h:mm a") : "")
    });
    const details = await openConfirmModal({
      title: i18n("BOOKINGS.CONFIRM_TITLE", { type: options.type }),
      content,
      icon: { content: "event_available" }
    }, this._dialog);
    if (details?.reason !== "done")
      throw "User cancelled";
    details.loading(i18n("BOOKINGS.CONFIRM_LOADING"));
    if (options.group) {
      await this.postFormForGroup().catch((_) => {
        notifyError(this._error_message(_));
        details.close();
        throw _;
      });
    } else
      await this.postForm().catch((_) => {
        notifyError(this._error_message(_));
        details.close();
        throw _;
      });
    details.close();
  }
  async postForm(ignore_check = false, reset_form = true) {
    if (!this.form)
      throw "No form for booking";
    this._prepareFormForPost();
    localStorage.removeItem(STORAGE_KEYS.last_group_booking_ids);
    const value = __spreadValues({}, this.model());
    const effective_timezone = this.timezone || value.timezone;
    const booking = this._booking() || new Booking();
    const all_day_period = value.all_day ? this._allDayTimeRange(value.date) : {
      date: value.date,
      duration: value.duration,
      date_end: value.date_end
    };
    const bookable_hours = this.setting("bookable_hours");
    if (!isWithinBookableHours(value.date, bookable_hours, effective_timezone)) {
      throw i18n("FORM.BOOKABLE_HOURS_ERROR");
    }
    const host = value.user?.email || value.user_email || currentUser()?.email;
    await this._checkBookingAllowed(__spreadProps(__spreadValues(__spreadValues({}, booking), value), { user_email: host }), all_day_period, effective_timezone, ignore_check);
    const payment = await this._takePayment(value, booking, all_day_period);
    const selected_zones = [
      ...value?.zones || [],
      ...value.booking_asset?.zones || []
    ].filter((_) => _);
    value.zones = unique(selected_zones.length ? selected_zones : [...this._booking()?.zones || []]);
    this._loading.set(i18n("COMMON.SAVING"));
    delete value.booking_asset;
    value.timezone = effective_timezone;
    if (value.all_day) {
      value.date = all_day_period.date;
      value.duration = all_day_period.duration;
      value.date_end = all_day_period.date_end;
    }
    delete value.booking_start;
    delete value.booking_end;
    const q = bookingSaveQuery(value, booking);
    delete value.event_id;
    const zones = unique([
      ...this._saveZones(value.resources || []),
      ...value.zones || []
    ]).filter((_) => _);
    this._clampRecurrenceEnd(value);
    const group_members = this._options().group && this._options().members?.length ? mapGroupMembers(value.booking_type, this._options().members) : [];
    const result = await saveBooking(new Booking(__spreadProps(__spreadValues({
      type: this._options().type
    }, formBookingData(value)), {
      description: value.booking_type === "visitor" ? value.description || value.title || value.asset_name : value.asset_name || value.description,
      user_id: value.user?.id ?? value.user_id,
      user_name: value.user?.name || value.user_name,
      user_email: value.user?.email || value.user_email,
      extension_data: buildBookingExtensionData(value, group_members),
      approved: this._settings.get("app.bookings.no_approval") === true && currentUserCanApprove(),
      zones
    })).toJSON(), q).catch(async (e) => {
      if (payment)
        e = await this._payments.release(payment, e);
      return this._saveFailure(e);
    });
    if (value.assets?.length || booking.extension_data.assets?.length) {
      await this._saveAssetRequests(result, value, booking, zones).catch(async (e) => {
        throw payment ? await this._payments.release(payment, e) : e;
      });
    }
    if (payment)
      await this._capturePayment(payment, result);
    this._loading.set("");
    const { booking_type } = value;
    if (reset_form) {
      this.clearForm();
      this._patch({ booking_type });
    }
    this.last_success = result;
    sessionStorage.setItem(STORAGE_KEYS.last_booked_booking, JSON.stringify(result));
    if (reset_form)
      this.setView("success");
    return result;
  }
  /**
   * Bring the form up to date for posting, then throw a list of the
   * invalid fields when the form is not valid.
   */
  _prepareFormForPost() {
    if (isEmptyUser(this.model().user)) {
      this._patch({ user: currentUser(), booked_by: currentUser() });
    }
    if (this.model().all_day && this.model().date) {
      const { date, duration, date_end } = this._allDayTimeRange(this.model().date);
      this._patch({ date, duration, date_end });
    }
    this._patch({ booking_type: this._formBookingType() });
    if (!this.form().valid()) {
      const invalid_fields = getInvalidSignalFields(this.form, this.model, this._invalid_field_mappings());
      throw i18n("FORM.INVALID_FIELDS", {
        field_list: invalid_fields.join(", ")
      });
    }
  }
  /**
   * Check that the booking can be saved: resource availability, booking
   * rules and recurring clashes. With `ignore_check` only the
   * assigned-resource restriction applies.
   */
  async _checkBookingAllowed(request, period, timezone, ignore_check) {
    const type = request.booking_type || this._options().type;
    if (ignore_check) {
      await this._checkAssignedResourceRestriction(request.user_email, type);
      return;
    }
    if (type !== "visitor") {
      await this._checkResourceAvailable(request, type);
    }
    await this._checkResourceRules(request.resources, period.date, period.duration, request.user_email);
    await this._checkRecurringClashes(__spreadProps(__spreadValues(__spreadValues({}, request), period), { timezone }), type);
  }
  /**
   * Ask the user to pay for a new booking when payments are enabled, and
   * store the payment ID on `value`. Throws when the user cancels, so
   * callers do not report a saved booking. Resolves `null` when the
   * booking has no price. Changes to saved
   * bookings and group bookings are not charged. A group booking saves one
   * booking for each member, and has no combined checkout yet.
   */
  async _takePayment(value, booking, period) {
    if (booking.id || this._options().group)
      return null;
    if (!this._payments.can_checkout)
      return null;
    const resources = value.resources?.length ? value.resources : [{ id: value.asset_id, name: value.asset_name }];
    const result = await this._payments.checkout({
      description: value.asset_name || value.title || "",
      items: bookingLineItems({
        type: value.booking_type || this._options().type,
        date: period.date,
        duration: period.duration,
        resources: resources.map((resource2) => ({
          id: resource2?.id,
          name: resource2?.name || resource2?.display_name,
          zone_id: resource2?.zone_id || resource2?.zone?.id
        }))
      })
    });
    if (result.status === "cancelled") {
      throw i18n("PAYMENTS.PAYMENT_CANCELLED");
    }
    if (result.status === "free")
      return null;
    value.extension_data = __spreadProps(__spreadValues({}, value.extension_data), {
      payment_id: result.payment.id
    });
    return result.payment;
  }
  /** Take the authorized payment and link it to the saved booking */
  async _capturePayment(payment, booking) {
    await this._payments.capture(payment, { type: "booking", id: booking.id }).catch((e) => notifyError(i18n("PAYMENTS.CAPTURE_FAILED", {
      error: errorMessage(e) || e
    })));
  }
  /** Org, region, building and level zones of the first selected resource.
   * Uses the active building when the resource has no known level. */
  _saveZones(resources) {
    const zone = this._org.levelWithID(resources[0]?.zone_id) || resources[0]?.zone;
    return zone && zone instanceof Object ? unique([
      this._org.organisation?.id,
      this._org.region?.id,
      zone.parent_id,
      zone.id
    ]) : [
      this._org.organisation?.id,
      this._org.region?.id,
      this._org.building?.id
    ];
  }
  /** Limit the end of a recurring booking to the type's available period. */
  _clampRecurrenceEnd(value) {
    if (!value.recurrence_type || value.recurrence_type === "none")
      return;
    const type = value.booking_type;
    const available_days = this._settings.get(`app.${type}s.available_period`) || this._settings.get(`app.${type}.available_period`) || (type === "parking" ? 7 : 90);
    const available_period = getUnixTime(endOfDay(addDays(Date.now(), available_days)));
    if (!value.recurrence_end || value.recurrence_end > available_period) {
      value.recurrence_end = available_period;
    }
  }
  /** Convert a failed save into the error that `postForm` throws. A
   * permission failure also reverts the saved host change. */
  async _saveFailure(e) {
    this._loading.set("");
    const error = e?.error || e;
    const failure = e?.status ? {
      message: this._error_message(await responseErrorMessage(e)),
      status: e.status
    } : error;
    if (this._isPermissionError(failure))
      this._clearSavedHostChange();
    throw failure;
  }
  /**
   * Save the asset requests of a saved booking. The booking record exists
   * by this point, so a new booking is removed again when this fails.
   * Otherwise the user is told the booking failed while the record stays
   * visible in concierge.
   */
  async _saveAssetRequests(result, value, booking, zones) {
    const is_new_booking = !booking.id && !value.id;
    try {
      const requests = await validateAssetRequestsForResource(__spreadProps(__spreadValues({}, result), { from_booking: true }), {
        date: value.date,
        duration: value.duration,
        all_day: value.all_day,
        host: value.booked_by_email,
        zones
      }, value.assets);
      if (!requests)
        throw i18n("BOOKINGS.ASSETS_INVALID_ERROR");
      await requests();
    } catch (e) {
      console.error("Couldn't update asset requests", e);
      this._loading.set("");
      if (is_new_booking && result?.id) {
        await removeBooking(result.id).catch((err2) => console.error("Failed to rollback booking", err2));
      }
      throw e?.status === 409 ? i18n("BOOKINGS.ASSETS_CLASH_ERROR") : errorMessage(e?.error || e) || i18n("BOOKINGS.ASSETS_INVALID_ERROR");
    }
  }
  setting(key) {
    return this.settingForType(this._options().type, key);
  }
  /**
   * Resolve a setting for a specific booking type. Prefer this over `setting()`
   * when the relevant type is known (e.g. at submission), since this service is
   * a shared singleton and `setting()` resolves against whichever flow's
   * `_options().type` happens to be active.
   */
  settingForType(type, key) {
    return this._settings.get(`app.${type}.${key}`) ?? this._settings.get(`app.${type}s.${key}`) ?? this._settings.get(`app.bookings.${key}`);
  }
  /** Whether auto-allocation is enabled for the current booking type */
  get auto_allocation() {
    return !!this.setting("auto_allocation");
  }
  /**
   * Auto-allocate a desk from the active building.
   * Prefers desks with tags and homebase matching the user's groups, then
   * picks the level with the most available desks and selects one at random.
   */
  async autoAllocateDesk() {
    const available = await this.listAvailableResources();
    if (!available?.length) {
      throw i18n("BOOKINGS.DESK_AVAILABLE_ERROR");
    }
    const selected = pickAutoAllocatedResource(preferredAllocationPool(available, currentUser()?.groups || []));
    this._patch({
      resources: [selected],
      asset_id: selected.id,
      asset_name: selected.name || selected.id,
      map_id: selected.map_id || selected.id,
      booking_asset: selected,
      zones: this._assetZones(selected.zone)
    });
  }
  async postFormForGroup() {
    const { members, group, type } = this._options();
    if (!group)
      throw i18n("BOOKINGS.GROUP_NOT_SET");
    const rollback_on_group_error = this.setting("rollback_group_bookings") === true;
    localStorage.removeItem(STORAGE_KEYS.last_group_booking_errors);
    const member_list = members || [];
    const extra_members = member_list.filter((_) => _.email !== currentUser().email);
    if (extra_members.length <= 0)
      throw i18n("BOOKINGS.GROUP_NO_MEMBERS");
    const form2 = this.model();
    const group_members = unique([currentUser(), ...extra_members], "email");
    const resources = await this._resolveDeskGroupResources(group_members, form2);
    const unavailable_errors = [];
    const booking_failures = [];
    const available = await Promise.all(group_members.map(async (member, idx) => {
      const resource2 = resources[idx];
      if (!resource2) {
        const message = i18n("BOOKINGS.GROUP_MEMBER_NO_RESOURCE");
        unavailable_errors.push(`${member.name || member.email}: ${message}`);
        booking_failures.push({
          email: member.email,
          name: member.name || member.email,
          error: message
        });
        return false;
      }
      try {
        return await this._checkResourceAvailable(__spreadProps(__spreadValues({}, form2), {
          asset_id: resource2.id,
          user_email: member.email
        }), type);
      } catch (error) {
        const message = this._error_message(error);
        unavailable_errors.push(`${member.name || member.email}: ${message}`);
        booking_failures.push({
          email: member.email,
          name: member.name || member.email,
          asset_id: resource2.id,
          asset_name: resource2.name || resource2.id,
          error: message
        });
        return false;
      }
    }));
    const unavailable = group_members.filter((_, idx) => !available[idx]);
    const group_name = groupName();
    const group_error = i18n("BOOKINGS.GROUP_SOME_HAVE_BOOKINGS", {
      members: unavailable.map((_) => _.name || _.email)?.join(", ")
    });
    let user_booking = null;
    const booking_ids = [];
    const booking_errors = [];
    let parent_id = "";
    try {
      if (available.some((_) => _)) {
        const group_booking = await this.createGroupContainerBooking(form2, group_name, group_members, type);
        parent_id = group_booking.id;
        if (parent_id)
          booking_ids.push(parent_id);
      }
      for (let i = 0; i < group_members.length; i++) {
        if (!available[i])
          continue;
        const user = group_members[i];
        const asset = resources[i];
        const assets = user.email == currentUser().email ? form2.assets : [];
        const zones = unique([
          this._org.organisation?.id,
          this._org.region?.id,
          asset?.zone?.parent_id,
          asset?.zone?.id,
          ...form2.zones
        ].filter((_) => _));
        this._patch(__spreadProps(__spreadValues(__spreadProps(__spreadValues({}, form2), {
          assets,
          parent_id,
          user,
          user_email: user.email,
          user_id: user.id
        }), this._resourceFormData(asset)), {
          group: group_name,
          zones
        }));
        const bkn = await this.postForm(true, false).catch((error) => {
          const message = this._error_message(error);
          const error_message = `${user.name || user.email}: ${message}`;
          if (rollback_on_group_error)
            throw error_message;
          booking_errors.push(error_message);
          booking_failures.push({
            email: user.email,
            name: user.name || user.email,
            asset_id: asset.id,
            asset_name: asset.name || asset.id,
            error: message
          });
          return null;
        });
        if (bkn?.id)
          booking_ids.push(bkn.id);
        if (bkn?.user_email?.toLowerCase() === currentUser().email?.toLowerCase())
          user_booking = bkn;
      }
      if (unavailable.length) {
        const unavailable_error = unavailable_errors.length ? unavailable_errors.join("\n") : group_error;
        if (rollback_on_group_error) {
          await rollbackGroupBookings(booking_ids);
          throw unavailable_error;
        }
        notifyWarn(unavailable_error);
      }
      if (booking_errors.length) {
        notifyWarn(booking_errors.join("\n"));
      }
    } catch (error) {
      if (rollback_on_group_error && booking_ids.length) {
        await rollbackGroupBookings(booking_ids);
      }
      throw this._error_message(error);
    }
    if (user_booking) {
      this.last_success = user_booking;
      sessionStorage.setItem(STORAGE_KEYS.last_booked_booking, JSON.stringify(user_booking));
    }
    if (booking_ids.length > 1) {
      localStorage.setItem(STORAGE_KEYS.last_group_booking_ids, JSON.stringify(booking_ids));
    }
    if (booking_failures.length) {
      localStorage.setItem(STORAGE_KEYS.last_group_booking_errors, JSON.stringify(booking_failures));
    }
    this._finishGroupFlow(type);
    return user_booking;
  }
  async postFormForVisitorGroup() {
    const { members, group } = this._options();
    if (!group)
      throw i18n("BOOKINGS.GROUP_NOT_SET");
    if (!members?.length)
      throw i18n("BOOKINGS.GROUP_NO_MEMBERS");
    const rollback_on_group_error = this.setting("rollback_group_bookings") === true;
    const form2 = this.model();
    const group_name = groupName();
    const booking_ids = [];
    const invited = [];
    let parent_id = "";
    let first_booking = null;
    try {
      const group_booking = await this.createGroupContainerBooking(form2, group_name, members, "visitor");
      parent_id = group_booking.id;
      if (parent_id)
        booking_ids.push(parent_id);
      for (const visitor of members) {
        if (!visitor.email)
          continue;
        this._patch(visitorMemberPatch(visitor, form2, {
          id: "",
          parent_id,
          group_name,
          fallback_zones: this._booking()?.zones,
          org_zones: [
            this._org.organisation?.id,
            this._org.region?.id
          ]
        }));
        const bkn = await this.postForm(true, false).catch((error) => {
          throw `${visitor.name || visitor.email}: ${this._error_message(error)}`;
        });
        if (bkn?.id)
          booking_ids.push(bkn.id);
        if (bkn?.id)
          invited.push(visitor);
        if (bkn?.id && !first_booking)
          first_booking = bkn;
      }
    } catch (error) {
      const rolled_back = rollback_on_group_error && booking_ids.length;
      if (rolled_back)
        await rollbackGroupBookings(booking_ids);
      const remaining = rolled_back ? members : members.filter((_) => !invited.includes(_));
      this._patch({ assets: remaining });
      this.setOptions({ members: remaining });
      if (!rolled_back && invited.length) {
        throw i18n("BOOKINGS.VISITOR_GROUP_PARTIAL", {
          names: invited.map((_) => _.name || _.email).join(", "),
          error: this._error_message(error)
        });
      }
      throw this._error_message(error);
    }
    this._finishGroupFlow("visitor");
    return first_booking;
  }
  async loadGroupSiblings(booking) {
    if (!booking?.id)
      return [];
    const stored_booking = this._booking();
    const lookup_booking = stored_booking?.id === booking.id ? stored_booking : booking;
    const parent_id = lookup_booking.parent_id || lookup_booking.id;
    const group_ref = `${lookup_booking.group || ""}`.trim();
    const legacy_group = `${lookup_booking.description || ""}`.startsWith("grp-") ? lookup_booking.description : "";
    const { type } = this._options();
    const list = await queryBookings({
      period_start: getUnixTime(lookup_booking.date),
      period_end: getUnixTime(addMinutes(lookup_booking.date, lookup_booking.duration)),
      type,
      include_booked_by: true
    });
    return list.filter((b) => b.status !== "cancelled" && (b.id === parent_id || b.parent_id === parent_id || !!group_ref && `${b.group || ""}`.trim() === group_ref || !!legacy_group && b.description === legacy_group));
  }
  async loadGroupMembersForBooking(booking) {
    if (!booking?.id)
      return [];
    const type = this._options().type || booking.booking_type || "desk";
    const is_visitor = type === "visitor";
    const sibling_list = await this.loadGroupSiblings(booking);
    if (sibling_list.length) {
      return mapGroupMembersFromBookings(sibling_list, is_visitor);
    }
    return mapGroupMembersFromExtension(booking.extension_data?.group_members || [], is_visitor);
  }
  /**
   * Set the `group` and `members` options when the user edits a group
   * booking. Does nothing for other bookings. The members are empty when
   * they fail to load, so the save fails. It does not save the booking of
   * the organiser only. Pass `isCancelled` to skip the update when the
   * caller has gone.
   */
  async restoreGroupMembers(booking, isCancelled = () => false) {
    if (!booking?.id || !isGroupBooking(booking))
      return;
    const members = await this.loadGroupMembersForBooking(booking).catch(() => []);
    if (isCancelled())
      return;
    this.setOptions({ group: true, members });
  }
  async editFormForGroup(existing_siblings) {
    const { members, type } = this._options();
    if (!members?.length)
      throw i18n("BOOKINGS.GROUP_NO_MEMBERS");
    const form2 = this.model();
    const base_form = __spreadProps(__spreadValues({}, form2), { id: "" });
    let parent_id = form2.parent_id || form2.id;
    const group_name = groupName(form2.group);
    const is_visitor = type === "visitor";
    const needs_group_container_parent = is_visitor && !form2.parent_id;
    const has_group_container_parent = !!form2.parent_id && !existing_siblings.some((s) => s.id === form2.parent_id);
    const { sibling_map, to_delete } = matchGroupSiblings(existing_siblings, members, is_visitor);
    await this._removeGroupSiblings(to_delete, is_visitor);
    const desk_resources = !is_visitor && type === "desk" ? await this._resolveDeskGroupResources(members, form2, [
      ...existing_siblings.filter((s) => !to_delete.find((item) => item.id === s.id))
    ]) : [];
    let first_result = null;
    try {
      if (needs_group_container_parent) {
        const group_booking = await this.createGroupContainerBooking(form2, group_name, members, type);
        parent_id = group_booking.id;
      } else if (has_group_container_parent) {
        await this.saveGroupContainerBooking(form2, group_name, members, type, parent_id);
      }
      for (let index = 0; index < members.length; index++) {
        const member = members[index];
        if (!member.email)
          continue;
        const existing = sibling_map[member.email];
        const booking_id = existing?.id || "";
        if (is_visitor) {
          this._patch(visitorMemberPatch(member, base_form, {
            id: booking_id,
            parent_id: booking_id === parent_id ? "" : parent_id,
            group_name,
            existing_zones: existing?.zones,
            fallback_zones: this._booking()?.zones,
            org_zones: [
              this._org.organisation?.id,
              this._org.region?.id
            ]
          }));
        } else {
          const asset = desk_resources[index];
          this._patch(__spreadValues(__spreadProps(__spreadValues({}, base_form), {
            id: booking_id,
            parent_id: booking_id === parent_id ? "" : parent_id,
            group: group_name,
            user: member,
            user_email: member.email,
            user_id: member.id
          }), asset ? this._resourceFormData(asset) : {}));
        }
        const bkn = await this.postForm(true, false);
        if (!first_result)
          first_result = bkn;
      }
    } catch (error) {
      throw this._error_message(error);
    }
    this._finishGroupFlow(type);
    return first_result;
  }
  /**
   * Remove bookings of members dropped from a group. Removed visitors are
   * also removed from the linked event and marked `removed_from_group`.
   */
  async _removeGroupSiblings(to_delete, is_visitor) {
    for (const booking of to_delete) {
      const event = booking.linked_event;
      const event_id = event?.event_id || event?.id;
      if (is_visitor && event_id) {
        await removeEventGuest(event_id, new GuestUser({ email: booking.asset_id }), {
          system_id: event.system_id,
          calendar: event.resource_calendar
        });
      }
      if (is_visitor) {
        await updateBooking(booking.id, {
          extension_data: __spreadProps(__spreadValues({}, booking.extension_data), {
            removed_from_group: true
          })
        });
      }
      try {
        await removeBooking(booking.id);
      } catch (error) {
        if (is_visitor) {
          await updateBooking(booking.id, {
            extension_data: {
              removed_from_group: booking.extension_data?.removed_from_group ?? false
            }
          });
        }
        throw error;
      }
    }
  }
  /** Shared success tail for every group flow: reset, retag, show success. */
  _finishGroupFlow(booking_type) {
    this.clearForm();
    this._patch({ booking_type });
    this.setView("success");
  }
  _resourceFormData(asset) {
    return {
      resources: asset ? [asset] : [],
      booking_asset: asset || null,
      asset_id: asset?.id,
      asset_name: asset?.name || asset?.id,
      name: asset?.display_name || asset?.name || asset?.id,
      description: asset?.name || asset?.id,
      map_id: asset?.map_id || asset?.id,
      zones: this._assetZones(asset?.zone)
    };
  }
  /** Org, region, building and level zones of a resource on `zone`. */
  _assetZones(zone) {
    return (zone ? unique([
      this._org.organisation.id,
      this._org.region?.id,
      zone.parent_id,
      zone.id
    ]) : [this._org.organisation.id, this._org.region?.id]).filter((_) => _);
  }
  async createGroupContainerBooking(form2, group_name, members, resource_type) {
    return this.saveGroupContainerBooking(form2, group_name, members, resource_type);
  }
  async saveGroupContainerBooking(form2, group_name, members, resource_type, id = "") {
    const group_members = mapGroupMembers(resource_type, members);
    const _a = form2, { group_members: _stale_group_members } = _a, form_data = __objRest(_a, ["group_members"]);
    const zones = unique([
      ...form2.zones || [],
      this._org.organisation.id,
      this._org.region?.id
    ].filter((_) => _));
    return saveBooking(new Booking(__spreadProps(__spreadValues(__spreadProps(__spreadValues({}, formBookingData(form_data)), {
      id,
      parent_id: "",
      asset_id: group_name,
      asset_name: "Group Booking"
    }), resource_type === "visitor" ? { attendees: members } : {}), {
      booking_type: "group",
      type: "group",
      description: form2.title || "Group Booking",
      title: form2.title || "Group Booking",
      user_name: form2.user?.name || form2.user_name,
      user_email: form2.user?.email || form2.user_email,
      user_id: form2.user?.id || form2.user_id,
      approved: this._settings.get("app.bookings.no_approval") === true && currentUserCanApprove(),
      zones,
      extension_data: __spreadProps(__spreadValues({}, formExtensionData(form2.extension_data)), {
        group: group_name,
        group_members,
        group_resource_type: resource_type
      })
    })).toJSON()).catch((error) => {
      this._loading.set("");
      throw error;
    });
  }
  _error_message(error) {
    return errorMessage(error) || i18n("BOOKINGS.ERROR_GENERIC");
  }
  _isPermissionError(error) {
    const status = error?.status || error?.error?.status;
    if (status === 403)
      return true;
    const message = this._error_message(error).toLowerCase();
    return /forbidden|permission|authori[sz]ed|not permitted/.test(message);
  }
  _clearSavedHostChange() {
    const user = currentUser();
    if (!user)
      return;
    const host_data = {
      user,
      user_id: user.id,
      user_email: user.email,
      user_name: user.name
    };
    this._patch(host_data, { emitEvent: false });
    const saved_form = JSON.parse(sessionStorage.getItem(STORAGE_KEYS.booking_form) || "{}");
    sessionStorage.setItem(STORAGE_KEYS.booking_form, JSON.stringify(__spreadValues(__spreadValues({}, saved_form), host_data)));
  }
  _invalid_field_mappings() {
    const resource_label = this._resource_type_label();
    return {
      date: "Start Time",
      duration: "Duration",
      asset_id: resource_label
    };
  }
  /** The form's booking type, or the flow type when the form has none. */
  _formBookingType() {
    return knownBookingType(this.model().booking_type) || this._options().type;
  }
  _resource_type_label() {
    switch (this._formBookingType()) {
      case "desk":
        return "Desk";
      case "parking":
        return "Parking Space";
      case "locker":
        return "Locker";
      case "room":
      case "group-event":
        return "Room";
      case "visitor":
        return "Visitor";
      default:
        return "Resource";
    }
  }
  async checkQuestions() {
    if (this._settings.get("app.desks.ignore_questions") !== false)
      return;
    const ref = this._dialog.open(DeskQuestionsModalComponent);
    const result = await new Promise((resolve) => {
      const subs = [];
      const finish = (value) => {
        subs.forEach((s) => s.unsubscribe());
        resolve(value);
      };
      subs.push(ref.componentInstance.event.subscribe((event) => {
        if (event?.reason === "done")
          finish(event);
      }));
      subs.push(ref.closed.subscribe((event) => finish(event)));
    });
    if (result?.reason !== "done")
      throw "User cancelled";
    const form2 = ref.componentInstance.model();
    for (const key in form2) {
      if (form2[key])
        throw "User failed questionaire";
    }
    ref.close();
  }
  assignedResourceBooking(type) {
    const setting2 = this.settingForType(type, "assigned_resource_booking");
    return setting2 === "allow" || setting2 === "deny" || setting2 === "other_only" ? setting2 : "other_only";
  }
  /**
   * Enforce the assigned-resource restriction for any assignable resource type
   * (desk/parking/locker).
   *
   * `other_only` is evaluated here at submission so the form remains available
   * for booking on behalf of others. `deny` blanket-blocks the form in the UI.
   */
  async _checkAssignedResourceRestriction(user_email, type) {
    const is_self = !user_email || user_email.toLowerCase() === currentUser()?.email?.toLowerCase();
    const setting2 = this.assignedResourceBooking(type);
    if (setting2 === "allow")
      return true;
    if (setting2 === "deny" && !is_self && await this._computeHasAssignedResource(type)) {
      throw `You have an assigned ${type} and cannot book another ${type}.`;
    }
    if (await this._computeHasAssignedResource(type, user_email)) {
      throw `${is_self ? "You have" : "This user has"} an assigned ${type} and cannot book another ${type}.`;
    }
    return true;
  }
  /** Check if the given resource is available for the selected user to book */
  async _checkResourceAvailable({ id, asset_id, date, duration, all_day, user_email }, type) {
    if (!user_email)
      throw i18n("BOOKINGS.NO_USER");
    if (type === "group-event")
      return true;
    await this._checkAssignedResourceRestriction(user_email, type);
    const period = all_day ? this._allDayTimeRange(date) : { date, date_end: date + duration * 60 * 1e3 };
    const bookings = await queryBookings({
      period_start: getUnixTime(period.date),
      period_end: getUnixTime(period.date_end),
      type,
      email: user_email,
      limit: 1e3
    });
    const active_bookings = bookings.filter((_) => _.status !== "declined" && _.status !== "cancelled" && _.status !== "ended" && !_.rejected);
    if (active_bookings.find((_) => _.asset_id === asset_id && id !== _.id)) {
      throw i18n(asset_id.includes("@") ? "BOOKINGS.VISITOR_BOOKED" : "BOOKINGS.RESOURCE_BOOKED", { name: asset_id });
    }
    const is_self = user_email.toLowerCase() === currentUser()?.email?.toLowerCase();
    if (this.assignedResourceBooking(type) !== "allow" && active_bookings.some((_) => _.id !== id && _.extension_data?.is_assigned)) {
      throw `${is_self ? "You have" : "This user has"} an assigned ${type} and cannot book another ${type}.`;
    }
    const allowed_bookings = this._settings.get(`app.bookings.allowed_daily_${type}_count`) ?? 1;
    if (allowed_bookings > 0 && active_bookings.filter((_) => (
      // Staff make bay blockouts in their own name. They are not use.
      !isParkingBlockout(_) && _.user_email.toLowerCase() === (user_email || currentUser()?.email || "").toLowerCase() && _.id !== id
    )).length >= allowed_bookings) {
      const current = user_email === currentUser()?.email;
      throw i18n(current ? "BOOKINGS.CLASH_CURRENT_USER" : "BOOKINGS.CLASH_OTHER_USER", { name: user_email });
    }
    return true;
  }
  async _checkResourceRules(assets, date, duration, host) {
    const user = await this._loadBookingRulesHost(host);
    if (!assets?.length)
      return true;
    const rules = await this._holdNetwork(async () => {
      await this._whenSettled(this._booking_rules_resource);
      return this.booking_rules();
    });
    const resource_rules = assets?.filter((s) => s?.zone)?.map((space) => {
      const bld = this._org.buildings.find((b) => space.zone?.parent_id === b.id);
      return rulesForResource({
        date,
        duration,
        host: new User(user),
        resource: space
      }, rules[bld?.id] || []);
    });
    if (!resource_rules.every((_) => !_.hidden)) {
      throw i18n("BOOKINGS.RULES_HIDDEN", { type: this._options().type || "resource" }, assets.length);
    }
    return true;
  }
  _useCurrentUserForBookingRules() {
    return this._settings.get("app.bookings.force_current_user_for_booking_rules") === true || this._settings.get("app.basic_user_search") === false;
  }
  _bookingRulesHost(user) {
    const current_user2 = currentUser();
    if (this._useCurrentUserForBookingRules() || !user || user.email === current_user2.email) {
      return current_user2;
    }
    return user;
  }
  async _loadBookingRulesHost(host) {
    const current_user2 = currentUser();
    if (this._useCurrentUserForBookingRules() || current_user2.email === host) {
      return current_user2;
    }
    return users_exports.show({ id: host }).then(orThrow).catch(() => ({ email: host }));
  }
  /**
   * Check for clashing bookings in a recurring booking series
   * @param booking The booking to check for clashes
   * @param type The booking type
   * @returns true if no clashes or user confirmed to continue
   * @throws Error if first instance clashes or clashes not allowed
   */
  async _checkRecurringClashes(booking, type) {
    if (!booking.recurrence_type || booking.recurrence_type === "none") {
      return true;
    }
    const temp_booking = new Booking(__spreadProps(__spreadValues({}, booking), {
      booking_type: type
    }));
    const clashes = await findBookingClashes(temp_booking, {
      include_clash_time: true
    });
    if (!clashes?.length) {
      return true;
    }
    const sorted_clashes = [...clashes].sort((a, b) => a.booking_start - b.booking_start);
    const booking_start_unix = Math.floor(booking.date / 1e3);
    const first_clash = sorted_clashes[0];
    const is_first_instance_clash = first_clash.booking_start === booking_start_unix;
    if (is_first_instance_clash) {
      throw i18n("BOOKINGS.FIRST_INSTANCE_CLASH");
    }
    const allow_clashes = this.setting("allow_recurring_instance_clashes") ?? true;
    if (!allow_clashes) {
      throw i18n("BOOKINGS.RECURRING_CLASHES_NOT_ALLOWED", {
        count: clashes.length
      });
    }
    const result = await openRecurringClashModal({ clashes: sorted_clashes }, this._dialog);
    if (result?.reason !== "done") {
      throw "User cancelled";
    }
    return true;
  }
  async _recurringBookedResourceList(resources, zones, value) {
    const effective_timezone = this.timezone || value.timezone;
    const booking = new Booking(__spreadProps(__spreadValues({}, value), {
      booking_type: "desk",
      zones: [zones],
      asset_ids: resources.map((_) => _.id),
      timezone: effective_timezone
    }));
    const key = JSON.stringify({
      date: booking.date,
      duration: booking.duration,
      timezone: effective_timezone,
      recurrence_type: booking.recurrence_type,
      recurrence_end: booking.recurrence_end,
      zones,
      asset_ids: resources.map((_) => _.id)
    });
    const existing = this._recurring_clash_requests.get(key);
    if (existing)
      return existing;
    const request = findBookingClashes(booking).then((ids) => ids).catch(() => []).finally(() => this._recurring_clash_requests.delete(key));
    this._recurring_clash_requests.set(key, request);
    return request;
  }
  /** Load the locker resources for the active building or region */
  _loadLockerResources(options = {}) {
    const use_region = this._settings.get("app.use_region");
    const scope_id = use_region ? this._org.region?.id : this._org.building?.id;
    return loadLockerResources(this._org, scope_id, options);
  }
  /** Load parking spaces for the active building or region. */
  loadParkingResources(options = {}) {
    return loadParkingResources(this._org, this._settings.get("app.use_region"), options);
  }
  /** Load desk resources from the assets API for the active scope. */
  async loadDeskResources() {
    const desks = await loadDeskResources(this._org, this._settings.get("app.use_region"));
    this._migrateFavouriteDesks(desks);
    return desks;
  }
  /**
   * Favourites saved before desks moved to assets reference the old desk id,
   * which migrated desk assets keep as their `place_id` or map id. Point
   * them at the asset.
   */
  _migrateFavouriteDesks(desks) {
    const favourites = this._settings.get(SETTING_KEYS.FAVORITE_DESKS) || [];
    if (!favourites.length)
      return;
    const updated = unique(favourites.map((id) => findDeskByLegacyId(desks, id)?.id || id));
    if (updated.join() === favourites.join())
      return;
    this._settings.saveUserSetting(SETTING_KEYS.FAVORITE_DESKS, updated);
  }
  /** Load the resources of the given metadata `type`, e.g. `desks`. */
  async loadResourceList(type) {
    if (type === "desks" && this._settings.get("app.desks.use_assets")) {
      return this.loadDeskResources();
    }
    return loadMetadataResources(this._org, type, this._settings.get("app.use_region"));
  }
  /** Find resources near the map element `id`. Kept on the service so tests
   * can stub map lookups. */
  _getNearbyResources(map_url, id, resources, count, reserved_ids = /* @__PURE__ */ new Set()) {
    return nearbyResources(map_url, id, resources, count, reserved_ids);
  }
  async _resolveDeskGroupResources(group_members, form2, existing_siblings = []) {
    const available_resources = await this.listAvailableResources();
    const all_resources = await this.listResources();
    const preferred_id = `${form2.map_id || form2.asset_id || ""}`;
    const existing_map = {};
    for (const booking of existing_siblings) {
      if (booking.user_email)
        existing_map[booking.user_email] = booking;
    }
    const selected_resource = findResourceById(available_resources, preferred_id);
    const preferred_resource = selected_resource || (existing_siblings.length ? findResourceById(all_resources, preferred_id) : null);
    if (!selected_resource && !existing_siblings.length) {
      throw i18n("BOOKINGS.DESK_AVAILABLE_ERROR");
    }
    const anchor_resource = preferred_resource || findResourceById(all_resources, existing_siblings[0]?.asset_id || "");
    const level = this._org.levelWithID([anchor_resource?.zone?.id]);
    if (!level?.map_id) {
      throw i18n("BOOKINGS.GROUP_MAP_UNAVAILABLE");
    }
    const reserved_ids = /* @__PURE__ */ new Set();
    const resolved = group_members.map((member) => {
      const booking = existing_map[member.email];
      const resource_id = member.email === currentUser().email ? preferred_id : booking?.asset_id || "";
      const resource2 = findResourceById(all_resources, resource_id) || findResourceById(available_resources, resource_id);
      if (!resource2 || resourceReserved(resource2, reserved_ids)) {
        return null;
      }
      reserveResource(resource2, reserved_ids);
      return resource2;
    });
    const missing_count = resolved.filter((_) => !_).length;
    const nearby_resources = missing_count ? await this._getNearbyResources(level.map_id, anchor_resource?.map_id || anchor_resource?.id || preferred_id, available_resources, missing_count, reserved_ids) : [];
    let available = resolved.filter((_) => !!_).length;
    let nearby_index = 0;
    const final_resources = resolved.map((resource2) => {
      if (resource2)
        return resource2;
      const next_resource = nearby_resources[nearby_index++];
      if (next_resource)
        available++;
      return next_resource || null;
    });
    if (final_resources.some((_) => !_)) {
      throw i18n("BOOKINGS.GROUP_INSUFFICIENT_RESOURCES", {
        available,
        members: group_members.length
      }, available);
    }
    return final_resources;
  }
  static {
    this.\u0275fac = function BookingFormService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BookingFormService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BookingFormService, factory: _BookingFormService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookingFormService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/bookings/src/lib/parking.service.ts
var ParkingService = class _ParkingService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._loading = signal(
      [],
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._users = signal(
      [],
      ...ngDevMode ? [{ debugName: "_users" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._has_booking = signal(
      false,
      ...ngDevMode ? [{ debugName: "_has_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booked_space = signal(
      null,
      ...ngDevMode ? [{ debugName: "_booked_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._home_building_id = signal(
      null,
      ...ngDevMode ? [{ debugName: "_home_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_bookings = signal(
      false,
      ...ngDevMode ? [{ debugName: "_load_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._loading().length > 0,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.levels = computed(
      () => {
        const levels = this._org.level_list();
        if (this._settings.get("app.use_region")) {
          const blds = this._org.buildingsForRegion();
          const bld_ids = blds.map((bld) => bld.id);
          return levels.filter((lvl) => bld_ids.includes(lvl.parent_id) && lvl.tags.includes("parking")).map((lvl) => __spreadProps(__spreadValues({}, lvl), {
            display_name: `${blds.find((_) => _.id === lvl.parent_id)?.display_name} - ${lvl.display_name}`
          }));
        }
        return levels.filter((lvl) => lvl.parent_id === this._org.building.id && lvl.tags.includes("parking"));
      },
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level_ids = computed(() => this.levels().map((lvl) => lvl.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_level_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._building_id = computed(
      () => this._org.active_building()?.id || "",
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_ids = computed(() => this._spaces().map((space) => space.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_space_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._home_params = computed(() => ({
      restrict: !!this._settings.get("app.parking.restrict_home_location"),
      use_assets: !!this._settings.get("app.desks.use_assets"),
      // Read the user here, so the scan runs again when the user loads
      email: userSignal()().email,
      building_ids: this._org.building_list().map((bld) => bld.id),
      building_id: this._building_id()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_home_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this.spaces = this._spaces.asReadonly();
    this.users = this._users.asReadonly();
    this.has_booking = this._has_booking.asReadonly();
    this.assigned_space = computed(
      () => {
        const email2 = userSignal()()?.email?.toLowerCase();
        if (!email2)
          return void 0;
        return this._spaces().find((_) => _.assigned_to?.toLowerCase() === email2);
      },
      ...ngDevMode ? [{ debugName: "assigned_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user_details = computed(
      () => {
        const email2 = userSignal()()?.email?.toLowerCase();
        if (!email2)
          return void 0;
        return this._users().find((_) => _.email?.toLowerCase() === email2);
      },
      ...ngDevMode ? [{ debugName: "user_details" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deny_parking_access = computed(
      () => !!this.user_details()?.deny,
      ...ngDevMode ? [{ debugName: "deny_parking_access" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.booked_space = this._booked_space.asReadonly();
    this.home_building_id = this._home_building_id.asReadonly();
    this.is_home_location = computed(
      () => {
        if (!this._settings.get("app.parking.restrict_home_location"))
          return false;
        const home_id = this._home_building_id();
        const bld = this._org.active_building();
        return !!home_id && bld?.id === home_id;
      },
      ...ngDevMode ? [{ debugName: "is_home_location" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect((onCleanup) => {
      const level_ids = this._level_ids();
      if (!level_ids.length)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadSpaces(level_ids, signal2));
    });
    effect((onCleanup) => {
      const building_id = this._building_id();
      if (!building_id)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadUsers(building_id, signal2));
    });
    effect((onCleanup) => {
      const { restrict, use_assets, email: email2 } = this._home_params();
      if (!restrict)
        return this._home_building_id.set(null);
      let active = true;
      onCleanup(() => active = false);
      untracked(() => assignedDeskBuilding(this._org, email2, use_assets).then((id) => active && this._home_building_id.set(id)));
    });
    effect((onCleanup) => {
      const space_ids = this._space_ids();
      if (!this._load_bookings() || !space_ids.length)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadBookings(this._spaces(), signal2));
    });
  }
  loadBookings() {
    this._load_bookings.set(true);
  }
  /** Signal that aborts when the effect runs again or is destroyed */
  _abortOnCleanup(onCleanup) {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    return controller.signal;
  }
  async _loadSpaces(level_ids, signal2) {
    this._loading.set([...this._loading(), "spaces"]);
    const spaces = await queryParkingSpacesForZones(level_ids, {
      signal: signal2
    }).catch(() => null).finally(() => this._loading.set(this._loading().filter((_) => _ !== "spaces")));
    if (spaces && !signal2.aborted)
      this._spaces.set(spaces);
  }
  async _loadUsers(building_id, signal2) {
    this._loading.set([...this._loading(), "users"]);
    const users = await queryParkingUsers(building_id, {
      signal: signal2
    }).catch(() => null).finally(() => this._loading.set(this._loading().filter((_) => _ !== "users")));
    if (users && !signal2.aborted)
      this._users.set(users);
  }
  async _loadBookings(spaces, signal2) {
    const bookings = await queryBookings({
      period_start: getUnixTime(startOfDay(Date.now())),
      period_end: getUnixTime(endOfDay(Date.now())),
      type: "parking"
    }, { signal: signal2 });
    if (signal2.aborted)
      return;
    this._has_booking.set(bookings.length > 0);
    const booked_spaces = bookings.map((booking) => spaces.find((space) => space.id === booking.asset_id)).filter((space) => !!space);
    this._booked_space.set(booked_spaces[0] || null);
  }
  static {
    this.\u0275fac = function ParkingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ParkingService, factory: _ParkingService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/explore/src/lib/explore-booking-rules.ts
function jsonNumber(value) {
  if (typeof value === "number")
    return value;
  if (typeof value === "string" && value.trim() && !isNaN(+value)) {
    return +value;
  }
  return void 0;
}
function jsonRange(value) {
  if (!Array.isArray(value) || value.length !== 2)
    return void 0;
  const [start, end] = value;
  return typeof start === "number" && typeof end === "number" ? [start, end] : void 0;
}
function toConditions(data) {
  const conditions = {};
  for (const key of [
    "groups",
    "locations",
    "resource_ids",
    "tags"
  ]) {
    if (Array.isArray(data[key]))
      conditions[key] = jsonStrings(data[key]);
  }
  for (const key of ["min_length", "max_length"]) {
    const value = jsonNumber(data[key]);
    if (value !== void 0)
      conditions[key] = value;
  }
  for (const key of ["is_before", "is_after"]) {
    const value = data[key];
    if (typeof value === "string")
      conditions[key] = value;
  }
  for (const key of ["is_between", "is_period"]) {
    const value = jsonRange(data[key]);
    if (value)
      conditions[key] = value;
  }
  return conditions;
}
function toBookingRuleset(data) {
  const rules_data = jsonRecord(data["rules"]);
  const rules = {};
  for (const key of ["auto_approve", "hidden"]) {
    const value = rules_data[key];
    if (typeof value === "boolean")
      rules[key] = value;
  }
  const { id, name, zone } = data;
  return __spreadProps(__spreadValues(__spreadValues({}, typeof id === "string" ? { id } : {}), typeof name === "string" ? { name } : {}), {
    zone: typeof zone === "string" ? zone : "",
    rules,
    conditions: toConditions(jsonRecord(data["conditions"]))
  });
}
function bookingRulesetsFromJson(details) {
  return jsonRecords(details).map(toBookingRuleset);
}
function loadBookingRules(building_id, type, options = {}) {
  const name = `${type}_booking_rules`;
  return metadata_exports.show({ id: building_id, name }, { signal: options.signal }).then(orThrow).then((data) => bookingRulesetsFromJson(data[name]?.details)).catch(() => []);
}

// libs/users/src/lib/guests.fn.ts
var GUEST_ENDPOINT = "/api/staff/v1/guests";
var get = (path) => placeFetchJson(path);
async function searchGuests(q, options = {}) {
  const query5 = toQueryString({ q });
  const list = await placeFetchJson(`${GUEST_ENDPOINT}${q ? "?" + query5 : ""}`, { signal: options.signal });
  return list.map((item) => new GuestUser(item));
}
async function showGuest(id) {
  return new GuestUser(await get(`${GUEST_ENDPOINT}/${encodeURIComponent(id)}`));
}

// libs/users/src/lib/staff.fn.ts
var STAFF_ENDPOINT = "/api/staff/v1/people";
var STAFF_PAGES_MAX = 20;
function nextLink(header) {
  for (const part of (header || "").split(",")) {
    const match = /<([^>]*)>\s*;\s*rel="?next"?/.exec(part);
    if (match)
      return match[1];
  }
  return "";
}
async function searchStaff(q, options = {}) {
  const { signal: signal2 } = options;
  const exclude_guests = options.exclude_guests ?? setting("app.staff_search_exclude_guests") === true;
  const fields = [
    "id",
    "name",
    "email",
    "username",
    "organisation",
    "department"
  ];
  const query5 = toQueryString(__spreadValues({
    q,
    fields: [...fields, ...exclude_guests ? ["unmapped"] : []].join(",")
  }, exclude_guests ? { additional_fields: "userType" } : {}));
  let url = `${STAFF_ENDPOINT}${q || exclude_guests ? "?" + query5 : ""}`;
  const users = [];
  const visited = /* @__PURE__ */ new Set();
  const limit = 100;
  for (let page = 0; url && page < STAFF_PAGES_MAX; page++) {
    signal2?.throwIfAborted();
    const absolute_url = new URL(url, document.baseURI);
    if (absolute_url.origin !== location.origin || absolute_url.pathname.replace(/\/$/, "") !== STAFF_ENDPOINT || visited.has(absolute_url.href)) {
      throw new Error("Invalid staff directory pagination link");
    }
    visited.add(absolute_url.href);
    const response = await placeFetch(`${absolute_url.pathname}${absolute_url.search}`, { signal: signal2 });
    if (!response.ok) {
      throw Object.assign(new Error(response.statusText), {
        status: response.status
      });
    }
    const list = await response.json();
    signal2?.throwIfAborted();
    for (const item of list) {
      const user_type = item.unmapped?.userType;
      const guest = typeof user_type === "string" ? user_type.toLowerCase() === "guest" : (item.username || "").toLowerCase().includes("#ext#");
      if (exclude_guests && guest)
        continue;
      users.push(new StaffUser(item));
      if (exclude_guests && users.length >= limit)
        return users;
    }
    if (!exclude_guests)
      return users;
    url = nextLink(response.headers.get("Link"));
  }
  return users;
}
async function searchStaffByEmailPrefix(email_prefix) {
  const escaped_prefix = email_prefix.replace(/'/g, "''");
  const list = await staff_exports.query({ filter: `startsWith(mail,'${escaped_prefix}')` }).then(orThrow);
  return list.map((item) => new StaffUser(item));
}
async function showStaff(id) {
  return new StaffUser(await staff_exports.show({ id }).then(orThrow));
}

// libs/users/src/lib/user.pipe.ts
var USER_LIST = [];
var INFLIGHT_REQUESTS = /* @__PURE__ */ new Map();
var EMPTY_USER2 = {};
async function fetchUser(user_id, lookup_mode) {
  if (lookup_mode === "email-prefix") {
    const email_prefix = user_id.split("@")[0];
    const [staff] = await searchStaffByEmailPrefix(email_prefix).catch(() => []);
    return staff ? new User({ name: staff.name, email: user_id }) : EMPTY_USER2;
  }
  let user = await showStaff(user_id).catch(() => null);
  if (user) {
    USER_LIST.push(user);
    return user;
  }
  user = await showGuest(user_id).catch(() => null);
  if (user) {
    USER_LIST.push(user);
    return user;
  }
  return EMPTY_USER2;
}
var UserPipe = class _UserPipe {
  /**
   * Get details of the user with the given ID
   * @param user_id ID or Email of the user
   * @param lookup_mode Whether to match the full ID or an email prefix
   */
  async transform(user_id, lookup_mode = "exact") {
    if (!user_id)
      return EMPTY_USER2;
    if (lookup_mode === "exact") {
      const user = USER_LIST.find(({ id, email: email2 }) => id === user_id || email2 === user_id);
      if (user)
        return user;
    }
    const lookup_key = `${lookup_mode}:${user_id}`;
    const existing = INFLIGHT_REQUESTS.get(lookup_key);
    if (existing)
      return existing;
    const request = fetchUser(user_id, lookup_mode).finally(() => INFLIGHT_REQUESTS.delete(lookup_key));
    INFLIGHT_REQUESTS.set(lookup_key, request);
    return request;
  }
  static {
    this.\u0275fac = function UserPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "user", type: _UserPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserPipe, [{
    type: Pipe,
    args: [{
      name: "user"
    }]
  }], null, null);
})();

// libs/explore/src/lib/explore-parking-info.component.ts
function ExploreParkingInfoComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "user");
    \u0275\u0275pipe(3, "async");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, \u0275\u0275pipeBind1(2, 1, ctx_r0.user()))?.name || ctx_r0.user(), " ");
  }
}
function ExploreParkingInfoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, ExploreParkingInfoComponent_Conditional_6_Conditional_3_Template, 4, 5, "div", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.status() === "not-bookable" ? \u0275\u0275pipeBind1(2, 2, "COMMON.STATUS_NOT_BOOKABLE") : ctx_r0.status(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.show_parking_users() && ctx_r0.user() ? 3 : -1);
  }
}
function ExploreParkingInfoComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 5)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 9);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "BOOKINGS.PARKING_PLATE_NUMBER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.plate_number() || "PLATE NO 1", " ");
  }
}
var ExploreParkingInfoComponent = class _ExploreParkingInfoComponent {
  constructor() {
    this._data = inject(MAP_FEATURE_DATA);
    this._element = inject(ElementRef);
    this._settings = inject(SettingsService);
    this.status = computed(
      () => this._data.assigned_to === this._data.user && this._data.user ? "reserved" : this._data.status,
      ...ngDevMode ? [{ debugName: "status" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user = signal(
      this._data.user,
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.name = signal(
      this._data.name || this._data.identifier,
      ...ngDevMode ? [{ debugName: "name" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_id = signal(
      this._data.map_id,
      ...ngDevMode ? [{ debugName: "map_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.plate_number = signal(
      this._data.plate_number,
      ...ngDevMode ? [{ debugName: "plate_number" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_parking_users = settingSignal("parking.show_users", false);
    this.show_status_details = settingSignal("parking.show_status_details", true);
    this.is_concierge = computed(
      () => this._settings.app_name.toLowerCase().includes("concierge"),
      ...ngDevMode ? [{ debugName: "is_concierge" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ExploreParkingInfoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreParkingInfoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreParkingInfoComponent, selectors: [["explore-parking-info"]], decls: 8, vars: 19, consts: [[1, "bg-base-300", "absolute", "top-1/2", "left-1/2", "rounded-lg", "rounded-tl-none!", "p-2", "text-left", "shadow-sm"], [1, "triangle", "absolute", "top-0.5", "left-0.5"], [1, "flex", "space-x-2"], [1, "flex", "min-w-24", "flex-col", "pl-1", "leading-tight"], [1, "whitespace-nowrap"], [1, "bg-base-100", "text-base-content", "relative", "flex", "h-full", "flex-col", "rounded-sm", "px-2", "leading-tight", "shadow-sm"], [1, "text-sm", "font-medium", "capitalize"], [1, "text-sm"], [1, "w-full", "pt-1", "text-center", "text-[0.625rem]", "font-medium", "whitespace-nowrap"], [1, "w-full", "pb-1", "text-center", "font-mono", "uppercase"]], template: function ExploreParkingInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275domElement(1, "div", 1);
        \u0275\u0275domElementStart(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275text(5);
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(6, ExploreParkingInfoComponent_Conditional_6_Template, 4, 4);
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(7, ExploreParkingInfoComponent_Conditional_7_Template, 6, 4, "div", 5);
        \u0275\u0275domElementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("bg-error!", ctx.show_status_details() && ctx.status() === "busy")("text-error-content!", ctx.show_status_details() && ctx.status() === "busy")("bg-warning!", ctx.show_status_details() && ctx.status() === "reserved")("text-warning-content!", ctx.show_status_details() && ctx.status() === "reserved")("bg-success!", ctx.show_status_details() && ctx.status() === "free")("text-success-content!", ctx.show_status_details() && ctx.status() === "free")("bg-neutral!", ctx.show_status_details() && ctx.status() === "not-bookable")("text-neutral-content!", ctx.show_status_details() && ctx.status() === "not-bookable");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.name());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_status_details() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_status_details() && ctx.is_concierge() && ctx.plate_number() ? 7 : -1);
      }
    }, dependencies: [AsyncPipe, TranslatePipe, UserPipe], styles: ["\n.triangle[_ngcontent-%COMP%] {\n  width: 0px;\n  height: 0px;\n  border-style: solid;\n  border-width: 0.5rem 0.5rem 0 0;\n  border-color: currentColor transparent transparent transparent;\n  transform: rotate(0deg);\n}\n/*# sourceMappingURL=explore-parking-info.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreParkingInfoComponent, [{
    type: Component,
    args: [{ selector: "explore-parking-info", template: `
        <div
            class="bg-base-300 absolute top-1/2 left-1/2 rounded-lg rounded-tl-none! p-2 text-left shadow-sm"
            [class.bg-error!]="show_status_details() && status() === 'busy'"
            [class.text-error-content!]="
                show_status_details() && status() === 'busy'
            "
            [class.bg-warning!]="
                show_status_details() && status() === 'reserved'
            "
            [class.text-warning-content!]="
                show_status_details() && status() === 'reserved'
            "
            [class.bg-success!]="show_status_details() && status() === 'free'"
            [class.text-success-content!]="
                show_status_details() && status() === 'free'
            "
            [class.bg-neutral!]="
                show_status_details() && status() === 'not-bookable'
            "
            [class.text-neutral-content!]="
                show_status_details() && status() === 'not-bookable'
            "
        >
            <div class="triangle absolute top-0.5 left-0.5"></div>
            <div class="flex space-x-2">
                <div class="flex min-w-24 flex-col pl-1 leading-tight">
                    <div class="whitespace-nowrap">{{ name() }}</div>
                    @if (show_status_details()) {
                        <div class="text-sm font-medium capitalize">
                            {{
                                status() === 'not-bookable'
                                    ? ('COMMON.STATUS_NOT_BOOKABLE' | translate)
                                    : status()
                            }}
                        </div>
                        @if (show_parking_users() && user()) {
                            <div class="text-sm">
                                {{ (user() | user | async)?.name || user() }}
                            </div>
                        }
                    }
                </div>
                @if (
                    show_status_details() && is_concierge() && plate_number()
                ) {
                    <div
                        class="bg-base-100 text-base-content relative flex h-full flex-col rounded-sm px-2 leading-tight shadow-sm"
                    >
                        <div
                            class="w-full pt-1 text-center text-[0.625rem] font-medium whitespace-nowrap"
                        >
                            {{ 'BOOKINGS.PARKING_PLATE_NUMBER' | translate }}
                        </div>
                        <div
                            class="w-full pb-1 text-center font-mono uppercase"
                        >
                            {{ plate_number() || 'PLATE NO 1' }}
                        </div>
                    </div>
                }
            </div>
        </div>
    `, imports: [AsyncPipe, TranslatePipe, UserPipe], styles: ["/* angular:styles/component:css;186a95b4c185bcd2753f7ef9d30513d06855e35c348eb8e66dff829f779ea78f;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-parking-info.component.ts */\n.triangle {\n  width: 0px;\n  height: 0px;\n  border-style: solid;\n  border-width: 0.5rem 0.5rem 0 0;\n  border-color: currentColor transparent transparent transparent;\n  transform: rotate(0deg);\n}\n/*# sourceMappingURL=explore-parking-info.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreParkingInfoComponent, { className: "ExploreParkingInfoComponent", filePath: "libs/explore/src/lib/explore-parking-info.component.ts", lineNumber: 95 });
})();

// libs/events/src/lib/event-form.ts
function withAttendeeFlags(attendees, flags) {
  if (!flags)
    return attendees;
  return attendees.map((user) => {
    const stored = flags[(user.email || "").toLowerCase()];
    if (!stored)
      return user;
    return new User(__spreadProps(__spreadValues({}, user), {
      extension_data: __spreadValues(__spreadValues({}, user.extension_data), readAttendeeFlags(stored))
    }));
  });
}
function attendeeFlagsFrom(attendees) {
  const flags = {};
  for (const attendee of attendees || []) {
    const email2 = (attendee.email || "").toLowerCase();
    if (!email2)
      continue;
    const entry = readAttendeeFlags(attendee.extension_data || {});
    if (Object.keys(entry).length)
      flags[email2] = entry;
  }
  return flags;
}
function eventFormValue(event = new CalendarEvent()) {
  return {
    id: event.id || "",
    ical_uid: event.ical_uid || "",
    host: event.host || event.organiser?.email || currentUser()?.email || "",
    organiser: event.organiser || { email: event.host || "" },
    creator: event.creator || currentUser()?.email || "",
    calendar: event.calendar || "",
    attendees: withAttendeeFlags(event.attendees || [], event.extension_data?.attendee_flags),
    resources: event.resources || [],
    title: event.title || "",
    body: event.body || "",
    private: event.private ?? false,
    date: event.date ?? 0,
    duration: event.duration ?? 0,
    all_day: event.all_day ?? false,
    date_end: event.date_end ?? 0,
    recurring: event.recurring ?? false,
    recurrence: event.recurrence ?? null,
    recurring_event_id: event.recurring_event_id || "",
    master: event.master ?? null,
    attachments: event.attachments ?? null,
    catering: event.extension_data?.catering || [],
    catering_notes: event.extension_data?.catering?.[0]?.notes || "",
    catering_charge_code: event.extension_data?.catering?.[0]?.charge_code || "",
    setup_time: event.setup_time || 0,
    breakdown_time: event.breakdown_time || 0,
    assets: event.extension_data?.assets || [],
    visitor_type: event.extension_data?.visitor_type ?? null,
    location: event.location || "",
    visibility: event.visibility || "normal",
    needs_space: true,
    needs_parking: event.extension_data?.needs_parking || false,
    event_type: event.extension_data?.event_type || "",
    category: event.extension_data?.category || "",
    tags: event.extension_data?.tags || [],
    update_master: false,
    system: event.system ?? null,
    attendance_type: event.extension_data?.attendance_type || "ONSITE",
    timezone: event.timezone || LOCAL_TIMEZONE,
    shared_event: event.extension_data?.shared_event || false,
    view_access: event.extension_data?.view_access || "OPEN",
    images: event.extension_data?.images || [],
    featured: event.extension_data?.featured || false,
    meeting_provider: event.meeting_provider || null
  };
}
function generateEventForm(event = new CalendarEvent(), settings, injector) {
  if (!event)
    event = new CalendarEvent();
  const lock_start_time = signal(
    !!event.id && (event.state === "started" || event.state === "in_progress"),
    ...ngDevMode ? [{ debugName: "lock_start_time" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const has_id = !!event.id;
  const notes_required = () => !!(settings?.get("app.events.catering_notes_required") || settings?.value("require_catering_notes"));
  const model2 = signal(
    eventFormValue(event),
    ...ngDevMode ? [{ debugName: "model" }] : (
      /* istanbul ignore next */
      []
    )
  );
  guardModelUndefinedWrites(model2, eventFormValue(new CalendarEvent()));
  const event_form = form(model2, (p) => {
    required(p.host);
    required(p.date);
    validate(p.duration, ({ value, valueOf }) => {
      const date = valueOf(p.date);
      return date && isAfter(Date.now(), addMinutes(date, value())) ? { kind: "duration" } : void 0;
    });
    required(p.catering_notes, {
      when: ({ valueOf }) => !!valueOf(p.catering)?.length && notes_required()
    });
    disabled(p.host, { when: () => has_id });
    disabled(p.organiser, { when: () => has_id });
    disabled(p.date, { when: () => lock_start_time() });
    disabled(p.assets, {
      when: ({ valueOf }) => !valueOf(p.resources)?.length
    });
    disabled(p.duration, {
      when: ({ valueOf }) => !!valueOf(p.all_day)
    });
  }, { injector });
  onFieldChange(model2, (v) => v.organiser, (organiser) => (
    // Coalesce to '' so the `host` sub-field is never removed from the
    // FieldTree (an undefined value breaks its `required`/`[formField]`).
    model2.update((m) => __spreadProps(__spreadValues({}, m), {
      host: organiser?.email ?? ""
    }))
  ), injector);
  onFieldChange(model2, (v) => v.resources, (resources) => model2.update((m) => __spreadProps(__spreadValues({}, m), {
    system: resources?.length ? resources[0] : null
  })), injector);
  onFieldChange(model2, (v) => v.date, (date) => {
    const recurrence = model2().recurrence;
    if (!recurrence?.pattern)
      return;
    if (recurrence._pattern !== "custom_display" && recurrence._pattern !== "none") {
      model2.update((m) => __spreadProps(__spreadValues({}, m), {
        recurrence: __spreadProps(__spreadValues({}, m.recurrence), {
          days_of_week: [new Date(date).getDay()]
        })
      }));
    }
  }, injector);
  const setCateringTime = () => {
    const value = model2();
    if (!value.catering?.length || !value.date)
      return;
    const event2 = {
      date: value.all_day ? startOfDay(value.date) : value.date,
      duration: value.all_day ? 24 * 60 : value.duration
    };
    if (value.catering.every((order) => +order.event?.date === +event2.date && order.event?.duration === event2.duration))
      return;
    model2.update((m) => __spreadProps(__spreadValues({}, m), {
      catering: (m.catering || []).map((order) => __spreadProps(__spreadValues({}, order), {
        event: event2
      }))
    }));
  };
  onFieldChange(model2, (v) => v.catering, setCateringTime, injector);
  const time_sync = setupFormTimeSync(model2, { on_time_change: setCateringTime }, injector);
  return { model: model2, form: event_form, time_sync, lock_start_time };
}

// libs/events/src/lib/event-form-changes.ts
var IGNORED_DETAIL_FIELDS = [
  "attendees",
  "body",
  "system",
  "date_end",
  "organiser",
  "recurrence",
  "resources"
];
function normaliseEventBody(body) {
  const template = document.createElement("template");
  template.innerHTML = body || "";
  const serialise = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || "").replace(/\u200b/g, "");
    }
    if (node.nodeType !== Node.ELEMENT_NODE)
      return "";
    const element = node;
    if (element.tagName === "BR")
      return "\n";
    const content = [...element.childNodes].map(serialise).join("");
    if (element.tagName === "DIV" || element.tagName === "P") {
      return `
${content}
`;
    }
    const tag = element.tagName.toLowerCase();
    const attributes = [...element.attributes].sort((a, b) => a.name.localeCompare(b.name)).map(({ name, value }) => ` ${name}="${value}"`).join("");
    return `<${tag}${attributes}>${content}</${tag}>`;
  };
  return [...template.content.childNodes].map(serialise).join("").replace(/[ \t]+\n|\n[ \t]+/g, "\n").replace(/\n+/g, "\n").trim();
}
function attendeeEmails2(value) {
  return value.attendees.map((_) => (_.email || _).toLowerCase());
}
function eventDetailsKey(value) {
  const details = Object.entries(value).filter(([key]) => !IGNORED_DETAIL_FIELDS.includes(key));
  const recurrence = value.recurrence;
  details.push(["body", normaliseEventBody(value.body)]);
  details.push(["host_email", value.organiser?.email || ""]);
  details.push([
    "recurrence",
    recurrence?.pattern && recurrence?._pattern !== "none" ? [
      recurrence.pattern,
      recurrence.interval || 1,
      [...recurrence.days_of_week || []].sort(),
      recurrence.nth_of_month || null,
      recurrence.start || null,
      recurrence.end || null,
      recurrence.occurrences || null
    ] : null
  ]);
  details.push([
    "space_ids",
    (value.resources || []).map((_) => (_.email || _.id || "").toLowerCase()).sort()
  ]);
  details.sort(([a], [b]) => a > b ? 1 : -1);
  return JSON.stringify(details);
}

// libs/events/src/lib/event-link-modal.component.ts
var EventLinkModalComponent = class _EventLinkModalComponent {
  constructor() {
    this._event = inject(DIALOG_DATA);
    this._dialog = inject(DialogRef);
    this.outlook_link = generateMicrosoftCalendarLink(this._event);
    this.google_link = generateGoogleCalendarLink(this._event);
    this.ical_link = generateCalendarFileLink(this._event);
    this.has_actioned = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_actioned" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  close() {
    if (!this.has_actioned()) {
      return notifyError("You need to select a calendar option to finish creating this booking");
    }
    this._dialog.close(true);
  }
  static {
    this.\u0275fac = function EventLinkModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EventLinkModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventLinkModalComponent, selectors: [["event-link-modal"]], decls: 28, vars: 25, consts: [[1, "w-full", "p-4", "pb-2"], [1, "relative", "flex", "flex-col", "items-center", "space-y-4", "p-4"], ["btn", "", "ripple", "", "target", "_blank", "rel", "noopener noreferer", 1, "inverse", "flex", "w-64", "items-center", "space-x-2", "rounded-sm", "p-2", "pr-4", 3, "click", "href"], ["src", "assets/icons/outlook.svg", 1, "w-6"], ["src", "assets/icons/gcal.svg", 1, "w-6"], [1, "text-xl"], ["btn", "", "ripple", "", 1, "w-64", 3, "click"], ["icon", "", "ripple", "", 1, "absolute", "top-2", "right-0", 3, "appDialogClose"]], template: function EventLinkModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275text(1);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 1)(4, "a", 2);
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_a_click_4_listener() {
          return ctx.has_actioned.set(true);
        });
        \u0275\u0275element(5, "img", 3);
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "a", 2);
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_a_click_9_listener() {
          return ctx.has_actioned.set(true);
        });
        \u0275\u0275element(10, "img", 4);
        \u0275\u0275elementStart(11, "span");
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "a", 2);
        \u0275\u0275pipe(15, "safe");
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_a_click_14_listener() {
          return ctx.has_actioned.set(true);
        });
        \u0275\u0275elementStart(16, "icon", 5);
        \u0275\u0275text(17, "download");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "span");
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "button", 6);
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_button_click_21_listener() {
          return ctx.close();
        });
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "button", 7);
        \u0275\u0275pipe(25, "translate");
        \u0275\u0275elementStart(26, "icon");
        \u0275\u0275text(27, "close");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 10, "BOOKINGS.LINK_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("href", ctx.outlook_link, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 12, "BOOKINGS.LINK_OUTLOOK"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", ctx.google_link, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, "BOOKINGS.LINK_GOOGLE"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", \u0275\u0275pipeBind2(15, 16, ctx.ical_link, "url"), \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 19, "BOOKINGS.LINK_ICAL"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 21, "COMMON.CLOSE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("appDialogClose", ctx.has_actioned());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(25, 23, "COMMON.CLOSE"));
      }
    }, dependencies: [IconComponent, DialogCloseDirective, TranslatePipe, SafePipe], styles: ["\n[_nghost-%COMP%] {\n  position: relative;\n}\n/*# sourceMappingURL=event-link-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventLinkModalComponent, [{
    type: Component,
    args: [{ selector: "event-link-modal", template: `
        <div class="w-full p-4 pb-2">
            {{ 'BOOKINGS.LINK_HEADER' | translate }}
        </div>
        <div class="relative flex flex-col items-center space-y-4 p-4">
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="outlook_link"
                target="_blank"
                rel="noopener noreferer"
                (click)="has_actioned.set(true)"
            >
                <img src="assets/icons/outlook.svg" class="w-6" />
                <span>{{ 'BOOKINGS.LINK_OUTLOOK' | translate }}</span>
            </a>
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="google_link"
                target="_blank"
                rel="noopener noreferer"
                (click)="has_actioned.set(true)"
            >
                <img src="assets/icons/gcal.svg" class="w-6" />
                <span>{{ 'BOOKINGS.LINK_GOOGLE' | translate }}</span>
            </a>
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="ical_link | safe: 'url'"
                target="_blank"
                rel="noopener noreferer"
                (click)="has_actioned.set(true)"
            >
                <icon class="text-xl">download</icon>
                <span>{{ 'BOOKINGS.LINK_ICAL' | translate }}</span>
            </a>
            <button class="w-64" btn ripple (click)="close()">
                {{ 'COMMON.CLOSE' | translate }}
            </button>
        </div>
        <button
            [attr.aria-label]="'COMMON.CLOSE' | translate"
            icon
            ripple
            [appDialogClose]="has_actioned()"
            class="absolute top-2 right-0"
        >
            <icon>close</icon>
        </button>
    `, imports: [IconComponent, TranslatePipe, DialogCloseDirective, SafePipe], styles: ["/* angular:styles/component:css;726748c2414197d0b1210ead97f5552a150ccdc9b0475e0053e8ed5e76b597ad;/home/runner/work/user-interfaces/user-interfaces/libs/events/src/lib/event-link-modal.component.ts */\n:host {\n  position: relative;\n}\n/*# sourceMappingURL=event-link-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventLinkModalComponent, { className: "EventLinkModalComponent", filePath: "libs/events/src/lib/event-link-modal.component.ts", lineNumber: 80 });
})();

// libs/events/src/lib/event-save.fn.ts
function isBookingRuleset(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function bookingRulesets(details) {
  if (!isJsonArray(details))
    return [];
  const list = [];
  for (const item of details) {
    if (isBookingRuleset(item))
      list.push(item);
  }
  return list;
}
function spaceNames(spaces) {
  return spaces.map((_) => _.display_name || _.name || _.email).join(", ");
}
async function checkSpacesAvailable(spaces, date, duration, { ignore, event, book_internal }) {
  if (!spaces?.length)
    return true;
  const id_list = spaces.map((_) => _.id);
  const response = await (book_internal ? queryResourceAvailability(id_list, date, duration, ignore) : querySpaceAvailability(id_list, date, duration, eventSpaceIds(event), void 0, [event?.date, event?.duration]));
  const unavailable = spaces.filter((_, i) => !response[i]);
  if (unavailable.length) {
    throw i18n(unavailable.length > 1 ? "CALENDAR_EVENT.SPACES_UNAVAILABLE" : "CALENDAR_EVENT.SPACE_UNAVAILABLE", { spaces: spaceNames(unavailable) });
  }
  return true;
}
async function checkSpaceRules(org, spaces, { date, duration, host }, rules) {
  const building_rules = __spreadValues({}, rules);
  const buildings = await org.loadBuildingsForZones(spaces.map((space) => space.zones));
  for (const space of spaces) {
    const bld = buildings.find((b) => space.zones.includes(b.id));
    if (!bld || building_rules[bld.id])
      continue;
    const metadata = await metadata_exports.show({ id: bld.id, name: "room_booking_rules" }).then(orThrow).then((data) => data["room_booking_rules"]).catch(() => null);
    building_rules[bld.id] = bookingRulesets(metadata?.details);
  }
  const space_rules = spaces.map((space) => {
    const bld = buildings.find((b) => space.zones.includes(b.id));
    return rulesForResource({ date, duration, host, resource: space }, building_rules[bld?.id]);
  });
  const hidden = spaces.filter((_, i) => space_rules[i]?.hidden);
  if (hidden.length) {
    throw i18n("CALENDAR_EVENT.SPACE_BOOKING_RULES_HIDDEN", { spaces: spaceNames(hidden) }, hidden.length);
  }
  return true;
}
function buildingSetting(org, key, building) {
  const keys = key.split(".");
  const override_keys = keys[0] === "app" ? keys.slice(1) : keys;
  const overrides = [
    org.buildingSettings(building.id),
    org.regionSettings(building.parent_id),
    ...org.settings || []
  ];
  for (const override of overrides) {
    const value = getItemWithKeys(override_keys, override);
    if (value != null)
      return value;
  }
  return getItemWithKeys(keys, DEFAULT_SETTINGS);
}
async function checkBuildingBookableHours(org, settings, spaces, date, date_end, organiser_timezone) {
  const buildings = await org.loadBuildingsForZones(spaces.map((space) => space.zones));
  await Promise.all(buildings.map((building) => org.loadBuildingData(building)));
  const policies = buildings.length ? buildings.map((building) => ({
    hours: buildingSetting(org, "app.events.bookable_hours", building),
    timezone: building.timezone || organiser_timezone
  })) : [
    {
      hours: settings.get("app.events.bookable_hours"),
      timezone: organiser_timezone
    }
  ];
  for (const { hours, timezone } of policies) {
    if (!hours)
      continue;
    const { hours: end_hour, minutes: end_minute } = getTimeInTimezone(date_end, timezone);
    const end_minutes = end_hour * 60 + end_minute;
    const end_is_valid = end_minutes >= hours.start * 60 && end_minutes <= hours.end * 60;
    if (!isWithinBookableHours(date, hours, timezone) || !end_is_valid) {
      throw i18n("FORM.BOOKABLE_HOURS_ERROR");
    }
  }
}
async function checkRecurringClashes(event, settings, dialog) {
  if (!event.recurring) {
    return true;
  }
  const clashes = await findEventClashes(event, {
    include_clash_time: true
  });
  if (!clashes?.length) {
    return true;
  }
  const sorted_clashes = [...clashes].sort((a, b) => a.booking_start - b.booking_start);
  const event_start_unix = Math.floor(event.date / 1e3);
  const first_clash = sorted_clashes[0];
  const is_first_instance_clash = first_clash.booking_start === event_start_unix;
  if (is_first_instance_clash) {
    throw i18n("CALENDAR_EVENT.FIRST_INSTANCE_CLASH");
  }
  const allow_clashes = settings.get("app.events.allow_recurring_instance_clashes") ?? false;
  if (!allow_clashes) {
    throw i18n("CALENDAR_EVENT.RECURRING_CLASHES_NOT_ALLOWED", {
      count: clashes.length
    });
  }
  const result = await openRecurringClashModal({ clashes: sorted_clashes }, dialog);
  if (result?.reason !== "done") {
    throw "User cancelled";
  }
  return true;
}
function eventSaveQuery(event, value, spaces, options) {
  const query5 = event.id ? {
    system_id: event?.resources[0]?.id || event?.system?.id || spaces[0]?.id
  } : {};
  if (options.notify_new_attendees_only)
    query5.notify_existing_attendees = false;
  const user_email = currentUser()?.email?.toLowerCase() || "";
  const source_calendar = event.calendar || event.host || event.creator || value.calendar || value.creator;
  const target_calendar = value.host || value.creator;
  const query_calendar = event.id ? source_calendar : target_calendar;
  const owner_fields = event.id ? [event.host, event.creator, event.calendar] : [value.host, value.creator, value.calendar];
  const is_owner = owner_fields.some((_) => _?.toLowerCase?.() === user_email);
  if ((is_owner && !options.ignore_owner || options.force_calendar) && query_calendar)
    query5.calendar = query_calendar;
  return query5;
}
function isPermissionError(error) {
  const api_error = error;
  const nested = api_error?.error;
  const status = api_error?.status || typeof nested === "object" && nested?.status;
  if (status === 403)
    return true;
  const message = errorMessage(error).toLowerCase();
  return /forbidden|permission|authori[sz]ed|not permitted/.test(message);
}

// libs/events/src/lib/utilities.ts
function multipleSpacesEnabled(settings) {
  return settings.get("app.events.multiple_spaces") === true || settings.get("app.events.allow_multiple_spaces") === true;
}
function newCalendarEventFromBooking(booking) {
  let attendees = [
    {
      id: booking.user_id,
      name: booking.user_name,
      email: booking.user_email,
      organizer: true
    }
  ];
  if (booking.booking_type === "visitor") {
    attendees.push(new User({
      name: booking.asset_name || booking.description,
      email: booking.asset_id,
      checked_in: booking.checked_in
    }));
  }
  attendees = attendees.concat(booking.attendees);
  return new CalendarEvent(__spreadProps(__spreadValues(__spreadValues({}, booking), booking.extension_data), {
    attendees,
    id: booking.id || booking.extension_data.id,
    host: booking.user_email,
    from_bookings: true
  }));
}

// libs/events/src/lib/event-form.service.ts
var BOOKING_URLS = ["book/rooms", "book/spaces", "book/meeting"];
var Tags;
(function(Tags2) {
  Tags2["Availability"] = "AVAILABILITY";
  Tags2["BookingRules"] = "BOOKING_RULES";
  Tags2["ListingRooms"] = "LIST_ROOMS";
  Tags2["PostBooking"] = "MAKING_BOOKING";
})(Tags || (Tags = {}));
var EventFormService = class _EventFormService extends AsyncHandler {
  get timezone() {
    if (multipleSpacesEnabled(this._settings)) {
      return this._model?.()?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    }
    return this._settings.get("app.events.use_building_timezone") ? this._org.building?.timezone || "" : "";
  }
  _startNetwork() {
    this._network_requested = true;
    this._network_consumed.set(true);
  }
  /**
   * Stop the space, rule and availability loads when the user leaves the
   * booking flows. Opening or loading a form starts them again. Calls that
   * wait for the loads keep them active until they resolve.
   */
  releaseNetwork() {
    this._network_consumed.set(false);
  }
  /** Keep the loads active while `work` runs */
  async _holdNetwork(work) {
    this._network_holds.update((count) => count + 1);
    try {
      return await work();
    } finally {
      this._network_holds.update((count) => count - 1);
    }
  }
  /** Load the space list again after a failure */
  reloadSpaces() {
    this._spaces_resource.reload();
  }
  loadLastSuccess() {
    const event = new CalendarEvent(JSON.parse(sessionStorage?.getItem("PLACEOS.last_modified_event") || "{}"));
    this.last_success.set(event);
    return event;
  }
  get form() {
    return this._form;
  }
  get model() {
    return this._model;
  }
  get event() {
    return this._event();
  }
  get is_multiday() {
    return this._event()?.duration > 24 * 60;
  }
  get favorite_spaces() {
    return this._settings.get(SETTING_KEYS.FAVORITE_ROOMS) || [];
  }
  get book_internal() {
    return this._settings.get("app.events.use_bookings") === true;
  }
  get lone_space() {
    return this._settings.get("app.events.no_space_resource");
  }
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._external_catering = inject(ExternalCateringService);
    this._payments = inject(PaymentsService);
    this._router = inject(Router);
    this._assets = inject(AssetStateService);
    this._calendar = inject(CalendarService);
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
    this._view = signal(
      "form",
      ...ngDevMode ? [{ debugName: "_view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      {
        date: Date.now(),
        zones: []
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._filters = signal(
      {
        capacity: -1,
        features: []
      },
      ...ngDevMode ? [{ debugName: "_filters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._event = signal(
      new CalendarEvent(),
      ...ngDevMode ? [{ debugName: "_event" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_requested = false;
    this._network_consumed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_network_consumed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_holds = signal(
      0,
      ...ngDevMode ? [{ debugName: "_network_holds" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_active = computed(
      () => this._network_consumed() || this._network_holds() > 0,
      ...ngDevMode ? [{ debugName: "_network_active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_requests = /* @__PURE__ */ new Map();
    this._loaded_space_lists = signal(
      {},
      ...ngDevMode ? [{ debugName: "_loaded_space_lists" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loaded_space_lists = this._loaded_space_lists.asReadonly();
    this._form_ref = generateEventForm(void 0, this._settings, this._injector);
    this._form = this._form_ref.form;
    this._model = this._form_ref.model;
    this._initial_attendees = [];
    this._initial_event_details = "";
    this._space_pipe = new SpacePipe();
    this.notify_new_attendees_only = signal(
      false,
      ...ngDevMode ? [{ debugName: "notify_new_attendees_only" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_notify_new_attendees_only = computed(
      () => {
        const model2 = this._model();
        if (!model2.id)
          return false;
        const attendee_emails = attendeeEmails2(model2);
        return this._initial_attendees.every((_) => attendee_emails.includes(_)) && attendee_emails.some((_) => !this._initial_attendees.includes(_)) && eventDetailsKey(model2) === this._initial_event_details;
      },
      ...ngDevMode ? [{ debugName: "can_notify_new_attendees_only" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.removeLoadingTag = (t) => this._loading.set(this._loading().replace(`[${t}]`, "").trim());
    this.addLoadingTag = (t) => t ? this._loading.set(`${this._loading().replace(`[${t}]`, "")}[${t}]`.trim()) : "";
    this._overflow = (id = "") => id ? this._settings.get(`app.events.overflow.${id}`) || {} : {
      setup: this._settings.get(`app.events.setup`) || 0,
      breakdown: this._settings.get(`app.events.breakdown`) || 0
    };
    this._host = (host, space) => this._settings.get("app.events.force_host") || (this._settings.get("app.events.room_as_host") ? space : "") || host;
    this._requests_ready = computed(
      () => {
        const region = this._org.active_region();
        const building = this._org.active_building();
        const overrides = this._settings.overrides();
        const required_overrides = (this._org.settings?.length || 0) + 2;
        return this._org.initialised() && (!this._org.regions.length || !!region?.id) && !!building?.id && overrides.length >= required_overrides;
      },
      ...ngDevMode ? [{ debugName: "_requests_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._loading.asReadonly();
    this.view = this._view.asReadonly();
    this.options = this._options.asReadonly();
    this.filters = this._filters.asReadonly();
    this.last_success = signal(
      null,
      ...ngDevMode ? [{ debugName: "last_success" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._building_ids = computed(() => this._org.building_list().map((bld) => bld.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_building_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._booking_rules_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => {
        if (!this._network_active() || !this._requests_ready()) {
          return void 0;
        }
        const ids = this._building_ids();
        return ids.length ? ids : void 0;
      },
      loader: ({ params: ids, abortSignal }) => {
        this.addLoadingTag(Tags.BookingRules);
        return Promise.all(ids.map((id) => metadata_exports.show({ id, name: "room_booking_rules" }, { signal: abortSignal }).then(orThrow).then((data) => data["room_booking_rules"]).then((_) => ({
          id,
          details: bookingRulesets(_?.details)
        })).catch(() => ({ id, details: [] })))).then((building_rules) => {
          const mapping = {};
          for (const rules of building_rules) {
            mapping[rules.id] = rules.details;
          }
          return mapping;
        }).finally(() => this.removeLoadingTag(Tags.BookingRules));
      }
    }));
    this.booking_rules = computed(
      () => {
        return this._booking_rules_resource.value() ?? {};
      },
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_zone = computed(
      () => {
        const zone = this._settings.get("app.use_region") ? this._org.active_region() : this._org.active_building();
        return zone?.id || "";
      },
      ...ngDevMode ? [{ debugName: "_space_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_zone_debounced = debounced(this._space_zone, 300, {
      injector: this._injector,
      equal: Object.is
    });
    this._spaces_failed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_spaces_failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.spaces_load_failed = this._spaces_failed.asReadonly();
    this._spaces_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._space_zone_debounced.value() || void 0 : void 0,
      loader: ({ params: zone_id }) => {
        this.addLoadingTag(Tags.ListingRooms);
        return this._requestSpaces(zone_id).then((list) => {
          const spaces = list.filter((_) => _.bookable && _.email && !_.room_booking_url);
          this._loaded_space_lists.update((loaded) => __spreadProps(__spreadValues({}, loaded), {
            [zone_id]: spaces
          }));
          this._spaces_failed.set(false);
          return { zone_id, spaces };
        }).catch(() => {
          this._spaces_failed.set(true);
          return null;
        }).finally(() => this.removeLoadingTag(Tags.ListingRooms));
      }
    }));
    this.loaded_space_zone = computed(
      () => this._spaces_resource.value()?.zone_id || "",
      ...ngDevMode ? [{ debugName: "loaded_space_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.spaces = computed(
      () => {
        return this._spaces_resource.value()?.spaces ?? [];
      },
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => unique(flatten(this.spaces().map((_) => _.features))),
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._room_alerts_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_room_alerts_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._org.organisation?.id || void 0 : void 0,
      loader: ({ params: id, abortSignal }) => metadata_exports.show({ id, name: "room_alerts" }, { signal: abortSignal }).then(orThrow).then((data) => data["room_alerts"]).then((r) => r.details).catch(() => ({}))
    }));
    this.room_alerts = computed(
      () => {
        return this._room_alerts_resource.value() ?? {};
      },
      ...ngDevMode ? [{ debugName: "room_alerts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filtered_spaces = computed(
      () => {
        if (!this._org.initialised())
          return [];
        let list = this.spaces();
        if (!list.length)
          return list;
        const filters = this._filters();
        let zones = this._options().zones;
        if (!zones?.length) {
          zones = this._settings.get("app.use_region") ? [this._org.region.id] : [this._org.building.id];
        }
        if (zones.length) {
          list = list.filter((space) => zones.find((id) => space.zones.includes(id)));
        }
        if (filters.show_fav) {
          list = list.filter(({ id }) => this.favorite_spaces.includes(id));
        }
        if (filters.capacity > 0) {
          const max = filters.capacity_max > 0 ? filters.capacity_max : Infinity;
          list = list.filter(({ capacity: capacity2 }) => capacity2 < 0 || capacity2 >= filters.capacity && capacity2 <= max);
        }
        if (filters.features) {
          list = list.filter(({ features }) => filters.features.every((f) => features.includes(f)));
        }
        return list.sort((a, b) => {
          const cap_diff = (a.capacity || 0) - (b.capacity || 0);
          if (cap_diff !== 0)
            return cap_diff;
          return (a.display_name || a.name).localeCompare(b.display_name || b.name);
        });
      },
      ...ngDevMode ? [{ debugName: "filtered_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._available_params = computed(() => ({
      spaces: this.filtered_spaces(),
      rules: this.booking_rules(),
      // Booking rules can depend on the current user's groups
      groups: user_group_names(),
      event: this._event(),
      options: this._options()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_available_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => a.event === b.event && a.spaces.length === b.spaces.length && a.spaces.every((space, i) => space === b.spaces[i]) && jsonEqual([a.rules, a.groups, a.options], [b.rules, b.groups, b.options]) }));
    this._available_params_debounced = debounced(this._available_params, 300, { injector: this._injector, equal: Object.is });
    this._available_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_available_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => {
        if (!this._network_active() || !this._requests_ready()) {
          return void 0;
        }
        if (this._spaces_resource.isLoading() || this._booking_rules_resource.isLoading()) {
          return void 0;
        }
        return this._available_params_debounced.value();
      },
      loader: ({ params: { spaces, rules, event, options }, abortSignal }) => {
        if (!spaces.length)
          return Promise.resolve([]);
        this.addLoadingTag(Tags.Availability);
        return this._computeAvailableSpaces(spaces, rules, event, options, abortSignal).catch(() => []).finally(() => this.removeLoadingTag(Tags.Availability));
      }
    }));
    this.available_spaces = computed(
      () => {
        return this._available_resource.value() ?? [];
      },
      ...ngDevMode ? [{ debugName: "available_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unavailable_resources = computed(
      () => {
        if (this.loading() || this._spaces_failed())
          return [];
        const filtered = new Set(this.filtered_spaces().map(({ id }) => id));
        const available = new Set(this.available_spaces().map(({ id }) => id));
        return (this._model().resources || []).filter(({ id }) => filtered.has(id) && !available.has(id));
      },
      ...ngDevMode ? [{ debugName: "unavailable_resources" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_pipe.org = this._org;
    effect(() => {
      const overrides = this._settings.overrides();
      if (overrides?.length)
        this._applyDurationSettings();
    });
    this.init();
  }
  async init() {
    await currentUserLoaded();
    setDefaultCreator(currentUser());
    onFieldChange(this._model, (v) => v.date, (date) => this.setOptions({ date }), this._injector);
    onFieldChange(this._model, (v) => v.duration, (duration) => this.setOptions({ duration }), this._injector);
    onFieldChange(this._model, (v) => v.all_day, (all_day) => this.setOptions({ all_day }), this._injector);
    this.subscription("router.events", this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd && !BOOKING_URLS.some((_) => event.url.includes(_))) {
        this.clearForm();
      }
    }));
    const previous = {};
    effect(() => {
      const { date: raw_date, duration: raw_duration } = this._model();
      if (raw_date && raw_date !== previous["date"] || raw_duration && raw_duration !== previous["duration"]) {
        this._assets.setOptions({
          date: raw_date,
          duration: raw_duration
        });
        previous["date"] = raw_date;
        previous["duration"] = raw_duration;
      }
      this.storeForm();
    }, { injector: this._injector });
    this.loadLastSuccess();
  }
  /** Push the current building's duration and bookable-hours settings into the time sync. */
  _applyDurationSettings() {
    const handle = this._form_ref.time_sync;
    const period = this._settings.get("app.events.all_day_period");
    handle?.updateOptions({
      min_duration: this._settings.get("app.events.min_duration") ?? 30,
      max_duration: this._settings.get("app.events.max_duration") ?? 0,
      default_duration: this._settings.get("app.events.default_duration") ?? 60,
      custom_duration_options: this._settings.get("app.events.custom_duration_options") ?? [],
      bookable_hours: this._settings.get("app.events.bookable_hours") ?? null,
      timezone: this.timezone,
      all_day_start: period?.start,
      all_day_end: period?.end
    });
  }
  _allDayTimeRange(date, timezone = this.timezone) {
    const period = this._settings.get("app.events.all_day_period");
    return getAllDayTimeRange(date, timezone, period?.start, period?.end);
  }
  /** Resolve the bookable space list for the given zone */
  _requestSpaces(zone_id) {
    if (!zone_id)
      return Promise.resolve([]);
    const existing = this._space_requests.get(zone_id);
    if (existing)
      return existing;
    const request = new Promise((resolve, reject3) => {
      requestSpacesForZone(zone_id).subscribe({
        next: (list) => resolve(list || []),
        error: (e) => reject3(e)
      });
    }).finally(() => this._space_requests.delete(zone_id));
    this._space_requests.set(zone_id, request);
    return request;
  }
  /** Availability of the spaces `ids`. `signal` aborts the request */
  _queryAvailability(ids, date, duration, ignore, event, signal2) {
    return this.book_internal ? queryResourceAvailability(ids, date, duration, ignore[0], void 0, { signal: signal2 }) : querySpaceAvailability(ids, date, duration, ignore, void 0, [event?.date, event?.duration], { signal: signal2 });
  }
  /** Filter the given spaces down to those available for the selection */
  async _computeAvailableSpaces(spaces, rules, event, { date, duration, all_day }, signal2) {
    const period = all_day ? this._allDayTimeRange(date) : { date, duration };
    spaces = filterResourcesFromRules(spaces, {
      date: period.date,
      duration: period.duration,
      resource: null,
      host: currentUser()
    }, rules[this._org.building?.id] || []);
    const ignore = eventSpaceIds(event);
    const availability2 = await this._queryAvailability(spaces.map(({ id }) => id), period.date || 60, period.duration || 60, ignore, event, signal2);
    let list = spaces.filter((_, i) => availability2[i]);
    list = filterResourcesFromRules(list, {
      date: period.date,
      duration: period.duration,
      resource: null,
      host: currentUser()
    }, rules[this._org.building?.id] || []);
    return list;
  }
  /** Resolve once the given resource has finished loading */
  _whenSettled(ref) {
    return firstValueWhere(ref.isLoading, (loading) => !loading, this._injector);
  }
  /** Resolve with the spaces available to book once the list has loaded */
  async listAvailableSpaces() {
    this._startNetwork();
    return this._holdNetwork(async () => {
      await this._whenSettled(this._available_resource);
      return this.available_spaces();
    });
  }
  setView(value) {
    this.timeout("set_view", () => this._view.set(value), 50);
  }
  setFilters(filters) {
    this._filters.set(__spreadValues(__spreadValues({}, this._filters()), filters));
  }
  setOptions(options) {
    this._options.set(__spreadValues(__spreadValues({}, this._options()), options));
  }
  newForm(event = new CalendarEvent()) {
    this._resetForm(event, true);
  }
  /**
   * Reset the form to `event`. Set `start_network` to start the space, rule
   * and availability loads. When the user is not loaded, the reset waits
   * for the user and keeps the same choice.
   */
  _resetForm(event, start_network) {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this._resetForm(event, start_network));
      return;
    }
    if (start_network)
      this._startNetwork();
    this._calendar.loadCalendars();
    this._loading.set("");
    const lock_start_time = !!event.id && (event.state === "started" || event.state === "in_progress");
    this._form_ref.lock_start_time.set(lock_start_time);
    const value = eventFormValue(event);
    this.notify_new_attendees_only.set(false);
    value.assets = (event.extension_data.assets || []).map((_) => new AssetRequest(__spreadProps(__spreadValues({}, _), { event })));
    this._model.set(value);
    this._form().reset();
    this._applyDurationSettings();
    this._setInitialEvent(this._model());
    this._event.set(event.id ? event : new CalendarEvent());
    if (!event.id) {
      sessionStorage.removeItem("PLACEOS.event");
      return;
    }
    sessionStorage.setItem("PLACEOS.event", JSON.stringify(event?.toJSON() || {}));
  }
  /**
   * Start a new form with the given values set. The values are saved at
   * once, so `loadForm` restores them when the form page loads. Use this to
   * open the form from another page with a field already filled in.
   */
  newFormWith(values) {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.newFormWith(values));
      return;
    }
    this.newForm();
    this._model.update((m) => __spreadValues(__spreadValues({}, m), values));
    sessionStorage.setItem("PLACEOS.event_form", JSON.stringify(this._model()));
  }
  resetForm() {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.resetForm());
      return;
    }
    this._model.set(eventFormValue(this._event() || new CalendarEvent()));
    this._form().reset();
  }
  storeForm() {
    this.timeout("store", () => {
      sessionStorage.setItem("PLACEOS.event_form", JSON.stringify(this._model() || {}));
    });
  }
  loadForm() {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.loadForm());
      return;
    }
    this._startNetwork();
    this._calendar.loadCalendars();
    const event_data = JSON.parse(sessionStorage.getItem("PLACEOS.event") || "{}");
    const event = new CalendarEvent(event_data);
    this._event.set(event);
    const initial_value = eventFormValue(event);
    initial_value.assets = (event.extension_data.assets || []).map((_) => new AssetRequest(__spreadProps(__spreadValues({}, _), { event })));
    this._setInitialEvent(initial_value);
    this.notify_new_attendees_only.set(false);
    const form_data = JSON.parse(sessionStorage.getItem("PLACEOS.event_form") || "{}");
    this._model.update((m) => __spreadValues(__spreadValues(__spreadValues({}, m), initial_value), form_data));
  }
  /**
   * Reset the form and its stored state. This does not start the loads: a
   * flow can clear the form while the user leaves it.
   */
  clearForm() {
    sessionStorage.removeItem("PLACEOS.event");
    sessionStorage.removeItem("PLACEOS.event_form");
    this._resetForm(new CalendarEvent(), false);
  }
  openEventLinkModal(force = false) {
    this._form().markAsTouched();
    if (!this._form().valid() && !force)
      return;
    const event = new CalendarEvent(__spreadProps(__spreadValues({}, this._model()), {
      assets: []
    }));
    const ref = this._dialog.open(EventLinkModalComponent, { data: event });
    ref.closed.subscribe((d) => d ? this._router.navigate(["/"]) : "");
  }
  cancelPostForm() {
  }
  async postForm(force = false, ignore_space_check = [], ignore_owner = false, force_calendar = false) {
    await currentUserLoaded();
    const notify_new_attendees_only = this.notify_new_attendees_only() && this.can_notify_new_attendees_only();
    if (isEmptyUser({ email: this._model().host })) {
      this._model.update((m) => __spreadProps(__spreadValues({}, m), { host: currentUser().email }));
    }
    if (isEmptyUser({ email: this._model().creator })) {
      this._model.update((m) => __spreadProps(__spreadValues({}, m), { creator: currentUser().email }));
    }
    this._form().markAsTouched();
    if (this._form().invalid() && !force) {
      throw i18n("FORM.INVALID_FIELDS", {
        field_list: getInvalidSignalFields(this._form, this._model).join(", ")
      });
    }
    const on_error = (e) => {
      this.removeLoadingTag(Tags.PostBooking);
      throw e;
    };
    this.addLoadingTag(Tags.PostBooking);
    let payment = null;
    try {
      const event = this._event();
      const space_list = this._model().resources || [];
      let spaces = space_list.filter((_) => !ignore_space_check.includes(_.id));
      const recurr = this._model().recurrence;
      const raw_value = this._model();
      this._model.update((m) => __spreadProps(__spreadValues({}, m), {
        recurring: recurr?._pattern && recurr?._pattern !== "none"
      }));
      if (!this._model().recurring) {
        this._model.update((m) => __spreadProps(__spreadValues({}, m), { recurrence: null }));
      }
      const changed_spaces = spaces.filter((_) => !event.resources.find((s) => s.id === _.id));
      const resources_changed = !!changed_spaces.length || event.resources.some((space) => !spaces.some((_) => _.id === space.id));
      const ignored_emails = ignore_space_check.map((_) => _.toLowerCase());
      const isIgnored = (space) => ignored_emails.includes(space.email?.toLowerCase());
      const rooms = spaces.filter((_) => !isIgnored(_));
      const organiser_timezone = await this._organiserTimezone(rooms.length ? rooms : spaces, raw_value.timezone);
      const has_date_changed = !event.id || event.date !== raw_value.date;
      const all_day_date = has_date_changed ? sameDayInTimezone(raw_value.date, this.timezone, organiser_timezone) : raw_value.date;
      const all_day_period = raw_value.all_day ? this._allDayTimeRange(all_day_date, organiser_timezone) : {
        date: raw_value.date,
        duration: raw_value.duration,
        date_end: raw_value.date_end
      };
      const has_time_changed = !event.id || event.date !== raw_value.date || event.duration !== raw_value.duration;
      this._model.update((m) => __spreadProps(__spreadValues({}, m), {
        timezone: organiser_timezone
      }));
      await this._checkBuildingBookableHours(spaces, all_day_period.date, all_day_period.date_end || all_day_period.date + all_day_period.duration * 60 * 1e3, organiser_timezone);
      if (spaces.length && (has_time_changed || resources_changed)) {
        const date = raw_value.all_day ? all_day_period.date : raw_value.date;
        const duration = raw_value.all_day ? all_day_period.duration : raw_value.duration;
        const availability_candidates = (has_time_changed ? spaces : changed_spaces).filter((_) => !isIgnored(_));
        if (availability_candidates.length) {
          const availability_spaces = await Promise.all(availability_candidates.map((space) => this._space_pipe.transform(space.email)));
          await this._checkResourcesAvailable(availability_spaces, date, duration, event.ical_uid || event.id || "").catch(on_error);
        }
        await this._checkResourceRules(spaces, date, duration, this._host(this._model().host, spaces[0]?.email)).catch(on_error);
      } else if (!space_list.length && this.lone_space) {
        spaces = [await this._space_pipe.transform(this.lone_space)];
        this._model.update((m) => __spreadProps(__spreadValues({}, m), { resources: spaces }));
      }
      if (this._model().recurring && spaces.length) {
        await this._checkRecurringClashes(new CalendarEvent(__spreadProps(__spreadValues({}, this._model()), {
          date: all_day_period.date,
          duration: all_day_period.duration,
          date_end: all_day_period.date_end,
          resources: spaces
        }))).catch(on_error);
      }
      const valid_attendee = (user) => !isEmptyUser(user) && !!user.email.split("@")[0].trim();
      this._model.update((m) => {
        const organiser = valid_attendee(m.organiser) ? m.organiser : m.host === currentUser().email ? currentUser() : new User({ email: m.host });
        return __spreadProps(__spreadValues({}, m), {
          organiser,
          attendees: unique([...m.attendees, organiser].filter(valid_attendee), "email")
        });
      });
      if (!spaces.length && this._model().attendees.find((_) => _.is_external)) {
        this.removeLoadingTag(Tags.PostBooking);
        throw i18n("CALENDAR_EVENT.SPACE_EXTERNALS_ERROR");
      }
      const { setup, breakdown } = this._overflowTimes(spaces);
      this._model.update((m) => __spreadProps(__spreadValues({}, m), {
        setup_time: setup,
        breakdown_time: breakdown
      }));
      for (const order of this._model().catering || []) {
        order.notes = this._model().catering_notes;
        order.charge_code = this._model().catering_charge_code;
      }
      const query5 = eventSaveQuery(event, raw_value, spaces, {
        notify_new_attendees_only,
        ignore_owner,
        force_calendar
      });
      const processed_assets = (this._model().assets || []).map((_) => new AssetRequest(_).toJSON());
      const host = this._host(this._model().host, spaces[0]?.email);
      const ext = {
        department: this._model().organiser?.department || currentUser()?.department
      };
      if (this._model().host !== host)
        ext.host_override = this._model().host;
      const attendee_flags = attendeeFlagsFrom(this._model().attendees);
      if (Object.keys(attendee_flags).length)
        ext.attendee_flags = attendee_flags;
      const value = this._model();
      const charged_rooms = spaces.filter((_) => !isIgnored(_));
      if (!event.id) {
        payment = await this._takePayment(charged_rooms, all_day_period);
      }
      const payment_id = payment?.id || event.extension_data?.payment_id;
      if (payment_id)
        ext.payment_id = payment_id;
      let created_event = await this._performBooking(new CalendarEvent(__spreadProps(__spreadValues({}, this._model()), {
        date: all_day_period.date,
        duration: all_day_period.duration,
        date_end: all_day_period.date_end,
        old_system: event?.system,
        system: null,
        host,
        title: this._model().title || "Space Booking",
        attendees: this._model().attendees.map((_) => {
          const v = __spreadValues({}, _);
          delete v.visit_expected;
          delete v.extension_data;
          return v;
        }),
        assets: processed_assets,
        extension_data: ext
      })), query5).catch(on_error);
      const date_end = all_day_period.date_end || all_day_period.date + all_day_period.duration * 60 * 1e3;
      const saved_resources = created_event.resources || [];
      const resolved_resources = this._resolveResourceResponses(space_list, saved_resources);
      const failed_resources = resolved_resources.filter((_) => _.response_status === "declined");
      const booked_resources = resolved_resources.filter((_) => _.response_status !== "declined");
      spaces = booked_resources;
      created_event = new CalendarEvent(__spreadProps(__spreadValues({}, created_event), {
        event_start: Math.floor(all_day_period.date / 1e3),
        event_end: Math.floor(date_end / 1e3),
        date: all_day_period.date,
        duration: all_day_period.duration,
        date_end,
        resources: booked_resources
      }));
      const charged_responses = this._resolveResourceResponses(charged_rooms, saved_resources);
      const declined_ids = charged_responses.filter((_) => _.response_status === "declined").map((_) => _.id);
      const released = !!payment && charged_responses.length > 0 && declined_ids.length === charged_responses.length;
      if (payment && released) {
        const id = payment.id;
        await this._payments.cancel(payment).then(() => notifyWarn(i18n("PAYMENTS.ROOMS_DECLINED")), (e) => notifyError(i18n("PAYMENTS.RELEASE_FAILED", {
          id,
          error: errorMessage(e) || e
        })));
        payment = null;
      }
      if (failed_resources.length) {
        notifyWarn(i18n(failed_resources.length > 1 ? "CALENDAR_EVENT.SPACES_UNAVAILABLE" : "CALENDAR_EVENT.SPACE_UNAVAILABLE", { spaces: spaceNames(failed_resources) }));
      }
      const domain = (currentUser()?.email || "@").split("@")[1];
      const visitors = this._model().attendees.filter((user) => user.is_external && user.email !== event.host && !user.email.includes(domain) && user.visit_expected);
      if (visitors.length || event.id) {
        await createBookingsForEvent(created_event, "visitor", visitors).catch((e) => this._removeBookingAfterError(!event.id, created_event, false, e));
      }
      const is_new_booking = !event.id;
      if (this._model().catering?.length && !released) {
        let submit_catering = null;
        if (this._external_catering.enabled) {
          if (is_new_booking) {
            submit_catering = this._external_catering.placeOrders(created_event, this._model().catering).then((placed) => {
              const orders = placed.map(({ order, reference }) => {
                const data = typeof order.toJSON === "function" ? order.toJSON() : __spreadValues({}, order);
                return __spreadProps(__spreadValues({}, data), {
                  external_reference: reference
                });
              });
              if (!orders.length)
                return;
              return createBookingsForEvent(created_event, "catering-order", orders);
            });
          }
        } else {
          submit_catering = createBookingsForEvent(created_event, "catering-order", this._model().catering);
        }
        await submit_catering?.catch((e) => this._removeBookingAfterError(is_new_booking, created_event, false, e));
      }
      const assets = this._model().assets || event.extension_data.assets || [];
      if (assets.length) {
        try {
          const requests = await validateAssetRequestsForResource(created_event, {
            date: all_day_period.date,
            duration: all_day_period.duration,
            host: value.host,
            all_day: value.all_day,
            location_name: spaces[0]?.display_name || spaces[0]?.name || "",
            location_id: spaces[0]?.id || "",
            zones: unique([
              this._org.organisation.id,
              this._org.region?.id,
              this._org.building?.id,
              ...spaces[0]?.zones || []
            ]).filter((_) => !!_),
            reset_state: has_time_changed
          }, assets, changed_spaces.length > 0 || has_time_changed);
          if (!requests)
            throw i18n("BOOKINGS.ASSETS_INVALID_ERROR");
          await requests();
        } catch (e) {
          await this._removeBookingAfterError(!event.id, created_event, true, e);
        }
      }
      if (payment) {
        await this._payments.capture(payment, { type: "event", id: created_event.id }, declined_ids).catch((e) => notifyError(i18n("PAYMENTS.CAPTURE_FAILED", {
          error: errorMessage(e) || e
        })));
      }
      this.clearForm();
      sessionStorage.setItem("PLACEOS.last_modified_event", JSON.stringify(created_event.toJSON()));
      this.last_success.set(created_event);
      return created_event;
    } catch (e) {
      const error = payment ? await this._payments.release(payment, e) : e;
      this.removeLoadingTag(Tags.PostBooking);
      if (isPermissionError(e))
        this._clearSavedHostChange();
      throw error;
    }
  }
  /**
   * Ask the user to pay for the rooms and catering of a new event when
   * payments are enabled. Resolves `null` when the event has no price.
   * Throws when the user cancels. External catering is not charged, as the
   * driver cannot price it.
   */
  async _takePayment(rooms, period) {
    if (!this._payments.can_checkout)
      return null;
    const catering = this._external_catering.enabled ? [] : (this._model().catering || []).map((_) => new CateringOrder(_));
    const result = await this._payments.checkout({
      description: this._model().title || i18n("PAYMENTS.ROOM_BOOKING"),
      items: [
        ...bookingLineItems({
          type: "room",
          date: period.date,
          duration: period.duration,
          resources: rooms.map((room) => ({
            id: room.id,
            name: room.display_name || room.name,
            zone_id: room.level?.id
          }))
        }),
        ...cateringLineItems(catering, this._org.building?.id || "")
      ]
    });
    if (result.status === "cancelled") {
      throw i18n("PAYMENTS.PAYMENT_CANCELLED");
    }
    return result.status === "paid" ? result.payment : null;
  }
  _clearSavedHostChange() {
    const user = currentUser();
    if (!user)
      return;
    const host_data = {
      host: user.email,
      organiser: user,
      creator: user.email,
      calendar: user.email
    };
    this._model.update((m) => __spreadValues(__spreadValues({}, m), host_data));
    const saved_form = JSON.parse(sessionStorage.getItem("PLACEOS.event_form") || "{}");
    sessionStorage.setItem("PLACEOS.event_form", JSON.stringify(__spreadValues(__spreadValues({}, saved_form), host_data)));
  }
  /** Throw when any of the spaces is booked for the period. */
  _checkResourcesAvailable(spaces, date, duration, ignore) {
    return checkSpacesAvailable(spaces, date, duration, {
      ignore,
      event: this._event(),
      book_internal: this.book_internal
    });
  }
  _resolveResourceResponses(requested, saved) {
    const require_saved_resource = requested.length > 1;
    return requested.map((space) => {
      const response = saved.find((_) => _.email && _.email === space.email || _.id && _.id === space.id);
      return new Space(__spreadProps(__spreadValues({}, space), {
        response_status: response?.response_status || (response || !require_saved_resource ? space.response_status : "declined")
      }));
    });
  }
  /**
   * Timezone to save with the event. With building timezones on, the
   * building of the event's rooms decides it before the active building.
   */
  async _organiserTimezone(spaces, fallback) {
    if (spaces.length && !multipleSpacesEnabled(this._settings) && this._settings.get("app.events.use_building_timezone")) {
      const [building] = await this._org.loadBuildingsForZones(spaces.map((space) => space.zones || []));
      if (building?.timezone)
        return building.timezone;
    }
    return this.timezone || fallback;
  }
  /** Check the event instant against every selected building's local hours. */
  _checkBuildingBookableHours(spaces, date, date_end, organiser_timezone) {
    return checkBuildingBookableHours(this._org, this._settings, spaces, date, date_end, organiser_timezone);
  }
  /** Throw when the booking rules hide any of the spaces from the host. */
  async _checkResourceRules(spaces, date, duration, host) {
    const user = await this._bookingRulesHost(host);
    await this._whenSettled(this._booking_rules_resource);
    return checkSpaceRules(this._org, spaces, { date, duration, host: new User(user) }, this.booking_rules());
  }
  /**
   * The user whose groups the booking rules check. Another host is read
   * from the engine users API, because only the engine user has the
   * PlaceOS groups that the rule conditions name.
   */
  async _bookingRulesHost(host) {
    const current_user2 = currentUser();
    if (this._settings.get("app.events.force_current_user_for_booking_rules") === true || host === current_user2.email) {
      return current_user2;
    }
    return users_exports.show({ id: host }).then(orThrow).catch(() => ({ email: host, name: host }));
  }
  /** Check for clashing events in a recurring event series. */
  _checkRecurringClashes(event) {
    return checkRecurringClashes(event, this._settings, this._dialog);
  }
  /** Largest setup and breakdown times of the form, defaults and spaces. */
  _overflowTimes(spaces) {
    const default_oflow = this._overflow();
    let [setup, breakdown] = [
      this._model().setup_time || default_oflow.setup,
      this._model().breakdown_time || default_oflow.breakdown
    ];
    for (const space of spaces) {
      const overflow = this._overflow(space.id);
      setup = Math.max(overflow.setup || 0, setup);
      breakdown = Math.max(overflow.breakdown || 0, breakdown);
    }
    return { setup, breakdown };
  }
  async _performBooking(event, query5) {
    this._updateVisitorList(event.attendees);
    const old_system = event.old_system?.id || event.old_system?.email || event.resources[0]?.email;
    const system_id = event.system?.id || event.system?.email || event.resources[0]?.email;
    if (old_system !== system_id) {
      const old_room = [
        old_system,
        event.old_system?.email?.toLowerCase()
      ];
      event.attendees = event.attendees.filter((_) => !old_room.includes(_.id) && !old_room.includes(_.email.toLowerCase()));
    }
    return this.book_internal ? saveBooking(newBookingFromCalendarEvent(__spreadProps(__spreadValues({}, event.toJSON()), {
      // Native recurrence needs weekday indices and millisecond dates.
      recurrence: event.recurrence,
      status: this._settings.get("app.bookings.no_approval") === true && currentUserCanApprove() ? "approved" : "tentative"
    }))).then((_) => newCalendarEventFromBooking(_)) : saveEvent(event, query5);
  }
  /** Snapshot the loaded event to detect edits that only add attendees. */
  _setInitialEvent(value) {
    this._initial_attendees = attendeeEmails2(value);
    this._initial_event_details = eventDetailsKey(value);
  }
  async _removeBookingAfterError(is_new, event, assets = false, e) {
    if (is_new) {
      await (event.from_bookings ? removeBooking(event.id) : removeEvent(event.id, event.resources.length ? {
        calendar: this._model().host || currentUser()?.email,
        system_id: event.resources[0].id
      } : {}));
      throw e?.status === 409 ? i18n("BOOKINGS.ASSETS_CLASH_ERROR") : i18n("CALENDAR_EVENT.ASSETS_ERROR");
    } else if (assets) {
      throw i18n("CALENDAR_EVENT.ASSETS_PARTIAL_ERROR", {
        error: errorMessage(e) || e
      });
    }
    this.removeLoadingTag(Tags.PostBooking);
    throw e;
  }
  _updateVisitorList(attendees) {
    const visitors = attendees.filter((user) => user.is_external);
    if (!visitors?.length)
      return;
    const old_visitors = this._settings.get("visitor-invitees") || [];
    const emails = visitors.map((_) => _.email.toLowerCase());
    this._settings.saveUserSetting("visitor-invitees", unique([
      ...old_visitors.filter((_) => typeof _ === "string" && !emails.includes(_.split("|")[0].toLowerCase())),
      ...visitors.map((_) => `${_.email}|${_.name}|${_.organisation}`)
    ]));
  }
  static {
    this.\u0275fac = function EventFormService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EventFormService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EventFormService, factory: _EventFormService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventFormService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/explore/src/lib/explore-book-qr.component.ts
var _c07 = (a0) => ({ name: a0 });
var DEFAULT_PATH = `workplace/#/explore?space={{id}}`;
var ExploreBookQrComponent = class _ExploreBookQrComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._settings = inject(SettingsService);
    this.space = signal(
      this._data.space,
      ...ngDevMode ? [{ debugName: "space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.qr_code = signal(
      generateQRCode(`${location.origin}${(this._settings.get("app.booking_qr_path") || DEFAULT_PATH).replace("{{id}}", this._data.space?.email)}`),
      ...ngDevMode ? [{ debugName: "qr_code" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ExploreBookQrComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreBookQrComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreBookQrComponent, selectors: [["explore-book-qr"]], decls: 11, vars: 10, consts: [[1, "truncate"], [1, "flex-1"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "p-4"], [1, "m-auto", "h-64", "w-64", 3, "src"]], template: function ExploreBookQrComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header")(1, "h2", 0);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "div", 1);
        \u0275\u0275elementStart(5, "button", 2);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementStart(7, "icon");
        \u0275\u0275text(8, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "main", 3);
        \u0275\u0275element(10, "img", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, "EXPLORE.BOOK_RESOURCE", \u0275\u0275pureFunction1(8, _c07, ctx.space()?.name)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 6, "COMMON.CLOSE"));
        \u0275\u0275advance(5);
        \u0275\u0275property("src", ctx.qr_code(), \u0275\u0275sanitizeUrl);
      }
    }, dependencies: [IconComponent, DialogCloseDirective, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreBookQrComponent, [{
    type: Component,
    args: [{ selector: "explore-book-qr", template: `
        <header>
            <h2 class="truncate">
                {{
                    'EXPLORE.BOOK_RESOURCE' | translate: { name: space()?.name }
                }}
            </h2>
            <div class="flex-1"></div>
            <button
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                icon
                ripple
                appDialogClose
            >
                <icon>close</icon>
            </button>
        </header>
        <main class="p-4">
            <img class="m-auto h-64 w-64" [src]="qr_code()" />
        </main>
    `, imports: [TranslatePipe, IconComponent, DialogCloseDirective] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreBookQrComponent, { className: "ExploreBookQrComponent", filePath: "libs/explore/src/lib/explore-book-qr.component.ts", lineNumber: 38 });
})();

// libs/form-fields/src/lib/duration-field.component.ts
var _c08 = ["*"];
var _forTrack04 = ($index, $item) => $item.id;
function DurationFieldComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, ctx_r2.time() + ctx_r2.duration() * 6e4, ctx_r2.time_format() + " (z)", ctx_r2.tz()), " ");
  }
}
function DurationFieldComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.end_time_error(), " ");
  }
}
function DurationFieldComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "input", 5, 1);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("change", function DurationFieldComponent_Conditional_0_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r1);
      const end_input_r2 = \u0275\u0275reference(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setEndTime(end_input_r2.value));
    })("blur", function DurationFieldComponent_Conditional_0_Template_input_blur_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.touch());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 6);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementStart(6, "icon", 7);
    \u0275\u0275text(7, "arrow_drop_down");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(8, DurationFieldComponent_Conditional_0_Conditional_8_Template, 3, 5, "div", 8);
    \u0275\u0275conditionalCreate(9, DurationFieldComponent_Conditional_0_Conditional_9_Template, 2, 1, "div", 9);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const menu_r4 = \u0275\u0275reference(3);
    \u0275\u0275classProp("opacity-30", ctx_r2.disabled() || ctx_r2.no_options());
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.end_time_value())("disabled", ctx_r2.disabled() || ctx_r2.no_options());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 12, "FORM.TIME_END"))("aria-invalid", !!ctx_r2.end_time_error());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.disabled() || ctx_r2.no_options())("cdkMenuTriggerFor", menu_r4)("cdkMenuPosition", ctx_r2.menu_positions);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 14, "FORM.DURATION_CHOOSE"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.timezone() && ctx_r2.tz() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.end_time_error() ? 9 : -1);
  }
}
function DurationFieldComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, ctx_r2.selected()?.date, ctx_r2.time_format() + " (z)", ctx_r2.tz()), " ");
  }
}
function DurationFieldComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 10)(1, "div", 11)(2, "div", 12);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DurationFieldComponent_Conditional_1_Conditional_6_Template, 3, 5, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "icon", 7);
    \u0275\u0275text(8, "arrow_drop_down");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const menu_r4 = \u0275\u0275reference(3);
    \u0275\u0275classProp("opacity-30", ctx_r2.disabled() || ctx_r2.no_options());
    \u0275\u0275property("disabled", ctx_r2.disabled() || ctx_r2.no_options())("cdkMenuTriggerFor", menu_r4)("cdkMenuPosition", ctx_r2.menu_positions);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", ctx_r2.selected()?.date ? \u0275\u0275pipeBind2(4, 9, ctx_r2.selected()?.date, ctx_r2.selected().id >= 24 * 60 ? "mediumDate" : ctx_r2.time_format()) + " (" : ctx_r2.duration_options()?.length ? "" : \u0275\u0275pipeBind1(5, 12, "FORM.DURATION_EMPTY"), "", ctx_r2.selected()?.name, "", ctx_r2.selected()?.date ? ")" : "", " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.timezone() && ctx_r2.tz() ? 6 : -1);
  }
}
function DurationFieldComponent_ng_template_2_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, option_r6.date, ctx_r2.time_format() + " (z)", ctx_r2.tz()), " ");
  }
}
function DurationFieldComponent_ng_template_2_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 20);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275text(2, " done ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("label", \u0275\u0275pipeBind1(1, 1, "COMMON.SELECTED"));
  }
}
function DurationFieldComponent_ng_template_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function DurationFieldComponent_ng_template_2_For_2_Template_button_click_0_listener() {
      const option_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.setValue(option_r6.id);
      return \u0275\u0275resetView(ctx_r2.touch());
    });
    \u0275\u0275elementStart(1, "div", 18)(2, "div", 19)(3, "div", 12);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DurationFieldComponent_ng_template_2_For_2_Conditional_6_Template, 3, 5, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, DurationFieldComponent_ng_template_2_For_2_Conditional_7_Template, 3, 3, "icon", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-duration", option_r6.id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3(" ", option_r6.date ? \u0275\u0275pipeBind2(5, 6, option_r6.date, option_r6.id >= 24 * 60 ? "mediumDate" : ctx_r2.time_format()) + " (" : "", "", option_r6.name, "", option_r6.date ? ")" : "", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.timezone() && ctx_r2.tz() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selected()?.id === option_r6.id ? 7 : -1);
  }
}
function DurationFieldComponent_ng_template_2_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "FORM.DURATION_EMPTY"), " ");
  }
}
function DurationFieldComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, DurationFieldComponent_ng_template_2_For_2_Template, 8, 9, "button", 15, _forTrack04, false, DurationFieldComponent_ng_template_2_ForEmpty_3_Template, 3, 3, "div", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.duration_options());
  }
}
var DurationFieldComponent = class _DurationFieldComponent {
  constructor() {
    this.menu_positions = MENU_POSITIONS_END;
    this.max = input(
      240,
      ...ngDevMode ? [{ debugName: "max" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.min = input(
      30,
      ...ngDevMode ? [{ debugName: "min" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.step = input(
      15,
      ...ngDevMode ? [{ debugName: "step" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.time = input(
      void 0,
      ...ngDevMode ? [{ debugName: "time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = model(
      void 0,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.custom_options = input(
      [],
      ...ngDevMode ? [{ debugName: "custom_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.use_24hr = input(
      false,
      ...ngDevMode ? [{ debugName: "use_24hr" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.timezone = input(
      "",
      ...ngDevMode ? [{ debugName: "timezone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.end_time = input(
      void 0,
      ...ngDevMode ? [{ debugName: "end_time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_end_time = input(
      false,
      ...ngDevMode ? [{ debugName: "allow_end_time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.end_time_error = signal(
      "",
      ...ngDevMode ? [{ debugName: "end_time_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.end_time_value = computed(
      () => this.time() != null ? format(addMinutes(this.time(), this.duration()), "HH:mm") : "",
      ...ngDevMode ? [{ debugName: "end_time_value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.duration = signal(
      60,
      ...ngDevMode ? [{ debugName: "duration" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.duration_options = signal(
      [],
      ...ngDevMode ? [{ debugName: "duration_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.no_options = signal(
      false,
      ...ngDevMode ? [{ debugName: "no_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._injector = inject(Injector);
    this.time_format = computed(
      () => this.use_24hr() ? "HH : mm" : "h : mm a",
      ...ngDevMode ? [{ debugName: "time_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = computed(
      () => this.duration_options().find((_) => _.id === this.duration()),
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._local_tz = getTimezoneOffsetString(Intl.DateTimeFormat().resolvedOptions().timeZone);
    this.tz = computed(
      () => {
        const tz = this.timezone();
        if (!tz)
          return "";
        const tz_offset = getTimezoneOffsetString(tz);
        return tz_offset === this._local_tz ? "" : tz_offset;
      },
      ...ngDevMode ? [{ debugName: "tz" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this._setDurationOptions();
    this._updateNoOptions();
    this._updateOption();
  }
  ngOnChanges(changes) {
    this._clearEndTimeError();
    if (changes.max || changes.min || changes.step || changes.time || changes.custom_options || changes.end_time || changes.timezone) {
      this._setDurationOptions();
      this._updateNoOptions();
      this._updateOption();
    }
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    this._clearEndTimeError();
    this.duration.set(new_value);
    if (this._onChange) {
      this._onChange(+new_value);
    }
  }
  touch() {
    this._onTouch?.(this.duration());
  }
  /** Convert a local end time on the reference date to a duration in minutes. */
  setEndTime(value) {
    const start = this.time();
    if (!this.allow_end_time() || start == null || this.disabled() || this.no_options())
      return;
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
    const end = match ? set(start, {
      hours: +match[1],
      minutes: +match[2],
      seconds: 0,
      milliseconds: 0
    }) : void 0;
    const duration = end ? differenceInMinutes(end, start) : NaN;
    if (!Number.isFinite(duration) || duration <= 0 || duration < this.min() || duration > this._effectiveMax(this.max(), start)) {
      this.end_time_error.set(i18n("FORM.DURATION_END_ERROR"));
      this._onValidatorChange?.();
      this.touch();
      return;
    }
    this.setValue(duration);
    this._setDurationOptions();
    this._updateNoOptions();
    this.touch();
  }
  _clearEndTimeError() {
    if (!this.end_time_error())
      return;
    this.end_time_error.set("");
    this._onValidatorChange?.();
  }
  /* istanbul ignore next */
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this._clearEndTimeError();
    this.duration.set(value);
    this._setDurationOptions();
    this._updateNoOptions();
    this._updateOption(true);
  }
  _setDurationOptions() {
    this.duration_options.set(this.generateDurationOptions(this.max(), this.min(), this.step()));
  }
  setDisabledState(disabled2) {
    this.disabled.set(disabled2);
    this._updateNoOptions();
  }
  /* istanbul ignore next */
  /**
   * Registers a callback function that is called when the control's value changes in the UI.
   * @param fn The callback function to register
   */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /* istanbul ignore next */
  /**
   * Registers a callback function is called by the forms API on initialization to update the form model on blur.
   * @param fn The callback function to register
   */
  registerOnTouched(fn) {
    this._onTouch = fn;
  }
  /** Mark the control invalid when the selected date has no valid durations. */
  validate(_) {
    if (this.no_options())
      return { no_duration_options: true };
    return this.end_time_error() ? { invalid_end_time: true } : null;
  }
  registerOnValidatorChange(fn) {
    this._onValidatorChange = fn;
  }
  generateDurationOptions(max, min, step) {
    const blocks = [];
    let time = min;
    const timeValue = this.time();
    const date = timeValue ? timeValue : null;
    const effective_max = this._effectiveMax(max, timeValue);
    const latest_end_max = this._effectiveMax(Number.POSITIVE_INFINITY, timeValue);
    const custom_option_ids = new Set([...this.custom_options(), this.duration()].map((_) => Math.round(+_ || 0)).filter((_) => _ > 0));
    for (const option of custom_option_ids) {
      blocks.push({
        id: option,
        date: date && option < 24 * 60 ? addMinutes(date, option).valueOf() : void 0,
        name: option >= 24 * 60 ? `${formatDuration({
          days: Math.floor(option / (24 * 60))
        })}` : `${formatDuration({
          hours: Math.floor(option / 60),
          minutes: option % 60
        })}`
      });
    }
    while (time <= effective_max) {
      blocks.push({
        id: time,
        date: date && time < 24 * 60 ? addMinutes(date, time).valueOf() : void 0,
        name: time === 0 ? formatDuration({ minutes: 0 }, { zero: true }) : time >= 24 * 60 ? `${formatDuration({
          days: Math.floor(time / (24 * 60))
        })}` : `${formatDuration({
          hours: Math.floor(Math.abs(time) / 60),
          minutes: time % 60
        })}`
      });
      time += step;
    }
    blocks.sort((a, b) => a.id - b.id);
    return blocks.filter((option, index, options) => (index === 0 || options[index - 1].id !== option.id) && option.id > 0 && (custom_option_ids.has(option.id) ? option.id <= latest_end_max : option.id >= min && option.id <= effective_max));
  }
  /** Update whether the field should show as disabled due to no options */
  _updateNoOptions() {
    const next_no_options = !this.disabled() && (!this.duration_options() || this.duration_options().length === 0);
    if (this.no_options() === next_no_options)
      return;
    this.no_options.set(next_no_options);
    this._onValidatorChange?.();
  }
  /**
   * Select the first option when the duration is not an option.
   * @param from_write Whether the form wrote the value. The form still gets
   * the new value. A reactive or template form stays pristine, as the user
   * did not change it.
   */
  _updateOption(from_write = false) {
    const duration_options = this.duration_options();
    if (!duration_options?.length)
      return;
    const idx = duration_options.findIndex((_) => _.id === this.duration());
    if (idx >= 0)
      return;
    const control = from_write ? this._injector.get(NgControl, null, {
      self: true,
      optional: true
    })?.control : null;
    const pristine = control instanceof AbstractControl && control.pristine;
    this.setValue(duration_options[0]?.id ?? this.min());
    if (pristine)
      control.markAsPristine();
  }
  _effectiveMax(max, time_value) {
    const end_time = this.end_time();
    if (end_time === void 0 || end_time === null || !time_value) {
      return max;
    }
    const end_time_minutes = end_time * 60;
    const tz = this.timezone() || void 0;
    const { hours, minutes } = getTimeInTimezone(time_value, tz);
    const start_minutes = hours * 60 + minutes;
    return Math.max(0, Math.min(max, end_time_minutes - start_minutes));
  }
  static {
    this.\u0275fac = function DurationFieldComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DurationFieldComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DurationFieldComponent, selectors: [["a-duration-field"], ["duration-field"]], inputs: { max: [1, "max"], min: [1, "min"], step: [1, "step"], time: [1, "time"], disabled: [1, "disabled"], custom_options: [1, "custom_options"], use_24hr: [1, "use_24hr"], timezone: [1, "timezone"], end_time: [1, "end_time"], allow_end_time: [1, "allow_end_time"] }, outputs: { disabled: "disabledChange" }, features: [\u0275\u0275ProvidersFeature([
      provideValueAccessor(() => _DurationFieldComponent),
      {
        provide: NG_VALIDATORS,
        useExisting: forwardRef(() => _DurationFieldComponent),
        multi: true
      }
    ]), \u0275\u0275NgOnChangesFeature], ngContentSelectors: _c08, decls: 6, vars: 1, consts: [["menu", ""], ["end_input", ""], ["type", "button", "duration-field", "", "ripple", "", 1, "border-neutral", "flex", "h-12", "w-full", "items-center", "justify-between", "rounded-sm", "border", "px-2", 3, "disabled", "opacity-30", "cdkMenuTriggerFor", "cdkMenuPosition"], ["error", "", 1, "text-error", "text-xs"], [1, "border-neutral", "flex", "h-12", "w-full", "items-center", "rounded-sm", "border"], ["type", "time", 1, "h-full", "min-w-0", "flex-1", "border-0", "bg-transparent", "px-4", 3, "change", "blur", "value", "disabled"], ["type", "button", "end-time-options", "", 1, "flex", "h-full", "w-12", "shrink-0", "items-center", "justify-center", 3, "disabled", "cdkMenuTriggerFor", "cdkMenuPosition"], [1, "text-2xl"], [1, "text-xs", "opacity-30"], ["role", "alert", 1, "text-error", "text-sm"], ["type", "button", "duration-field", "", "ripple", "", 1, "border-neutral", "flex", "h-12", "w-full", "items-center", "justify-between", "rounded-sm", "border", "px-2", 3, "disabled", "cdkMenuTriggerFor", "cdkMenuPosition"], [1, "flex", "w-1/2", "flex-1", "flex-col", "px-2", "text-left", "leading-tight"], [1, "truncate"], [1, "truncate", "text-xs", "opacity-30"], ["cdkMenu", "", 1, "max-h-60", "min-w-[18rem]"], ["type", "button", "cdkMenuItem", "", 1, "text-left"], ["cdkMenuItem", "", "disabled", ""], ["type", "button", "cdkMenuItem", "", 1, "text-left", 3, "click"], [1, "flex", "items-center", "justify-between"], [1, "flex", "flex-col", "leading-tight"], [1, "ml-2", "text-2xl", 3, "label"]], template: function DurationFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275conditionalCreate(0, DurationFieldComponent_Conditional_0_Template, 10, 16)(1, DurationFieldComponent_Conditional_1_Template, 9, 14, "button", 2);
        \u0275\u0275template(2, DurationFieldComponent_ng_template_2_Template, 4, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275projection(5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.allow_end_time() && ctx.time() != null ? 0 : 1);
      }
    }, dependencies: [
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      CommonModule,
      IconComponent,
      DatePipe,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  width: 100%;\n}\n.no-subscript[_nghost-%COMP%]   [error][_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=duration-field.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DurationFieldComponent, [{
    type: Component,
    args: [{ selector: "a-duration-field,duration-field", template: `
        @if (allow_end_time() && time() != null) {
            <div
                class="border-neutral flex h-12 w-full items-center rounded-sm border"
                [class.opacity-30]="disabled() || no_options()"
            >
                <input
                    #end_input
                    type="time"
                    [attr.aria-label]="'FORM.TIME_END' | translate"
                    class="h-full min-w-0 flex-1 border-0 bg-transparent px-4"
                    [value]="end_time_value()"
                    [disabled]="disabled() || no_options()"
                    [attr.aria-invalid]="!!end_time_error()"
                    (change)="setEndTime(end_input.value)"
                    (blur)="touch()"
                />
                <button
                    type="button"
                    end-time-options
                    [attr.aria-label]="'FORM.DURATION_CHOOSE' | translate"
                    class="flex h-full w-12 shrink-0 items-center justify-center"
                    [disabled]="disabled() || no_options()"
                    [cdkMenuTriggerFor]="menu"
                    [cdkMenuPosition]="menu_positions"
                >
                    <icon class="text-2xl">arrow_drop_down</icon>
                </button>
            </div>
            @if (timezone() && tz()) {
                <div class="text-xs opacity-30">
                    {{
                        time() + duration() * 60000
                            | date: time_format() + ' (z)' : tz()
                    }}
                </div>
            }
            @if (end_time_error()) {
                <div role="alert" class="text-error text-sm">
                    {{ end_time_error() }}
                </div>
            }
        } @else {
            <button
                type="button"
                duration-field
                class="border-neutral flex h-12 w-full items-center justify-between rounded-sm border px-2"
                [disabled]="disabled() || no_options()"
                [class.opacity-30]="disabled() || no_options()"
                ripple
                [cdkMenuTriggerFor]="menu"
                [cdkMenuPosition]="menu_positions"
            >
                <div
                    class="flex w-1/2 flex-1 flex-col px-2 text-left leading-tight"
                >
                    <div class="truncate">
                        {{
                            selected()?.date
                                ? (selected()?.date
                                      | date
                                          : (selected().id >= 24 * 60
                                                ? 'mediumDate'
                                                : time_format())) + ' ('
                                : duration_options()?.length
                                  ? ''
                                  : ('FORM.DURATION_EMPTY' | translate)
                        }}{{ selected()?.name
                        }}{{ selected()?.date ? ')' : '' }}
                    </div>
                    @if (timezone() && tz()) {
                        <div class="truncate text-xs opacity-30">
                            {{
                                selected()?.date
                                    | date: time_format() + ' (z)' : tz()
                            }}
                        </div>
                    }
                </div>
                <icon class="text-2xl">arrow_drop_down</icon>
            </button>
        }
        <!-- The options only render while the menu is open -->
        <ng-template #menu
            ><div cdkMenu class="max-h-60 min-w-[18rem]">
                @for (option of duration_options(); track option.id) {
                    <button
                        type="button"
                        cdkMenuItem
                        class="text-left"
                        [attr.data-duration]="option.id"
                        (click)="setValue(option.id); touch()"
                    >
                        <div class="flex items-center justify-between">
                            <div class="flex flex-col leading-tight">
                                <div class="truncate">
                                    {{
                                        option.date
                                            ? (option.date
                                                  | date
                                                      : (option.id >= 24 * 60
                                                            ? 'mediumDate'
                                                            : time_format())) +
                                              ' ('
                                            : ''
                                    }}{{ option.name
                                    }}{{ option.date ? ')' : '' }}
                                </div>
                                @if (timezone() && tz()) {
                                    <div class="truncate text-xs opacity-30">
                                        {{
                                            option.date
                                                | date
                                                    : time_format() + ' (z)'
                                                    : tz()
                                        }}
                                    </div>
                                }
                            </div>
                            @if (selected()?.id === option.id) {
                                <icon
                                    class="ml-2 text-2xl"
                                    [label]="'COMMON.SELECTED' | translate"
                                >
                                    done
                                </icon>
                            }
                        </div>
                    </button>
                } @empty {
                    <div cdkMenuItem disabled>
                        {{ 'FORM.DURATION_EMPTY' | translate }}
                    </div>
                }
            </div></ng-template
        >
        <div error class="text-error text-xs"><ng-content /></div>
    `, providers: [
      provideValueAccessor(() => DurationFieldComponent),
      {
        provide: NG_VALIDATORS,
        useExisting: forwardRef(() => DurationFieldComponent),
        multi: true
      }
    ], imports: [
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      CommonModule,
      IconComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;c0f5c2f324b2fc75210b7e302452915b30b6a02f7331a6111dd19b404508f7b4;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/duration-field.component.ts */\n:host {\n  width: 100%;\n}\n:host.no-subscript [error] {\n  display: none;\n}\n/*# sourceMappingURL=duration-field.component.css.map */\n"] }]
  }], null, { max: [{ type: Input, args: [{ isSignal: true, alias: "max", required: false }] }], min: [{ type: Input, args: [{ isSignal: true, alias: "min", required: false }] }], step: [{ type: Input, args: [{ isSignal: true, alias: "step", required: false }] }], time: [{ type: Input, args: [{ isSignal: true, alias: "time", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }, { type: Output, args: ["disabledChange"] }], custom_options: [{ type: Input, args: [{ isSignal: true, alias: "custom_options", required: false }] }], use_24hr: [{ type: Input, args: [{ isSignal: true, alias: "use_24hr", required: false }] }], timezone: [{ type: Input, args: [{ isSignal: true, alias: "timezone", required: false }] }], end_time: [{ type: Input, args: [{ isSignal: true, alias: "end_time", required: false }] }], allow_end_time: [{ type: Input, args: [{ isSignal: true, alias: "allow_end_time", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DurationFieldComponent, { className: "DurationFieldComponent", filePath: "libs/form-fields/src/lib/duration-field.component.ts", lineNumber: 210 });
})();

// libs/components/src/lib/controls/autocomplete.component.ts
var _c09 = ["*"];
function AutocompleteComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("id", ctx_r0.panel_id);
  }
}
var next_id = 0;
var AutocompleteComponent = class _AutocompleteComponent {
  constructor() {
    this.panel_id = `app-autocomplete-${next_id++}`;
    this.positions = PANEL_POSITIONS;
    this.viewport_margin = VIEWPORT_MARGIN;
    this.options = contentChildren(OptionComponent, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
      /* istanbul ignore next */
      {}
    )), { descendants: true }));
    this.displayWith = input(
      null,
      ...ngDevMode ? [{ debugName: "displayWith" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.optionSelected = output();
    this.trigger = signal(
      null,
      ...ngDevMode ? [{ debugName: "trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing = computed(
      () => !!this.trigger() && this.options().length > 0,
      ...ngDevMode ? [{ debugName: "showing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.origin = signal(
      inject(ElementRef).nativeElement,
      ...ngDevMode ? [{ debugName: "origin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.width = signal(
      0,
      ...ngDevMode ? [{ debugName: "width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.multiple = () => false;
  }
  isSelected() {
    return false;
  }
  pick(option) {
    this.trigger()?.pick(option);
    this.optionSelected.emit({ value: option.value() });
  }
  /** Show the panel under `box` for the input */
  show(trigger, box) {
    this.origin.set(box);
    this.width.set(box.getBoundingClientRect().width);
    this.trigger.set(trigger);
  }
  /** Hide the panel, if it shows for the input */
  hide(trigger) {
    if (this.trigger() === trigger)
      this.trigger.set(null);
  }
  static {
    this.\u0275fac = function AutocompleteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AutocompleteComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AutocompleteComponent, selectors: [["app-autocomplete"]], contentQueries: function AutocompleteComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx.options, OptionComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { displayWith: [1, "displayWith"] }, outputs: { optionSelected: "optionSelected" }, exportAs: ["appAutocomplete"], features: [\u0275\u0275ProvidersFeature([
      {
        provide: OPTION_HOST,
        useExisting: forwardRef(() => _AutocompleteComponent)
      }
    ])], ngContentSelectors: _c09, decls: 1, vars: 6, consts: [["cdkConnectedOverlay", "", "cdkConnectedOverlayUsePopover", "inline", 3, "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayPush", "cdkConnectedOverlayWidth"], ["role", "listbox", 1, "select-panel", 3, "id"]], template: function AutocompleteComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275template(0, AutocompleteComponent_ng_template_0_Template, 2, 1, "ng-template", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("cdkConnectedOverlayOrigin", ctx.origin())("cdkConnectedOverlayOpen", ctx.showing())("cdkConnectedOverlayPositions", ctx.positions)("cdkConnectedOverlayViewportMargin", ctx.viewport_margin)("cdkConnectedOverlayPush", true)("cdkConnectedOverlayWidth", ctx.width());
      }
    }, dependencies: [CdkConnectedOverlay], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutocompleteComponent, [{
    type: Component,
    args: [{
      selector: "app-autocomplete",
      exportAs: "appAutocomplete",
      template: `
        <!-- A popover next to the input, so the panel stays in the DOM of a
             dialog that the input is in -->
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="showing()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayWidth]="width()"
            cdkConnectedOverlayUsePopover="inline"
        >
            <div class="select-panel" role="listbox" [id]="panel_id">
                <ng-content />
            </div>
        </ng-template>
    `,
      imports: [CdkConnectedOverlay],
      providers: [
        {
          provide: OPTION_HOST,
          useExisting: forwardRef(() => AutocompleteComponent)
        }
      ]
    }]
  }], null, { options: [{ type: ContentChildren, args: [forwardRef(() => OptionComponent), __spreadProps(__spreadValues({}, {
    descendants: true
  }), { isSignal: true })] }], displayWith: [{ type: Input, args: [{ isSignal: true, alias: "displayWith", required: false }] }], optionSelected: [{ type: Output, args: ["optionSelected"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AutocompleteComponent, { className: "AutocompleteComponent", filePath: "libs/components/src/lib/controls/autocomplete.component.ts", lineNumber: 58 });
})();
var AutocompleteTriggerDirective = class _AutocompleteTriggerDirective {
  constructor() {
    this._element = inject(ElementRef);
    this._injector = inject(Injector);
    this._writing = false;
    this.panel = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "panel" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appAutocomplete" }));
    this.connectedTo = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "connectedTo" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appAutocompleteConnectedTo" }));
    this.opened = signal(
      false,
      ...ngDevMode ? [{ debugName: "opened" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing = computed(
      () => this.opened() && !!this.panel()?.showing(),
      ...ngDevMode ? [{ debugName: "showing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_id = signal(
      null,
      ...ngDevMode ? [{ debugName: "active_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  open() {
    const panel = this.panel();
    const host = this._element.nativeElement;
    if (!panel || this.opened() || host.readOnly)
      return;
    const connected = this.connectedTo();
    const box = (connected instanceof ElementRef ? connected.nativeElement : connected) ?? host.closest(".field-box") ?? host;
    panel.show(this, box);
    this._key_manager = new ActiveDescendantKeyManager(panel.options, this._injector).withWrap();
    this._key_manager.change.subscribe(() => this.active_id.set(this._key_manager.activeItem?.id ?? null));
    this.opened.set(true);
  }
  close() {
    if (!this.opened())
      return;
    this.panel()?.hide(this);
    this._key_manager?.setActiveItem(-1);
    this._key_manager?.destroy();
    this._key_manager = void 0;
    this.active_id.set(null);
    this.opened.set(false);
  }
  onInput() {
    if (this._writing)
      return;
    this.open();
    this._key_manager?.setActiveItem(-1);
  }
  onKeydown(keyboard_event) {
    const event = keyboard_event;
    if (event.key === "Escape" && this.showing()) {
      event.preventDefault();
      event.stopPropagation();
      this.close();
    } else if (event.key === "Enter" && this._key_manager?.activeItem) {
      event.preventDefault();
      this._key_manager.activeItem.click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      this.open();
      this._key_manager?.onKeydown(event);
    }
  }
  ngOnDestroy() {
    this.close();
  }
  /** Write the text of a picked option into the input, then close */
  pick(option) {
    const value = option.value();
    const display = this.panel()?.displayWith();
    const text = display ? display(value) : typeof value === "string" || typeof value === "number" ? `${value}` : null;
    if (text !== null) {
      const element = this._element.nativeElement;
      element.value = text ?? "";
      this._writing = true;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      this._writing = false;
    }
    this.close();
  }
  static {
    this.\u0275fac = function AutocompleteTriggerDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AutocompleteTriggerDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AutocompleteTriggerDirective, selectors: [["input", "appAutocomplete", ""], ["textarea", "appAutocomplete", ""]], hostVars: 6, hostBindings: function AutocompleteTriggerDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("focus", function AutocompleteTriggerDirective_focus_HostBindingHandler() {
          return ctx.open();
        })("click", function AutocompleteTriggerDirective_click_HostBindingHandler() {
          return ctx.open();
        })("input", function AutocompleteTriggerDirective_input_HostBindingHandler() {
          return ctx.onInput();
        })("blur", function AutocompleteTriggerDirective_blur_HostBindingHandler() {
          return ctx.close();
        })("keydown", function AutocompleteTriggerDirective_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("role", ctx.panel() ? "combobox" : null)("autocomplete", ctx.panel() ? "off" : null)("aria-autocomplete", ctx.panel() ? "list" : null)("aria-expanded", ctx.panel() ? ctx.showing() : null)("aria-controls", ctx.showing() ? ctx.panel()?.panel_id : null)("aria-activedescendant", ctx.active_id());
      }
    }, inputs: { panel: [1, "appAutocomplete", "panel"], connectedTo: [1, "appAutocompleteConnectedTo", "connectedTo"] } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutocompleteTriggerDirective, [{
    type: Directive,
    args: [{
      selector: "input[appAutocomplete], textarea[appAutocomplete]",
      host: {
        "[attr.role]": 'panel() ? "combobox" : null',
        "[attr.autocomplete]": 'panel() ? "off" : null',
        "[attr.aria-autocomplete]": 'panel() ? "list" : null',
        "[attr.aria-expanded]": "panel() ? showing() : null",
        "[attr.aria-controls]": "showing() ? panel()?.panel_id : null",
        "[attr.aria-activedescendant]": "active_id()",
        "(focus)": "open()",
        "(click)": "open()",
        "(input)": "onInput()",
        "(blur)": "close()",
        "(keydown)": "onKeydown($event)"
      }
    }]
  }], null, { panel: [{ type: Input, args: [{ isSignal: true, alias: "appAutocomplete", required: false }] }], connectedTo: [{ type: Input, args: [{ isSignal: true, alias: "appAutocompleteConnectedTo", required: false }] }] });
})();

// libs/components/src/lib/authenticated-image.directive.ts
var AUTH_COOKIE_REFRESH = 20 * 1e3;
var AUTHORITY_RETRY_DELAY = 300;
var AUTHORITY_RETRY_LIMIT = 200;
var AuthenticatedImageDirective = class _AuthenticatedImageDirective extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._element = inject(ElementRef);
    this._observer = null;
    this._source_version = 0;
    this.source = input(
      void 0,
      ...ngDevMode ? [{ debugName: "source" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnChanges(changes) {
    if (!changes.source)
      return;
    this._source_version += 1;
    this.clearTimeout("load");
    this.clearInterval("auth_cookie");
    this.unsub("media_events");
    this._observer?.disconnect();
    this._observer = null;
    const source = this.source();
    if (!source) {
      this._clearMedia();
      return;
    }
    if (!this._isLocalUrl(source)) {
      this._element.nativeElement.src = source;
      return;
    }
    this._loadWhenVisible(source, this._source_version);
  }
  ngOnDestroy() {
    this._observer?.disconnect();
    this._observer = null;
    super.ngOnDestroy();
  }
  _loadWhenVisible(source, version) {
    if (typeof IntersectionObserver === "undefined") {
      void this._loadImage(source, version);
      return;
    }
    this._observer = new IntersectionObserver((entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) {
        return;
      }
      this._observer?.disconnect();
      this._observer = null;
      void this._loadImage(source, version);
    }, { rootMargin: "300px" });
    this._observer.observe(this._element.nativeElement);
  }
  async _loadImage(source, version, attempt = 0) {
    if (version !== this._source_version || source !== this.source())
      return;
    if (!authority()) {
      if (attempt >= AUTHORITY_RETRY_LIMIT) {
        this._dispatchError(new Error("Auth client is not ready"));
        return;
      }
      this.timeout("load", () => void this._loadImage(source, version, attempt + 1), AUTHORITY_RETRY_DELAY);
      return;
    }
    const is_signage = source.includes("/api/engine/v2/signage");
    const is_api = is_signage || source.includes("/api/engine/v2/uploads");
    const element = this._element.nativeElement;
    if (is_api && !(element instanceof HTMLImageElement)) {
      this._streamMedia(source);
      return;
    }
    if (is_signage) {
      setAuthCookie(this._cookiePath(source));
      element.src = source;
      return;
    }
    const cached = getCachedAuthenticatedImage(source);
    if (cached) {
      this._element.nativeElement.src = cached;
      return;
    }
    try {
      const url = is_api ? await loadAuthenticatedImage(source, this._cookiePath(source)) : await loadAuthenticatedImageWithHeader(source);
      if (version === this._source_version && source === this.source()) {
        this._element.nativeElement.src = url;
      }
    } catch (error) {
      if (version === this._source_version)
        this._dispatchError(error);
    }
  }
  /** Tell listeners, such as an avatar fallback, that the load failed */
  _dispatchError(error) {
    this._element.nativeElement.dispatchEvent(new ErrorEvent("error", { error }));
  }
  /** Remove the old media, so a reused element does not show it */
  _clearMedia() {
    const element = this._element.nativeElement;
    if (!element.hasAttribute("src"))
      return;
    element.removeAttribute("src");
    if (!(element instanceof HTMLImageElement))
      element.load();
  }
  /**
   * Let the browser stream video and audio with range requests, in place
   * of downloading the whole file first. The auth cookie only lasts 30
   * seconds, so it is set again on a timer, and before the events that
   * start new requests, as hidden tabs can delay timers for a minute.
   */
  _streamMedia(source) {
    const media = this._element.nativeElement;
    const cookie_path = this._cookiePath(source);
    const renew = () => setAuthCookie(cookie_path);
    let retried = false;
    const recover = () => {
      if (retried)
        return;
      retried = true;
      renew();
      const time = media.currentTime;
      const was_playing = !media.paused;
      media.load();
      media.currentTime = time;
      if (was_playing)
        void media.play().catch(() => void 0);
    };
    const events = ["play", "seeking", "waiting"];
    for (const name of events)
      media.addEventListener(name, renew);
    media.addEventListener("error", recover);
    document.addEventListener("visibilitychange", renew);
    this.subscription("media_events", () => {
      for (const name of events)
        media.removeEventListener(name, renew);
      media.removeEventListener("error", recover);
      document.removeEventListener("visibilitychange", renew);
    });
    renew();
    this.interval("auth_cookie", renew, AUTH_COOKIE_REFRESH);
    media.src = source;
  }
  /** Whether the source resolves to the current origin. */
  _isLocalUrl(source) {
    try {
      return new URL(source, location.href).origin === location.origin;
    } catch {
      return false;
    }
  }
  /** Return the narrowest cookie path that includes the resource. */
  _cookiePath(source) {
    return source.includes("/api/engine/v2/uploads") ? "/api/engine/v2/uploads" : "/api/engine/v2/signage";
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275AuthenticatedImageDirective_BaseFactory;
      return function AuthenticatedImageDirective_Factory(__ngFactoryType__) {
        return (\u0275AuthenticatedImageDirective_BaseFactory || (\u0275AuthenticatedImageDirective_BaseFactory = \u0275\u0275getInheritedFactory(_AuthenticatedImageDirective)))(__ngFactoryType__ || _AuthenticatedImageDirective);
      };
    })();
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AuthenticatedImageDirective, selectors: [["img", "auth", ""], ["video", "auth", ""], ["audio", "auth", ""]], inputs: { source: [1, "source"] }, features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthenticatedImageDirective, [{
    type: Directive,
    args: [{
      selector: "img[auth], video[auth], audio[auth]"
    }]
  }], null, { source: [{ type: Input, args: [{ isSignal: true, alias: "source", required: false }] }] });
})();

// libs/components/src/lib/user-avatar.component.ts
function UserAvatarComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.initials, " ");
  }
}
function UserAvatarComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 3);
    \u0275\u0275listener("error", function UserAvatarComponent_Conditional_0_Conditional_2_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.photo_failed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("alt", ctx_r0.initials)("source", ctx_r0.user().photo);
  }
}
function UserAvatarComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275conditionalCreate(1, UserAvatarComponent_Conditional_0_Conditional_1_Template, 2, 1, "div", 1)(2, UserAvatarComponent_Conditional_0_Conditional_2_Template, 1, 2, "img", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("user-id", ctx_r0.user().id);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.user().photo || ctx_r0.photo_failed() ? 1 : 2);
  }
}
var UserAvatarComponent = class _UserAvatarComponent {
  constructor() {
    this.user = input(
      void 0,
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.photo_failed = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "photo_failed" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: () => this.user()?.photo,
      computation: () => false
    }));
    this.is_valid = computed(
      () => {
        const user = this.user();
        if (!user)
          return false;
        const name = (user.name || "").trim();
        const email2 = (user.email || "").trim();
        if (name.startsWith("<empty>") || email2.startsWith("<empty>")) {
          return false;
        }
        return !!(name || email2 || user.first_name || user.last_name);
      },
      ...ngDevMode ? [{ debugName: "is_valid" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  get initials() {
    const user = this.user();
    if (!user)
      return "NA";
    if (user.first_name && user.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`;
    }
    let name = (user.name || "").replace(/<[^>]*>/g, " ").trim();
    if (!name)
      name = (user.email || user.name || "").split("@")[0];
    const parts = name.replace(/[()[\]\-+=\\/@<>]+/gi, " ").split(/\s+/).filter(Boolean);
    if (parts.length === 0)
      return "NA";
    return parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : parts[0].slice(0, 2);
  }
  static {
    this.\u0275fac = function UserAvatarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserAvatarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserAvatarComponent, selectors: [["a-user-avatar"]], inputs: { user: [1, "user"] }, decls: 1, vars: 1, consts: [[1, "border-base-100", "bg-base-200", "flex", "h-[2.5em]", "w-[2.5em]", "items-center", "justify-center", "overflow-hidden", "rounded-full", "border-2"], ["initials", "", 1, "text-base-content", "uppercase", "opacity-60"], ["auth", "", 1, "flex", "h-full", "w-full", "items-center", "justify-center", "object-cover", "object-center", 3, "alt", "source"], ["auth", "", 1, "flex", "h-full", "w-full", "items-center", "justify-center", "object-cover", "object-center", 3, "error", "alt", "source"]], template: function UserAvatarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, UserAvatarComponent_Conditional_0_Template, 3, 2, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.is_valid() ? 0 : -1);
      }
    }, dependencies: [AuthenticatedImageDirective], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserAvatarComponent, [{
    type: Component,
    args: [{ selector: "a-user-avatar", template: `
        @if (is_valid()) {
            <div
                class="border-base-100 bg-base-200 flex h-[2.5em] w-[2.5em] items-center justify-center overflow-hidden rounded-full border-2"
                [attr.user-id]="user().id"
            >
                @if (!user().photo || photo_failed()) {
                    <div
                        initials
                        class="text-base-content uppercase opacity-60"
                    >
                        {{ initials }}
                    </div>
                } @else {
                    <img
                        auth
                        class="flex h-full w-full items-center justify-center object-cover object-center"
                        [alt]="initials"
                        [source]="user().photo"
                        (error)="photo_failed.set(true)"
                    />
                }
            </div>
        }
    `, imports: [AuthenticatedImageDirective] }]
  }], null, { user: [{ type: Input, args: [{ isSignal: true, alias: "user", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserAvatarComponent, { className: "UserAvatarComponent", filePath: "libs/components/src/lib/user-avatar.component.ts", lineNumber: 35 });
})();

// libs/form-fields/src/lib/user-search-field.component.ts
var _c010 = ["input"];
var _c12 = (a0) => ({ name: a0 });
function UserSearchFieldComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "a-user-avatar", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("user", ctx);
  }
}
function UserSearchFieldComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 6);
    \u0275\u0275text(1, "search");
    \u0275\u0275elementEnd();
  }
}
function UserSearchFieldComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 8);
  }
}
function UserSearchFieldComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 10)(1, "div", 14);
    \u0275\u0275element(2, "a-user-avatar", 15);
    \u0275\u0275elementStart(3, "div", 16)(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 17);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const user_r1 = ctx.$implicit;
    \u0275\u0275property("value", user_r1);
    \u0275\u0275advance(2);
    \u0275\u0275property("user", user_r1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r1.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r1.email, " ");
  }
}
function UserSearchFieldComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 18);
    \u0275\u0275listener("mousedown", function UserSearchFieldComponent_Conditional_14_Template_app_option_mousedown_0_listener($event) {
      return $event.preventDefault();
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const term_r2 = \u0275\u0275readContextLet(11);
    \u0275\u0275property("value", term_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 2, "FORM.USER_SET_EXTERNAL", \u0275\u0275pureFunction1(5, _c12, term_r2)), " ");
  }
}
function UserSearchFieldComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const term_r2 = \u0275\u0275readContextLet(11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, term_r2 ? "FORM.USER_EMPTY" : ""), " ", ctx_r2.error(), " ");
  }
}
function UserSearchFieldComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function UserSearchFieldComponent_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearUser());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "person_cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLEAR"));
  }
}
var UserSearchFieldComponent = class _UserSearchFieldComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this.autocomplete = input(
      ...ngDevMode ? [void 0, { debugName: "autocomplete" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.use_basic_search = settingSignal("basic_user_search", false);
    this.search_term = signal(
      "",
      ...ngDevMode ? [{ debugName: "search_term" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._search.isLoading(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user = signal(
      null,
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_text = computed(
      () => {
        const term = this.search_term();
        return term && typeof term !== "string" ? this.displayFn(term) : term;
      },
      ...ngDevMode ? [{ debugName: "search_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected_user = computed(
      () => {
        const term = this.search_term();
        return term && typeof term !== "string" && term.email !== EMPTY_USER.email ? term : null;
      },
      ...ngDevMode ? [{ debugName: "selected_user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = model(
      void 0,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.placeholder = input(
      "FORM.USER_SEARCH",
      ...ngDevMode ? [{ debugName: "placeholder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labelled_by = input(
      "",
      ...ngDevMode ? [{ debugName: "labelled_by" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.guests = input(
      void 0,
      ...ngDevMode ? [{ debugName: "guests" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.guests_only = input(
      false,
      ...ngDevMode ? [{ debugName: "guests_only" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disable_search = input(
      false,
      ...ngDevMode ? [{ debugName: "disable_search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.clear = input(
      false,
      ...ngDevMode ? [{ debugName: "clear" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = input(
      "",
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_externals = input(
      false,
      ...ngDevMode ? [{ debugName: "allow_externals" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.query_fn = input(
      async (q, signal2) => {
        const guest_query = () => searchGuests(q, { signal: signal2 }).catch(() => []);
        if (this.guests_only())
          return guest_query();
        const staff = this.use_basic_search() ? await users_exports.query({
          q,
          // No `fields`: the response schema needs all the
          // required fields of a user
          authority_id: authority()?.id
        }, { signal: signal2 }).then(orThrowPage).then((_) => _.data.map((u) => new User(u))).catch(() => []) : await searchStaff(q, { signal: signal2 }).catch(() => []);
        if (!this.guests())
          return staff;
        return [...staff, ...await guest_query()];
      },
      ...ngDevMode ? [{ debugName: "query_fn" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._debounced_term = debounced(this.search_term, 300);
    this._search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ term: this._debounced_term.value() }),
      loader: async ({ params: { term }, abortSignal }) => {
        if (term && typeof term !== "string") {
          const user = term;
          return user.email === EMPTY_USER.email ? [] : [user];
        }
        const selected = this.user();
        if (selected && term === selected.name)
          return [selected];
        if (this.disable_search())
          return [];
        const s = `${term || ""}`.toLowerCase();
        if (this.options()?.length) {
          return this.options().filter((_) => _.email !== EMPTY_USER.email && (_.name?.toLowerCase().includes(s) || _.email?.toLowerCase().includes(s)));
        }
        if (s.length <= 2)
          return [];
        const list = await this.query_fn()(s, abortSignal).catch(() => []);
        return list.filter((_) => !!_ && _.email !== EMPTY_USER.email).sort((a, b) => (a.name?.toLowerCase() || "").localeCompare(b.name?.toLowerCase()));
      }
    }));
    this.search_results = computed(
      () => this._search.value() ?? [],
      ...ngDevMode ? [{ debugName: "search_results" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.registerOnChange = (fn) => this._onChange = fn;
    this.registerOnTouched = (fn) => this._onTouch = fn;
    this.setDisabledState = (s) => this.disabled.set(s);
    this._selection_count = 0;
    this._input_el = viewChild("input", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_input_el" } : (
      /* istanbul ignore next */
      {}
    )), { read: ElementRef }));
    this._autocomplete_trigger = viewChild(
      AutocompleteTriggerDirective,
      ...ngDevMode ? [{ debugName: "_autocomplete_trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value, email2) {
    const selection = ++this._selection_count;
    const value = typeof new_value === "string" ? new User({ name: new_value, email: email2 }) : new_value;
    this._onChange ? this._onChange(value) : null;
    this._onTouch ? this._onTouch(value) : null;
    this.user.set(value);
    this.search_term.set(value);
    if (typeof new_value !== "string" && !this.use_basic_search() && (value?.id || value?.email)) {
      users_exports.show({ id: value.email || value.id }).then(orThrow).then((details) => {
        if (!details || selection !== this._selection_count)
          return;
        const updated = new User(__spreadValues(__spreadValues({}, value), new User(details)));
        this._onChange ? this._onChange(updated) : null;
        this.user.set(updated);
        this.search_term.set(updated);
      }).catch(() => value);
    }
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this._selection_count++;
    this.user.set(value);
    this.resetTerm();
  }
  displayFn(user) {
    return user && user.email !== EMPTY_USER.email && user.name ? user.name : "";
  }
  /** Check if a string is a valid email address */
  isValidEmail(value) {
    const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(value);
  }
  /**
   * Set the value from a typed email address
   * @param email Email address to create a user from
   */
  setValueFromEmail(email2) {
    const name = email2.split("@")[0];
    this.setValue(name, email2);
    this.dismissAutocomplete();
  }
  /** Set the value from a picked option. A string is a typed email address */
  selectOption(value) {
    if (typeof value === "string")
      this.setValueFromEmail(value);
    else
      this.setValue(value);
  }
  clearUser() {
    this._selection_count++;
    this.user.set(null);
    this._onChange ? this._onChange(null) : null;
    this._onTouch ? this._onTouch(null) : null;
    this.resetTerm();
  }
  blurInput() {
    this._input_el()?.nativeElement?.blur();
  }
  selectInputText() {
    setTimeout(() => this._input_el()?.nativeElement?.select());
  }
  dismissAutocomplete() {
    setTimeout(() => {
      this._autocomplete_trigger()?.close();
      this.blurInput();
    });
  }
  resetTerm() {
    this.search_term.set(this.user());
    const input2 = this._input_el()?.nativeElement;
    if (input2)
      input2.value = this.displayFn(this.user());
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275UserSearchFieldComponent_BaseFactory;
      return function UserSearchFieldComponent_Factory(__ngFactoryType__) {
        return (\u0275UserSearchFieldComponent_BaseFactory || (\u0275UserSearchFieldComponent_BaseFactory = \u0275\u0275getInheritedFactory(_UserSearchFieldComponent)))(__ngFactoryType__ || _UserSearchFieldComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserSearchFieldComponent, selectors: [["a-user-search-field"]], viewQuery: function UserSearchFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._input_el, _c010, 5, ElementRef)(ctx._autocomplete_trigger, AutocompleteTriggerDirective, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { autocomplete: [1, "autocomplete"], disabled: [1, "disabled"], placeholder: [1, "placeholder"], labelled_by: [1, "labelled_by"], options: [1, "options"], guests: [1, "guests"], guests_only: [1, "guests_only"], disable_search: [1, "disable_search"], clear: [1, "clear"], error: [1, "error"], allow_externals: [1, "allow_externals"], query_fn: [1, "query_fn"] }, outputs: { disabled: "disabledChange" }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _UserSearchFieldComponent)]), \u0275\u0275InheritDefinitionFeature], decls: 19, vars: 18, consts: [["input", ""], ["auto", "appAutocomplete"], [1, "flex", "w-full", "space-x-2"], [1, "w-1/2", "flex-1"], ["prefix", "", 1, "mr-2", "-ml-1", "flex", "h-8", "w-8", "items-center", "justify-center"], [3, "user"], [1, "block", "flex", "w-6", "items-center", "justify-center", "text-2xl"], ["keyboard", "", 3, "ngModelChange", "focus", "blur", "ngModel", "disabled", "appAutocomplete", "placeholder"], ["suffix", "", "diameter", "24"], [3, "optionSelected", "displayWith"], [3, "value"], ["disabled", ""], ["error", ""], ["icon", "", "ripple", "", 1, "border-secondary", "text-secondary", "h-12", "w-12", "rounded-sm", "border"], [1, "flex", "items-center", "space-x-2"], [1, "-ml-2", 3, "user"], [1, "leading-tight"], [1, "text-xs", "opacity-30"], [3, "mousedown", "value"], ["icon", "", "ripple", "", 1, "border-secondary", "text-secondary", "h-12", "w-12", "rounded-sm", "border", 3, "click"]], template: function UserSearchFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "app-form-field", 3)(2, "div", 4);
        \u0275\u0275conditionalCreate(3, UserSearchFieldComponent_Conditional_3_Template, 1, 1, "a-user-avatar", 5)(4, UserSearchFieldComponent_Conditional_4_Template, 2, 0, "icon", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "input", 7, 0);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275listener("ngModelChange", function UserSearchFieldComponent_Template_input_ngModelChange_5_listener($event) {
          return ctx.search_term.set($event);
        })("focus", function UserSearchFieldComponent_Template_input_focus_5_listener() {
          return ctx.selectInputText();
        })("blur", function UserSearchFieldComponent_Template_input_blur_5_listener() {
          return ctx.resetTerm();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(8, UserSearchFieldComponent_Conditional_8_Template, 1, 0, "app-spinner", 8);
        \u0275\u0275elementStart(9, "app-autocomplete", 9, 1);
        \u0275\u0275listener("optionSelected", function UserSearchFieldComponent_Template_app_autocomplete_optionSelected_9_listener($event) {
          return ctx.selectOption($event.value);
        });
        \u0275\u0275declareLet(11);
        \u0275\u0275repeaterCreate(12, UserSearchFieldComponent_For_13_Template, 8, 4, "app-option", 10, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275conditionalCreate(14, UserSearchFieldComponent_Conditional_14_Template, 3, 7, "app-option", 10);
        \u0275\u0275conditionalCreate(15, UserSearchFieldComponent_Conditional_15_Template, 3, 4, "app-option", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 12);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(18, UserSearchFieldComponent_Conditional_18_Template, 4, 3, "button", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_3_0;
        const auto_r5 = \u0275\u0275reference(10);
        \u0275\u0275advance();
        \u0275\u0275classProp("no-subscript", !ctx.error() && !ctx.selected_user());
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_3_0 = ctx.selected_user()) ? 3 : 4, tmp_3_0);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.search_text())("disabled", ctx.disabled())("appAutocomplete", auto_r5)("placeholder", \u0275\u0275pipeBind1(7, 15, ctx.placeholder()));
        \u0275\u0275attribute("autocomplete", ctx.autocomplete())("aria-labelledby", ctx.labelled_by() || null);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("displayWith", ctx.displayFn);
        const user_list_r6 = ctx.search_results();
        \u0275\u0275advance(2);
        const term_r7 = \u0275\u0275storeLet(ctx.search_term());
        \u0275\u0275advance();
        \u0275\u0275repeater(user_list_r6);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(term_r7 && ctx.allow_externals() && ctx.isValidEmail(term_r7) ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!user_list_r6?.length && (ctx.search_term() || ctx.error()) && !ctx.disable_search() ? 15 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.error());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.clear() ? 18 : -1);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      FormFieldComponent,
      SpinnerComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      IconComponent,
      UserAvatarComponent,
      VirtualKeyboardComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\nicon[_ngcontent-%COMP%] {\n  top: 0.15em;\n  left: -0.15em;\n}\n/*# sourceMappingURL=user-search-field.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserSearchFieldComponent, [{
    type: Component,
    args: [{ selector: "a-user-search-field", template: `
        <div class="flex w-full space-x-2">
            <app-form-field
                class="w-1/2 flex-1"
                [class.no-subscript]="!error() && !selected_user()"
            >
                <div
                    prefix
                    class="mr-2 -ml-1 flex h-8 w-8 items-center justify-center"
                >
                    @if (selected_user(); as user) {
                        <a-user-avatar [user]="user" />
                    } @else {
                        <icon
                            class="block flex w-6 items-center justify-center text-2xl"
                            >search</icon
                        >
                    }
                </div>
                <input
                    #input
                    keyboard
                    [attr.autocomplete]="autocomplete()"
                    [ngModel]="search_text()"
                    (ngModelChange)="search_term.set($event)"
                    [disabled]="disabled()"
                    [appAutocomplete]="auto"
                    [placeholder]="placeholder() | translate"
                    [attr.aria-labelledby]="labelled_by() || null"
                    (focus)="selectInputText()"
                    (blur)="resetTerm()"
                />
                @if (loading()) {
                    <app-spinner suffix diameter="24"></app-spinner>
                }
                <app-autocomplete
                    #auto="appAutocomplete"
                    [displayWith]="displayFn"
                    (optionSelected)="selectOption($event.value)"
                >
                    @let user_list = search_results();
                    @let term = search_term();
                    @for (user of user_list; track $index) {
                        <app-option [value]="user">
                            <div class="flex items-center space-x-2">
                                <a-user-avatar class="-ml-2" [user]="user" />
                                <div class="leading-tight">
                                    <div>{{ user.name }}</div>
                                    <div class="text-xs opacity-30">
                                        {{ user.email }}
                                    </div>
                                </div>
                            </div>
                        </app-option>
                    }
                    @if (term && allow_externals() && isValidEmail(term)) {
                        <!--
                            A string value marks the typed email option. Keep focus in the
                            input on mousedown: blur resets the term, which removes this option
                            before its click
                        -->
                        <app-option
                            [value]="term"
                            (mousedown)="$event.preventDefault()"
                        >
                            {{
                                'FORM.USER_SET_EXTERNAL'
                                    | translate: { name: term }
                            }}
                        </app-option>
                    }
                    @if (
                        !user_list?.length &&
                        (search_term() || error()) &&
                        !disable_search()
                    ) {
                        <app-option disabled>
                            {{ (term ? 'FORM.USER_EMPTY' : '') | translate }}
                            {{ error() }}
                        </app-option>
                    }
                </app-autocomplete>
                <div error>{{ error() }}</div>
            </app-form-field>
            @if (clear()) {
                <button
                    icon
                    ripple
                    class="border-secondary text-secondary h-12 w-12 rounded-sm border"
                    (click)="clearUser()"
                    [attr.aria-label]="'COMMON.CLEAR' | translate"
                >
                    <icon>person_cancel</icon>
                </button>
            }
        </div>
    `, providers: [provideValueAccessor(() => UserSearchFieldComponent)], imports: [
      CommonModule,
      FormsModule,
      FormFieldComponent,
      SpinnerComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      IconComponent,
      TranslatePipe,
      UserAvatarComponent,
      VirtualKeyboardComponent
    ], styles: ["/* angular:styles/component:css;d84628be6394a4ab204c469dc548d2d04b7c619d7a49b10690a47d4a374a3d83;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/user-search-field.component.ts */\n:host {\n  display: block;\n}\nicon {\n  top: 0.15em;\n  left: -0.15em;\n}\n/*# sourceMappingURL=user-search-field.component.css.map */\n"] }]
  }], null, { autocomplete: [{ type: Input, args: [{ isSignal: true, alias: "autocomplete", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }, { type: Output, args: ["disabledChange"] }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], labelled_by: [{ type: Input, args: [{ isSignal: true, alias: "labelled_by", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], guests: [{ type: Input, args: [{ isSignal: true, alias: "guests", required: false }] }], guests_only: [{ type: Input, args: [{ isSignal: true, alias: "guests_only", required: false }] }], disable_search: [{ type: Input, args: [{ isSignal: true, alias: "disable_search", required: false }] }], clear: [{ type: Input, args: [{ isSignal: true, alias: "clear", required: false }] }], error: [{ type: Input, args: [{ isSignal: true, alias: "error", required: false }] }], allow_externals: [{ type: Input, args: [{ isSignal: true, alias: "allow_externals", required: false }] }], query_fn: [{ type: Input, args: [{ isSignal: true, alias: "query_fn", required: false }] }], _input_el: [{ type: ViewChild, args: ["input", __spreadProps(__spreadValues({}, { read: ElementRef }), { isSignal: true })] }], _autocomplete_trigger: [{ type: ViewChild, args: [forwardRef(() => AutocompleteTriggerDirective), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserSearchFieldComponent, { className: "UserSearchFieldComponent", filePath: "libs/form-fields/src/lib/user-search-field.component.ts", lineNumber: 164 });
})();

// libs/explore/src/lib/explore-booking-modal.component.ts
function ExploreBookingModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ":");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "a-user-search-field", 18);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "FORM.HOST"));
    \u0275\u0275advance(5);
    \u0275\u0275property("formField", ctx_r1.form.organiser);
    \u0275\u0275control();
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-info", ctx_r1.alert()[0] === "info")("text-info-content", ctx_r1.alert()[0] === "info")("bg-warning", ctx_r1.alert()[0] === "warn")("text-warning-content", ctx_r1.alert()[0] === "warn")("bg-error", ctx_r1.alert()[0] === "closed")("text-error-content", ctx_r1.alert()[0] === "closed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.alert()[1], " ");
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" at ", \u0275\u0275pipeBind2(1, 1, ctx_r1.model().date, ctx_r1.time_format()), " ");
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275conditionalCreate(7, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Conditional_7_Template, 2, 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "FORM.DATE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 5, ctx_r1.model().date, "mediumDate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.model().all_day ? 7 : -1);
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "a-duration-field", 21);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 6, "FORM.DURATION"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r1.form.duration)("time", ctx_r1.model().date)("max", ctx_r1.max_duration())("end_time", ctx_r1.bookable_hours()?.end)("use_24hr", ctx_r1.use_24hr_time());
    \u0275\u0275control();
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "label", 22);
    \u0275\u0275element(2, "input", 23);
    \u0275\u0275controlCreate();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r1.form.all_day);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.ALL_DAY"), " ");
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 4)(1, "div", 7)(2, "label", 8);
    \u0275\u0275text(3, "Title");
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ":");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field");
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(9, "div", 10);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(12, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_12_Template, 8, 4, "div", 7);
    \u0275\u0275elementStart(13, "div", 7)(14, "label");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 11);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(19, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_19_Template, 2, 13, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 13);
    \u0275\u0275conditionalCreate(21, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Template, 8, 8, "div", 14);
    \u0275\u0275conditionalCreate(22, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_22_Template, 5, 8, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_23_Template, 5, 4, "div", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("formField", ctx_r1.form.title);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, "EXPLORE.BOOKING_TITLE_REQUIRED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.can_book_for_others() ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(16, 11, "EXPLORE.BOOKING_SPACE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.model().resources?.[0]?.display_name || ctx_r1.model().resources?.[0]?.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.alert()?.[0] ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form.date ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.duration ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.allow_all_day() ? 23 : -1);
  }
}
function ExploreBookingModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, ExploreBookingModalComponent_Conditional_5_Conditional_0_Template, 24, 13, "main", 4);
    \u0275\u0275elementStart(1, "footer", 5)(2, "button", 6);
    \u0275\u0275listener("click", function ExploreBookingModalComponent_Conditional_5_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.form ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.SAVE"), " ");
  }
}
function ExploreBookingModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "app-spinner", 24);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 48);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "CALENDAR_EVENT.CHECKING_AVAILABILITY"));
  }
}
var ExploreBookingModalComponent = class _ExploreBookingModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._settings = inject(SettingsService);
    this._event_form = inject(EventFormService);
    this._dialog_ref = inject(DialogRef);
    this._router = inject(Router);
    this._min_loading = signal(
      true,
      ...ngDevMode ? [{ debugName: "_min_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._min_loading() || !!this._event_form.loading(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.alert = signal(
      this._data.alert,
      ...ngDevMode ? [{ debugName: "alert" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.max_duration = settingSignal("events.max_duration", 8 * 60);
    this.bookable_hours = settingSignal("events.bookable_hours", null);
    this.can_book_for_others = settingSignal("events.can_book_for_others", false);
    this.use_24hr_time = settingSignal("use_24_hour_time", false);
    this.time_format = computed(
      () => this.use_24hr_time() ? "HH:mm" : "h:mm a",
      ...ngDevMode ? [{ debugName: "time_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_all_day = settingSignal("events.allow_all_day", false);
  }
  get form() {
    return this._event_form.form;
  }
  get model() {
    return this._event_form.model;
  }
  ngOnInit() {
    if (!this._data.space) {
      notifyError("Error intialising Ad-hoc booking form. [Space missing]");
      console.error("Book Modal Data:", this._data);
      this._dialog_ref.close();
      return;
    }
    this._event_form.newForm();
    this.model.update((m) => __spreadProps(__spreadValues({}, m), {
      resources: [this._data.space],
      host: currentUser().email,
      organiser: currentUser()
    }));
    setTimeout(() => this._min_loading.set(false), 500);
  }
  /**
   * Save the booking. On failure, show the error and keep the modal open.
   * The template calls this without a handler, so it must not reject.
   */
  async save() {
    try {
      await this._event_form.postForm();
    } catch (e) {
      notifyError(e);
      return;
    }
    if (this._settings.app_name.toLowerCase().includes("workplace")) {
      this._router.navigate(["/book", "meeting", "success"]);
    } else {
      notifySuccess(i18n("EXPLORE.BOOKING_SUCCESS"));
    }
    this._dialog_ref.close();
  }
  static {
    this.\u0275fac = function ExploreBookingModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreBookingModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreBookingModalComponent, selectors: [["explore-booking-modal"]], decls: 7, vars: 5, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "items-center", "justify-between", "rounded-sm", "border-none", "p-2"], [1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], ["load", "", 1, "flex", "h-64", "flex-col", "items-center", "justify-center"], [1, "w-[32rem]", "max-w-[85vw]", "px-4"], [1, "border-base-300", "flex", "justify-end", "border-t", "p-2"], ["btn", "", "ripple", "", 1, "mx-2", "w-32", 3, "click"], [1, "flex", "flex-col"], ["for", "title"], ["id", "title", "placeholder", "Booking Title", 3, "formField"], ["error", ""], ["name", "space", 1, "border-base-200", "mb-4", "w-full", "rounded-sm", "border", "px-4", "py-3"], [1, "-mt-2", "mb-4", "rounded-sm", "px-2", "py-1", "text-xs", 3, "bg-info", "text-info-content", "bg-warning", "text-warning-content", "bg-error", "text-error-content"], [1, "flex", "flex-col", "sm:flex-row", "sm:gap-4"], [1, "flex", "w-full", "min-w-48", "flex-1", "flex-col", "sm:w-auto"], [1, "flex", "w-full", "flex-col", "sm:w-auto"], [1, "mb-2", "flex", "justify-end"], ["for", "host"], [1, "mb-4", 3, "formField"], [1, "-mt-2", "mb-4", "rounded-sm", "px-2", "py-1", "text-xs"], [1, "border-base-200", "mb-4", "w-full", "rounded-sm", "border", "px-4", "py-3"], [1, "w-full", 3, "formField", "time", "max", "end_time", "use_24hr"], [1, "flex", "items-center", "gap-2"], ["type", "checkbox", 3, "formField"], [1, "m-4", 3, "diameter"]], template: function ExploreBookingModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, ExploreBookingModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, ExploreBookingModalComponent_Conditional_5_Template, 5, 4)(6, ExploreBookingModalComponent_Conditional_6_Template, 5, 4, "div", 3);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "EXPLORE.BOOKING_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 5 : 6);
      }
    }, dependencies: [
      SpinnerComponent,
      DurationFieldComponent,
      UserSearchFieldComponent,
      FormFieldComponent,
      FormField,
      IconComponent,
      DialogCloseDirective,
      DatePipe,
      TranslatePipe
    ], styles: ["\nheader[_ngcontent-%COMP%] {\n  max-width: calc(100vw + 100%);\n}\n[load][_ngcontent-%COMP%] {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n}\n/*# sourceMappingURL=explore-booking-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreBookingModalComponent, [{
    type: Component,
    args: [{ selector: "explore-booking-modal", template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'EXPLORE.BOOKING_HEADER' | translate }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            @if (form) {
                <main class="w-[32rem] max-w-[85vw] px-4">
                    <div class="flex flex-col">
                        <label for="title">Title<span>*</span>:</label>
                        <app-form-field>
                            <input
                                id="title"
                                [formField]="form.title"
                                placeholder="Booking Title"
                            />
                            <div error>
                                {{
                                    'EXPLORE.BOOKING_TITLE_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    @if (can_book_for_others()) {
                        <div class="flex flex-col">
                            <label for="host"
                                >{{ 'FORM.HOST' | translate
                                }}<span>*</span>:</label
                            >
                            <a-user-search-field
                                [formField]="form.organiser"
                                class="mb-4"
                            ></a-user-search-field>
                        </div>
                    }
                    <div class="flex flex-col">
                        <label
                            >{{ 'EXPLORE.BOOKING_SPACE' | translate }}:</label
                        >
                        <div
                            name="space"
                            class="border-base-200 mb-4 w-full rounded-sm border px-4 py-3"
                        >
                            {{
                                model().resources?.[0]?.display_name ||
                                    model().resources?.[0]?.name
                            }}
                        </div>
                        @if (alert()?.[0]) {
                            <div
                                class="-mt-2 mb-4 rounded-sm px-2 py-1 text-xs"
                                [class.bg-info]="alert()[0] === 'info'"
                                [class.text-info-content]="
                                    alert()[0] === 'info'
                                "
                                [class.bg-warning]="alert()[0] === 'warn'"
                                [class.text-warning-content]="
                                    alert()[0] === 'warn'
                                "
                                [class.bg-error]="alert()[0] === 'closed'"
                                [class.text-error-content]="
                                    alert()[0] === 'closed'
                                "
                            >
                                {{ alert()[1] }}
                            </div>
                        }
                    </div>
                    <div class="flex flex-col sm:flex-row sm:gap-4">
                        @if (form.date) {
                            <div
                                class="flex w-full min-w-48 flex-1 flex-col sm:w-auto"
                            >
                                <label>{{ 'FORM.DATE' | translate }}:</label>
                                <div
                                    class="border-base-200 mb-4 w-full rounded-sm border px-4 py-3"
                                >
                                    {{ model().date | date: 'mediumDate' }}
                                    @if (!model().all_day) {
                                        at
                                        {{ model().date | date: time_format() }}
                                    }
                                </div>
                            </div>
                        }
                        @if (form.duration) {
                            <div class="flex w-full flex-col sm:w-auto">
                                <label
                                    >{{ 'FORM.DURATION' | translate }}:</label
                                >
                                <a-duration-field
                                    [formField]="form.duration"
                                    [time]="model().date"
                                    [max]="max_duration()"
                                    [end_time]="bookable_hours()?.end"
                                    class="w-full"
                                    [use_24hr]="use_24hr_time()"
                                ></a-duration-field>
                            </div>
                        }
                    </div>
                    @if (allow_all_day()) {
                        <div class="mb-2 flex justify-end">
                            <label class="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    [formField]="form.all_day"
                                />
                                {{ 'COMMON.ALL_DAY' | translate }}
                            </label>
                        </div>
                    }
                </main>
            }
            <footer class="border-base-300 flex justify-end border-t p-2">
                <button btn ripple class="mx-2 w-32" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        } @else {
            <div load class="flex h-64 flex-col items-center justify-center">
                <app-spinner class="m-4" [diameter]="48"></app-spinner>
                <p>{{ 'CALENDAR_EVENT.CHECKING_AVAILABILITY' | translate }}</p>
            </div>
        }
    `, imports: [
      DatePipe,
      TranslatePipe,
      SpinnerComponent,
      DurationFieldComponent,
      UserSearchFieldComponent,
      FormFieldComponent,
      FormField,
      IconComponent,
      DialogCloseDirective
    ], styles: ["/* angular:styles/component:css;92dc203883c2e157fe6d9f315fef4a02ef7ca3572d438813349331b81da507b4;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-booking-modal.component.ts */\nheader {\n  max-width: calc(100vw + 100%);\n}\n[load] {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n}\n/*# sourceMappingURL=explore-booking-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreBookingModalComponent, { className: "ExploreBookingModalComponent", filePath: "libs/explore/src/lib/explore-booking-modal.component.ts", lineNumber: 197 });
})();

// libs/explore/src/lib/explore-icon.component.ts
var ExploreIconComponent = class _ExploreIconComponent {
  constructor() {
    this._details = inject(MAP_FEATURE_DATA);
    this.icon = signal(
      this._details.icon || { content: "done" },
      ...ngDevMode ? [{ debugName: "icon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.color = signal(
      this._details.color || "var(--info)",
      ...ngDevMode ? [{ debugName: "color" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.text_color = signal(
      this._details.text_color || "var(--info-content)",
      ...ngDevMode ? [{ debugName: "text_color" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ExploreIconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreIconComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreIconComponent, selectors: [["explore-icon"]], decls: 2, vars: 5, consts: [[1, "border-base-200", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full", "border", "shadow-sm"], [1, "text-xl", 3, "icon"]], template: function ExploreIconComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "icon", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("background-color", ctx.color())("color", ctx.text_color());
        \u0275\u0275advance();
        \u0275\u0275property("icon", ctx.icon());
      }
    }, dependencies: [IconComponent], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  height: 100%;\n  width: 100%;\n  align-items: end;\n  justify-content: end;\n}\n/*# sourceMappingURL=explore-icon.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreIconComponent, [{
    type: Component,
    args: [{ selector: `explore-icon`, template: `
        <div
            class="border-base-200 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm"
            [style.background-color]="color()"
            [style.color]="text_color()"
        >
            <icon [icon]="icon()" class="text-xl"></icon>
        </div>
    `, imports: [IconComponent], styles: ["/* angular:styles/component:css;8d603d396af10dde7f45bddce919375913a5c5b09729ee8e6482881d125d62c7;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-icon.component.ts */\n:host {\n  display: flex;\n  height: 100%;\n  width: 100%;\n  align-items: end;\n  justify-content: end;\n}\n/*# sourceMappingURL=explore-icon.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreIconComponent, { className: "ExploreIconComponent", filePath: "libs/explore/src/lib/explore-icon.component.ts", lineNumber: 30 });
})();

// libs/explore/src/lib/explore-space-info.component.ts
var _c011 = (a0) => ({ count: a0 });
function ExploreSpaceInfoComponent_ng_template_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("source", ctx_r0.space().images[0]);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 8);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.available_until(), " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "icon");
    \u0275\u0275text(2, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(5, 1, "COMMON.PEOPLE_COUNT", \u0275\u0275pureFunction1(5, _c011, ctx_r0.space().capacity), ctx_r0.space().capacity), " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", feature_r2, " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 15);
    \u0275\u0275repeaterCreate(1, ExploreSpaceInfoComponent_ng_template_2_Conditional_16_For_2_Template, 2, 1, "li", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.space().features);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.next().title);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "user");
    \u0275\u0275pipe(2, "async");
    \u0275\u0275elementStart(3, "div", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    const host_r3 = \u0275\u0275pipeBind1(2, 3, \u0275\u0275pipeBind1(1, 1, ctx_r0.next().host));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", host_r3?.name || ctx_r0.next().host, " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 19);
    \u0275\u0275conditionalCreate(3, ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_3_Template, 2, 1, "h3");
    \u0275\u0275conditionalCreate(4, ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_4_Template, 5, 5, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.current() ? "Current" : "Upcoming", " booking ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.hide_meeting_title() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.hide_meeting_details() ? 4 : -1);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "icon");
    \u0275\u0275text(2, "alarm");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" Free ", ctx_r0.next().date > ctx_r0.now() ? "until" : "at", " ", \u0275\u0275pipeBind2(5, 2, ctx_r0.next().date > ctx_r0.now() ? ctx_r0.next().date : ctx_r0.next().date_end, "shortTime"), " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "div", 4);
    \u0275\u0275elementStart(2, "div", 5)(3, "div", 6);
    \u0275\u0275conditionalCreate(4, ExploreSpaceInfoComponent_ng_template_2_Conditional_4_Template, 1, 1, "img", 7)(5, ExploreSpaceInfoComponent_ng_template_2_Conditional_5_Template, 1, 0, "div", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 9)(7, "div", 10);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "uppercase");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, ExploreSpaceInfoComponent_ng_template_2_Conditional_11_Template, 2, 1, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 12)(13, "h4", 13);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, ExploreSpaceInfoComponent_ng_template_2_Conditional_15_Template, 6, 7, "div", 14);
    \u0275\u0275conditionalCreate(16, ExploreSpaceInfoComponent_ng_template_2_Conditional_16_Template, 3, 0, "ul", 15);
    \u0275\u0275conditionalCreate(17, ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Template, 5, 3);
    \u0275\u0275conditionalCreate(18, ExploreSpaceInfoComponent_ng_template_2_Conditional_18_Template, 6, 5, "div", 16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("-translate-x-full", ctx_r0.x_pos() === "end")("-translate-y-full", ctx_r0.y_pos() === "bottom");
    \u0275\u0275property("id", ctx_r0.space().id);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-neutral", ctx_r0.space().images[0])("h-32", ctx_r0.space().images[0])("h-8", !ctx_r0.space().images[0]);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.space().images?.length ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275classMap("text-light rounded-sm border border-white p-1 px-2 capitalize shadow-sm " + ctx_r0.status());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 23, ctx_r0.status() === "not-bookable" ? "COMMON.STATUS_NOT_BOOKABLE" : "COMMON.STATUS_" + \u0275\u0275pipeBind1(9, 21, ctx_r0.status())), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.status() !== "not-bookable" ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.space().display_name || ctx_r0.space().name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.space().capacity >= 0 ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.space().features?.length > 0 && !ctx_r0.hide_features() ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.show_event_details() && ctx_r0.next() && (!ctx_r0.hide_meeting_title() || !ctx_r0.hide_meeting_details()) ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.next() ? 18 : -1);
  }
}
var ExploreSpaceInfoComponent = class _ExploreSpaceInfoComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._details = inject(MAP_FEATURE_DATA);
    this._element = inject(ElementRef);
    this.y_pos = signal(
      "top",
      ...ngDevMode ? [{ debugName: "y_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.x_pos = signal(
      "start",
      ...ngDevMode ? [{ debugName: "x_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.space = this._details.space;
    this.events = this._details.events;
    this.now = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "now" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.next = computed(
      () => {
        return [...this.events()].sort((a, b) => a.date - b.date).filter((item) => item.date_end > this.now() && isSameDay(item.date, this.now()))[0];
      },
      ...ngDevMode ? [{ debugName: "next" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.current = computed(
      () => this.next() ? this.next()?.date <= this.now() && this.next()?.date_end > this.now() : false,
      ...ngDevMode ? [{ debugName: "current" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_event_details = settingSignal("explore.show_event_details", true);
    this.hide_meeting_details = signal(
      true,
      ...ngDevMode ? [{ debugName: "hide_meeting_details" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_meeting_title = signal(
      true,
      ...ngDevMode ? [{ debugName: "hide_meeting_title" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.status = this._details.status;
    this.hide_features = settingSignal("spaces.hide_features", false);
    this.available_until = computed(
      () => "",
      ...ngDevMode ? [{ debugName: "available_until" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    const module = getModule(this.space().id, "Bookings");
    for (const name of [
      "hide_meeting_details",
      "hide_meeting_title"
    ]) {
      this.subscription(name, module.variable(name).subscribe((value) => this[name].set(value !== false)));
    }
    this.timeout("update_offset", () => this.updateOffset(), 200);
    this.interval("time", () => this.now.set(Date.now()), 5e3);
  }
  updateOffset() {
    const pos = this._element.nativeElement.getBoundingClientRect();
    this.x_pos.set(pos.x < document.body.clientWidth / 2 ? "start" : "end");
    this.y_pos.set(pos.y < document.body.clientHeight / 2 ? "top" : "bottom");
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ExploreSpaceInfoComponent_BaseFactory;
      return function ExploreSpaceInfoComponent_Factory(__ngFactoryType__) {
        return (\u0275ExploreSpaceInfoComponent_BaseFactory || (\u0275ExploreSpaceInfoComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ExploreSpaceInfoComponent)))(__ngFactoryType__ || _ExploreSpaceInfoComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreSpaceInfoComponent, selectors: [["explore-space-info"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 6, consts: [["tooltip", ""], ["space_tooltip", ""], ["customTooltip", "", 1, "pointer-events-auto", "relative", "h-full", "w-full", "cursor-pointer", 3, "mouseenter", "content", "backdrop", "xPosition", "yPosition", "hover"], ["name", "space-info", 1, "border-base-300", "bg-base-100", "pointer-events-none", "absolute", "top-0", "left-0", "w-64", "transform", "overflow-hidden", "rounded", "border", "shadow", 3, "id"], [1, "arrow"], [1, "relative"], [1, "bg-opacity-20", "relative", "flex", "w-full", "items-center", "justify-center", "overflow-hidden"], ["auth", "", 1, "min-h-full", "min-w-full", "object-cover", 3, "source"], [1, "bg-base-200", "absolute", "inset-0", "opacity-30"], [1, "absolute", "top-2", "left-2", "flex", "flex-wrap", "text-sm"], ["status", ""], ["available-until", ""], [1, "flex", "flex-col", "px-2", "py-4"], [1, "mb-2", "px-2", "text-xl", "font-medium"], ["capacity", "", 1, "mb-2", "flex", "items-center", "space-x-2", "px-2", "text-base"], [1, "flex", "flex-wrap"], [1, "mt-1", "flex", "items-center", "space-x-2", "px-2", "text-base"], [1, "bg-base-200", "m-1", "rounded-2xl", "px-2", "py-1", "text-xs", "font-medium"], [1, "rounded-sm", "px-2", "pb-1", "text-xs", "opacity-30"], [1, "border-base-300", "mb-1", "flex", "flex-col", "rounded-lg", "border", "p-2"], [1, "text-xs", "opacity-50"]], template: function ExploreSpaceInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275listener("mouseenter", function ExploreSpaceInfoComponent_Template_div_mouseenter_0_listener() {
          return ctx.updateOffset();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(2, ExploreSpaceInfoComponent_ng_template_2_Template, 19, 25, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const space_tooltip_r4 = \u0275\u0275reference(3);
        \u0275\u0275property("content", space_tooltip_r4)("backdrop", false)("xPosition", "center")("yPosition", "center")("hover", true);
        \u0275\u0275attribute("id", ctx.space().map_id || ctx.space().id);
      }
    }, dependencies: [
      IconComponent,
      CustomTooltipComponent,
      AuthenticatedImageDirective,
      AsyncPipe,
      DatePipe,
      UpperCasePipe,
      TranslatePipe,
      UserPipe
    ], styles: ["\n[status][_ngcontent-%COMP%] {\n  background-color: var(--%NS%success);\n  color: var(--%NS%success-content);\n}\n[status].busy[_ngcontent-%COMP%] {\n  background-color: var(--%NS%error);\n  color: var(--%NS%error-content);\n}\n[status].pending[_ngcontent-%COMP%] {\n  background-color: var(--%NS%warn);\n  color: var(--%NS%warn-content);\n}\n[status].not-bookable[_ngcontent-%COMP%] {\n  background-color: var(--%NS%base-300);\n}\n/*# sourceMappingURL=explore-space-info.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSpaceInfoComponent, [{
    type: Component,
    args: [{ selector: "explore-space-info", template: `
        <div
            #tooltip
            customTooltip
            [content]="space_tooltip"
            [backdrop]="false"
            [xPosition]="'center'"
            [yPosition]="'center'"
            [hover]="true"
            [attr.id]="space().map_id || space().id"
            (mouseenter)="updateOffset()"
            class="pointer-events-auto relative h-full w-full cursor-pointer"
        ></div>
        <ng-template #space_tooltip>
            <div
                name="space-info"
                [id]="space().id"
                class="border-base-300 bg-base-100 pointer-events-none absolute top-0 left-0 w-64 transform overflow-hidden rounded border shadow"
                [class.-translate-x-full]="x_pos() === 'end'"
                [class.-translate-y-full]="y_pos() === 'bottom'"
            >
                <div class="arrow"></div>
                <div class="relative">
                    <div
                        class="bg-opacity-20 relative flex w-full items-center justify-center overflow-hidden"
                        [class.bg-neutral]="space().images[0]"
                        [class.h-32]="space().images[0]"
                        [class.h-8]="!space().images[0]"
                    >
                        @if (space().images?.length) {
                            <img
                                auth
                                [source]="space().images[0]"
                                class="min-h-full min-w-full object-cover"
                            />
                        } @else {
                            <div
                                class="bg-base-200 absolute inset-0 opacity-30"
                            ></div>
                        }
                    </div>
                    <div class="absolute top-2 left-2 flex flex-wrap text-sm">
                        <div
                            status
                            [class]="
                                'text-light rounded-sm border border-white p-1 px-2 capitalize shadow-sm ' +
                                status()
                            "
                        >
                            {{
                                (status() === 'not-bookable'
                                    ? 'COMMON.STATUS_NOT_BOOKABLE'
                                    : 'COMMON.STATUS_' + (status() | uppercase)
                                ) | translate
                            }}
                        </div>
                        @if (status() !== 'not-bookable') {
                            <div available-until>
                                {{ available_until() }}
                            </div>
                        }
                    </div>
                    <div class="flex flex-col px-2 py-4">
                        <h4 class="mb-2 px-2 text-xl font-medium">
                            {{ space().display_name || space().name }}
                        </h4>
                        @if (space().capacity >= 0) {
                            <div
                                capacity
                                class="mb-2 flex items-center space-x-2 px-2 text-base"
                            >
                                <icon>group</icon>
                                <div>
                                    {{
                                        'COMMON.PEOPLE_COUNT'
                                            | translate
                                                : { count: space().capacity }
                                                : space().capacity
                                    }}
                                </div>
                            </div>
                        }
                        @if (space().features?.length > 0 && !hide_features()) {
                            <ul class="flex flex-wrap">
                                @for (
                                    feature of space().features;
                                    track feature
                                ) {
                                    <li
                                        class="bg-base-200 m-1 rounded-2xl px-2 py-1 text-xs font-medium"
                                    >
                                        {{ feature }}
                                    </li>
                                }
                            </ul>
                        }
                        @if (
                            show_event_details() &&
                            next() &&
                            (!hide_meeting_title() || !hide_meeting_details())
                        ) {
                            <div
                                class="rounded-sm px-2 pb-1 text-xs opacity-30"
                            >
                                {{ current() ? 'Current' : 'Upcoming' }}
                                booking
                            </div>
                            <div
                                class="border-base-300 mb-1 flex flex-col rounded-lg border p-2"
                            >
                                @if (!hide_meeting_title()) {
                                    <h3>{{ next().title }}</h3>
                                }
                                @if (!hide_meeting_details()) {
                                    @let host = next().host | user | async;
                                    <div class="text-xs opacity-50">
                                        {{ host?.name || next().host }}
                                    </div>
                                }
                            </div>
                        }
                        @if (next()) {
                            <div
                                class="mt-1 flex items-center space-x-2 px-2 text-base"
                            >
                                <icon>alarm</icon>
                                <div>
                                    Free
                                    {{ next().date > now() ? 'until' : 'at' }}
                                    {{
                                        (next().date > now()
                                            ? next().date
                                            : next().date_end
                                        ) | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </ng-template>
    `, imports: [
      AsyncPipe,
      DatePipe,
      UpperCasePipe,
      IconComponent,
      CustomTooltipComponent,
      TranslatePipe,
      AuthenticatedImageDirective,
      UserPipe
    ], styles: ["/* angular:styles/component:css;49d3d38e3c811a7af0b23c1a4eab605a060569aead88ea7b8da86c409617cda8;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-space-info.component.ts */\n[status] {\n  background-color: var(--success);\n  color: var(--success-content);\n}\n[status].busy {\n  background-color: var(--error);\n  color: var(--error-content);\n}\n[status].pending {\n  background-color: var(--warn);\n  color: var(--warn-content);\n}\n[status].not-bookable {\n  background-color: var(--base-300);\n}\n/*# sourceMappingURL=explore-space-info.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreSpaceInfoComponent, { className: "ExploreSpaceInfoComponent", filePath: "libs/explore/src/lib/explore-space-info.component.ts", lineNumber: 224 });
})();

// libs/explore/src/lib/explore-spaces.service.ts
var DEFAULT_COLOURS = {
  free: "#43a047",
  pending: "#ffb300",
  reserved: "#e65100",
  busy: "#e53935",
  "signs-of-life": "#1565c0",
  "not-bookable": "#757575",
  unknown: "#757575"
};
var ExploreSpacesService = class _ExploreSpacesService extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ExploreStateService);
    this._settings = inject(SettingsService);
    this._event_form = inject(EventFormService);
    this._dialog = inject(Dialog);
    this._org = inject(OrganisationService);
    this._building_id = computed(
      () => this._org.active_building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._org_id = computed(
      () => this._building_id() ? this._org.organisation?.id : void 0,
      ...ngDevMode ? [{ debugName: "_org_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_info = {};
    this._statuses = {};
    this._presence = {};
    this._panning = true;
    this._last_action = "";
    this._booking_rules = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: ({ params: id, abortSignal }) => loadBookingRules(id, "room", { signal: abortSignal })
    }));
    this.booking_rules = computed(
      () => this._booking_rules.value() ?? [],
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._room_alerts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_room_alerts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._org_id() || void 0,
      loader: ({ params: id, abortSignal }) => metadata_exports.show({ id, name: `room_alerts` }, { signal: abortSignal }).then(orThrow).then((data) => data[`room_alerts`]).then((_) => _.details || {}).catch(() => ({}))
    }));
    this.room_alerts = computed(
      () => this._room_alerts.value() ?? {},
      ...ngDevMode ? [{ debugName: "room_alerts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const list = this._state.spaces();
      const { is_public } = this._state.options();
      if (is_public)
        return;
      untracked(() => this._bindToSpaces(list));
    });
  }
  _bindToSpaces(list) {
    this.unsubWith("b-");
    this.unsubWith("s-");
    this.unsubWith("c-");
    this._statuses = {};
    const previous_info = this._space_info;
    this._space_info = {};
    for (const space of list || []) {
      const info = previous_info[space.id] || {
        space: signal(new Space(space)),
        events: signal([]),
        status: signal("not-bookable")
      };
      info.space.set(new Space(space));
      info.status.set("not-bookable");
      this._space_info[space.id] = info;
    }
    if (!list?.length)
      return;
    for (const space of list) {
      const mod = getModule(space.id, "Bookings");
      this.subscription(`b-${space.id}`, mod.variable("bookings").subscribe((d) => this.handleBookingsChange(space, d)));
      this.subscription(`s-${space.id}`, mod.variable("status").subscribe((d) => this.handleStatusChange(list, space, d)));
      this.subscription(`c-${space.id}`, mod.variable("presence").subscribe((d) => this.handlePresenceChange(list, space, d)));
    }
    this.updateActions(list);
    this._updateHoverElements(list);
  }
  async bookSpace(space, force = false) {
    if (this._panning && this._last_action === "down")
      return;
    const booking_rules = this.booking_rules();
    const room_alerts = this.room_alerts();
    const { hidden } = rulesForResource({
      date: Date.now(),
      duration: 60,
      resource: space,
      host: currentUser()
    }, booking_rules) || {};
    if (hidden) {
      return notifyError(i18n("EXPLORE.SPACES_PERMISSIONS_ERROR"));
    }
    if (this._statuses[space.id] !== "free" && !force || !space.bookable) {
      return notifyError(i18n("EXPLORE.SPACES_UNAVAILABLE_ERROR", {
        name: space.display_name || space.name
      }));
    }
    if (room_alerts[space.id]?.[0] === "closed") {
      return notifyError(`${room_alerts[space.id][1]}`);
    }
    const bookable_hours = this._settings.get("app.events.bookable_hours");
    if (bookable_hours && !isWithinBookableHours(Date.now(), bookable_hours)) {
      return notifyError(i18n("EXPLORE.OUTSIDE_BOOKABLE_HOURS"));
    }
    if (this._settings.get("app.events.booking_unavailable")) {
      return this._event_form.openEventLinkModal();
    }
    if (space.room_booking_url) {
      const [email_start, email_end] = space.email.split("@");
      const url = space.room_booking_url.replace(/\{id\}/g, encodeURIComponent(space.id)).replace(/\{name\}/g, encodeURIComponent(space.display_name || space.name)).replace(/\{map_id\}/g, encodeURIComponent(space.map_id)).replace(/\{email\}/g, encodeURIComponent(space.email)).replace(/\{email_start\}/g, encodeURIComponent(email_start || "")).replace(/\{email_end\}/g, encodeURIComponent(email_end || ""));
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    this._event_form.newForm();
    this._event_form.model.update((m) => __spreadProps(__spreadValues({}, m), {
      host: currentUser()?.email,
      resources: [space]
    }));
    this._dialog.open(this._settings.get("app.explore.show_booking_qr") ? ExploreBookQrComponent : ExploreBookingModalComponent, {
      data: { space, alert: room_alerts[space.id] }
    });
  }
  handleBookingsChange(space, bookings) {
    if (!bookings)
      return;
    this._space_info[space.id]?.events.set(bookings.map((i) => new CalendarEvent(i)));
  }
  handleStatusChange(spaces, space, status) {
    if (space.bookable)
      this._statuses[space.id] = status || "free";
    else
      delete this._statuses[space.id];
    this._space_info[space.id]?.status.set(this._statuses[space.id] || "not-bookable");
    this.timeout("update_statuses", () => this._updateStatus(spaces), 100);
  }
  handlePresenceChange(spaces, space, presence) {
    this._presence[space.id] = presence;
    this.timeout("update_icons", () => this._updateIcons(spaces), 100);
  }
  async _updateStatus(spaces) {
    const style_map = {};
    const colours = this._settings.get("app.explore.colors") || {};
    for (const space of spaces) {
      if (!this._statuses[space.id])
        continue;
      const status = this._statuses[space.id];
      style_map[`#${space.map_id}`] = {
        fill: colours[`space-${status}`] || colours[`${status}`] || DEFAULT_COLOURS[`${status}`],
        opacity: 0.6
      };
    }
    this._state.setStyles("spaces", style_map);
  }
  /**
   * Set the tooltip features for the spaces. The stable track ID and
   * signal data let the map keep each tooltip component when other
   * features change.
   */
  _updateHoverElements(spaces) {
    const features = [];
    for (const space of spaces) {
      const info = this._space_info[space.id];
      if (!space.map_id || !info)
        continue;
      features.push({
        track_id: `space:hover:${space.id}`,
        location: space.map_id,
        full_size: true,
        no_scale: true,
        content: ExploreSpaceInfoComponent,
        z_index: 10,
        data: __spreadValues({}, info)
      });
    }
    this._state.setFeatures("spaces", features);
  }
  _updateIcons(spaces) {
    if (!this._settings.get("app.show_presence_indicators"))
      return;
    const features = [];
    for (const space of spaces) {
      if (!space.map_id)
        continue;
      features.push({
        location: space.map_id,
        content: ExploreIconComponent,
        data: {
          icon: {
            class: "material-symbols-rounded",
            content: "sensor_occupied"
          },
          color: this._presence[space.id] ? "var(--success)" : "var(--base-content)",
          text_color: this._presence[space.id] ? "var(--success-content)" : "var(--base-100)"
        },
        z_index: 98
      });
    }
    this._state.setFeatures("spaces-presence", features);
  }
  updateActions(spaces) {
    const actions = [];
    for (const space of spaces) {
      if (!space.map_id)
        continue;
      for (const action of ["mousedown", "touchstart"]) {
        actions.push({
          id: space.map_id,
          action,
          priority: 5,
          callback: () => {
            this._panning = false;
            this.timeout("panning", () => this._panning = true, 300);
            this._last_action = "down";
          }
        });
      }
      for (const action of ["mouseup", "touchend"]) {
        actions.push({
          id: space.map_id,
          action,
          priority: 5,
          callback: () => {
            this.bookSpace(space);
            this._last_action = "up";
          }
        });
      }
    }
    this.timeout("set-actions", () => this._state.setActions("spaces", actions), 50);
  }
  static {
    this.\u0275fac = function ExploreSpacesService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreSpacesService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreSpacesService, factory: _ExploreSpacesService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSpacesService, [{
    type: Injectable
  }], () => [], null);
})();

// libs/explore/src/lib/explore-parking.service.ts
function spaceName(space) {
  return space.identifier || space.name || "";
}
function parkingStatus(space, is_assigned, can_book) {
  if (space.bookable === false)
    return "not-bookable";
  if (!can_book)
    return "busy";
  return is_assigned ? "pending" : "free";
}
var ExploreParkingService = class _ExploreParkingService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._state = inject(ExploreStateService);
    this._settings = inject(SettingsService);
    this._bookings = inject(BookingFormService);
    this._parking = inject(ParkingService);
    this._options = signal(
      {},
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._poll = signal(
      0,
      ...ngDevMode ? [{ debugName: "_poll" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._building_id = computed(
      () => this._org.active_building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._active_levels = this._org.active_levels;
    this._parking_users = this._parking.users;
    this._assigned_space = this._parking.assigned_space;
    this._deny_parking_access = this._parking.deny_parking_access;
    this._booked_space = this._parking.booked_space;
    this.options = this._options.asReadonly();
    this.on_book = null;
    this.levels = computed(
      () => this._active_levels().filter((_) => _.tags.includes("parking")),
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booking_rules = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: ({ params: id, abortSignal }) => loadBookingRules(id, "parking", { signal: abortSignal })
    }));
    this.booking_rules = computed(
      () => this._booking_rules.value() ?? [],
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._events_params = computed(() => ({
      is_public: this._state.options().is_public,
      level_id: this._state.level()?.id,
      date: this._options().date,
      all_day: this._options().all_day,
      duration: this._options().duration,
      poll: this._poll()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_events_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._events = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_events" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._events_params(),
      loader: ({ params: { is_public, level_id, date, all_day, duration }, abortSignal }) => {
        if (is_public || !level_id)
          return Promise.resolve([]);
        const time = date ?? Date.now();
        const hours = this._bookableHours();
        const day = getAllDayTimeRange(time, "", hours?.start, hours?.end);
        const start = all_day ? day.date : duration ? time : addMinutes(time, -15);
        const end = all_day ? day.date_end : addMinutes(time, duration || 30);
        return queryAllBookings({
          period_start: getUnixTime(start),
          period_end: getUnixTime(end),
          type: "parking",
          zones: level_id,
          rejected: false
        }, { signal: abortSignal }).catch(() => []);
      }
    }));
    this.events = computed(
      () => this._events.value() ?? [],
      ...ngDevMode ? [{ debugName: "events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._user_events_params = computed(() => ({
      date: this._options().date,
      user: this._options().user
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_events_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._user_events = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_events" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._user_events_params(),
      loader: ({ params: { date, user }, abortSignal }) => queryBookings({
        period_start: getUnixTime(startOfDay(date || Date.now())),
        period_end: getUnixTime(endOfDay(date || Date.now())),
        type: "parking",
        email: user || currentUser()?.email
      }, { signal: abortSignal }).catch(() => [])
    }));
    this.user_events = computed(
      () => this._user_events.value() ?? [],
      ...ngDevMode ? [{ debugName: "user_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_params = computed(() => {
      const levels = this.levels();
      return levels.length ? levels.map((l) => l.id) : void 0;
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._spaces = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._spaces_params(),
      loader: ({ params: zones, abortSignal }) => queryParkingSpacesForZones(zones, { signal: abortSignal }).catch(() => [])
    }));
    this.spaces = computed(
      () => this._spaces.value() ?? [],
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_spaces = computed(
      () => {
        const level = this._state.level();
        return level ? this.spaces().filter((_) => _.zone_id === level.id) : [];
      },
      ...ngDevMode ? [{ debugName: "active_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._users = {};
    this._plate_numbers = {};
    this._available_spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_available_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.available_spaces = this._available_spaces.asReadonly();
    effect(() => {
      const events = this.events();
      const spaces = this.active_spaces();
      const users = this._parking_users();
      const rules = this.booking_rules();
      const { date } = this._options();
      user_group_names();
      untracked(() => {
        const event_by_space = /* @__PURE__ */ new Map();
        for (const e of events) {
          if (!e.rejected && !event_by_space.has(e.asset_id)) {
            event_by_space.set(e.asset_id, e);
          }
        }
        const user_by_email = /* @__PURE__ */ new Map();
        for (const u of users) {
          const email2 = u.email.toLowerCase();
          if (!user_by_email.has(email2))
            user_by_email.set(email2, u);
        }
        const available = spaces.filter((space) => {
          const event = event_by_space.get(space.id);
          const level = this._org.levelWithID([space.zone_id]);
          const assigned = `${event?.user_email || space.assigned_to || ""}`.toLowerCase();
          const user = user_by_email.get(assigned);
          const is_restricted = rulesForResource({
            date: date || Date.now(),
            duration: 60,
            host: currentUser(),
            resource: {
              id: space.id,
              zones: [level?.parent_id, level?.id]
            }
          }, rules)?.hidden;
          this._users[space.id] = assigned;
          this._plate_numbers[space.id] = event?.extension_data?.plate_number || user?.plate_number || void 0;
          return !event && !is_restricted && space.bookable !== false;
        });
        this._available_spaces.set(available);
        this._updateParkingSpaces(spaces, available);
      });
    });
    this.setOptions({
      enable_booking: this._settings.get("app.parking.enable_maps") !== false
    });
  }
  startPolling() {
    this.interval("poll", () => this._poll.set(Date.now()), 10 * 1e3);
    this._poll.set(Date.now());
    return () => this.stopPolling();
  }
  stopPolling() {
    this.clearInterval("poll");
  }
  setOptions(options) {
    this._options.update((value) => __spreadValues(__spreadValues({}, value), options));
  }
  /** Bookable hours for parking, or for all bookings when parking has none */
  _bookableHours() {
    return this._settings.get("app.parking.bookable_hours") || this._settings.get("app.bookings.bookable_hours") || null;
  }
  /** Set the map styles, info cards and booking actions of the spaces */
  _updateParkingSpaces(spaces, available) {
    const styles = {};
    const features = [];
    const actions = [];
    const colours = this._settings.get("app.explore.colors") || {};
    const options = this._options();
    const available_ids = new Set(available.map((_) => _.id));
    const app_name = this._settings.app_name.toLowerCase();
    const is_workplace = app_name.includes("workplace") || app_name.includes("staff");
    for (const space of spaces) {
      const can_book = available_ids.has(space.id);
      const is_assigned = is_workplace ? false : !!space.assigned_to;
      const id = space.map_id || space.id;
      const status = parkingStatus(space, is_assigned, can_book);
      styles[`#${id}`] = {
        fill: colours[`parking-${status}`] || colours[`${status}`] || DEFAULT_COLOURS[`${status}`],
        opacity: 0.6
      };
      features.push({
        location: `${id}`,
        content: ExploreParkingInfoComponent,
        z_index: 20,
        hover: true,
        data: __spreadProps(__spreadValues({}, space), {
          user: this._users[space.id],
          plate_number: this._plate_numbers[space.id],
          status: status === "pending" && is_assigned ? "reserved" : status
        })
      });
      if (!can_book)
        continue;
      actions.push({
        id,
        action: "click",
        priority: 10,
        callback: () => this._bookSpace(space, status)
      });
    }
    this._state.setActions("parking", options.enable_booking ? actions : []);
    this._state.setStyles("parking", styles);
    this._state.setFeatures("parking", features);
  }
  /**
   * Book a space that the user clicked on the map.
   * Uses `on_book` when it is set. Otherwise checks that the user can book
   * the space, then opens the booking form for it.
   * Shows booking errors itself and does not reject for them.
   */
  async _bookSpace(space, status) {
    if (this.on_book) {
      await this.on_book(space);
      this._poll.set(Date.now());
      return;
    }
    const error = this._bookingError(space, status);
    if (error)
      return notifyError(error);
    this._bookings.newForm("parking");
    this._bookings.setOptions({ type: "parking" });
    const options = this._options();
    const bookable_hours = this._bookableHours();
    if (bookable_hours && !this._settings.get("app.parking.allow_time_changes") && !isWithinBookableHours(Date.now(), bookable_hours)) {
      return notifyError(i18n("EXPLORE.OUTSIDE_BOOKABLE_HOURS"));
    }
    const user = options.host || currentUser();
    const user_email = user?.email;
    const zone = this._org.levelWithID([
      space.zone_id || space.zone
    ]) || this._state.active_level;
    let date = !options.date || isSameDay(options.date, Date.now()) ? startOfMinute(Date.now()).valueOf() : setHours(options.date, 8).valueOf();
    if (bookable_hours) {
      date = alignDateToBookableHours(date, bookable_hours);
    }
    this._bookings.model.update((m) => __spreadProps(__spreadValues({}, m), {
      resources: [space],
      asset_id: space.id,
      asset_name: spaceName(space),
      date,
      duration: 11 * 60,
      all_day: true,
      map_id: space?.map_id || space?.id,
      description: spaceName(space),
      user,
      user_email,
      booking_type: "parking",
      zones: [
        this._org.organisation.id,
        this._org.region?.id,
        zone?.parent_id,
        zone?.id
      ]
    }));
    try {
      await this._bookings.confirmPost();
    } catch (e) {
      if (e === "User cancelled")
        return;
      notifyError(i18n("EXPLORE.PARKING_BOOKING_ERROR", {
        name: spaceName(space) || space.id,
        error: e.message || e.error || e
      }));
      return;
    }
    notifySuccess(i18n("EXPLORE.PARKING_BOOKING_SUCCESS", {
      name: spaceName(space) || space.id
    }));
    this.timeout("poll", () => this._poll.set(Date.now()), 1e3);
  }
  /** Message that tells why the user cannot book the space, or null */
  _bookingError(space, status) {
    if (this._deny_parking_access()) {
      const space_zone = this._org.levelWithID([space.zone_id]);
      return i18n("EXPLORE.PARKING_PERMISSIONS_ERROR", {
        name: space_zone?.display_name || space_zone?.name
      });
    }
    if (this._assigned_space() && this._booked_space()) {
      return i18n("EXPLORE.PARKING_ASSIGNED_ERROR", {
        name: spaceName(space) || space.id
      });
    }
    if (this._booked_space()) {
      return i18n("EXPLORE.PARKING_EXISTING_ERROR");
    }
    if (status !== "free") {
      return i18n("EXPLORE.UNAVAILABLE_ERROR", {
        name: spaceName(space) || "Parking Space"
      });
    }
    const user_groups = currentUser()?.groups || [];
    if (space.place_groups?.length && !space.place_groups.find((_) => user_groups.includes(_))) {
      return i18n("EXPLORE.NOT_ALLOWED_ERROR", {
        name: spaceName(space)
      });
    }
    return null;
  }
  static {
    this.\u0275fac = function ExploreParkingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreParkingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreParkingService, factory: _ExploreParkingService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreParkingService, [{
    type: Injectable
  }], () => [], null);
})();

export {
  setAuthCookie,
  AuthenticatedImageDirective,
  getMapDetails,
  ExploreStateService,
  InteractiveMapComponent,
  AutocompleteComponent,
  AutocompleteTriggerDirective,
  searchStaff,
  showStaff,
  queryBookings,
  DurationFieldComponent,
  UserSearchFieldComponent,
  loadBookingRules,
  ExploreIconComponent,
  DEFAULT_COLOURS,
  ExploreSpacesService,
  SpacesService,
  queryDeskAssets,
  queryDeskAssetsInZone,
  deskFromAsset,
  BookingFormService,
  ExploreParkingService
};
//# debugId=2dd80c7f-a43b-5f7c-8a24-7dbcf8ade286
//# sourceMappingURL=chunk-WGQL4APY.js.map
