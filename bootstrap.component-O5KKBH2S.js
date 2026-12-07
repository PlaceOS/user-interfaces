import {
  SpinnerComponent
} from "./chunk-VTLS7I6L.js";
import {
  PANEL_POSITIONS,
  VIEWPORT_MARGIN
} from "./chunk-U5NH3S5F.js";
import "./chunk-VP3T3RSF.js";
import {
  CdkConnectedOverlay,
  Overlay
} from "./chunk-KKFWKZYD.js";
import {
  FormFieldComponent
} from "./chunk-U4CJYTKD.js";
import "./chunk-J4CHSGKT.js";
import {
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel
} from "./chunk-XEYZ5TAW.js";
import {
  STORE_DISPLAY_KEY,
  hasBootstrappedDisplay
} from "./chunk-OQDJRCPY.js";
import {
  RemoteSetupService
} from "./chunk-7TTZGFLG.js";
import {
  TranslatePipe
} from "./chunk-VYU5E2CD.js";
import "./chunk-3EONKEEQ.js";
import {
  OrganisationService
} from "./chunk-2IYO5UTV.js";
import {
  AsyncHandler,
  SettingsService,
  VERSION
} from "./chunk-EXAVIABW.js";
import {
  i18n,
  log,
  orThrowPage,
  signage_templates_exports,
  systems_exports
} from "./chunk-37IRTNPZ.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-I3XY3TJK.js";
import "./chunk-ATRL5KJS.js";
import "./chunk-K742HDGY.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-XPOMQQI5.js";
import {
  IconComponent
} from "./chunk-6GAX7UK2.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-V6WT3DQV.js";
import {
  CommonModule,
  Component,
  ContentChild,
  ContentChildren,
  DatePipe,
  DestroyRef,
  Directive,
  ElementRef,
  InjectionToken,
  Injector,
  Input,
  Output,
  afterEveryRender,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  effect,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuerySignal,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-7Q4TLJSP.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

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
      const first = dark(r, x, y);
      const second = y + 1 >= W ? true : dark(r, x, y + 1);
      out += !first && !second ? "\u2588" : !first && second ? "\u2580" : first && !second ? "\u2584" : " ";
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
  const { m, map } = r;
  const row = new Uint8Array(W);
  let prevMy = -2;
  for (let y = 0, i = 0; y < W; y++) {
    const my = map[y];
    if (my !== prevMy) {
      prevMy = my;
      row.fill(0);
      if (my >= 0) {
        for (let x = 0; x < W; x++)
          if (map[x] >= 0)
            row[x] = matGet(m, map[x], my);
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
  const map = new Int32Array(W);
  for (let i = 0; i < W; i++) {
    const f = Math.floor(i / scale) - border;
    map[i] = f >= 0 && f < m.size ? f : -1;
  }
  const r = { m, W, map };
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

// libs/components/src/lib/controls/option.component.ts
var _c0 = ["*"];
function OptionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "span", 0);
  }
}
var OPTION_HOST = new InjectionToken("OPTION_HOST");
var next_id = 0;
var OptionComponent = class _OptionComponent {
  constructor() {
    this._host = inject(OPTION_HOST);
    this._element = inject(ElementRef);
    this.id = `app-option-${next_id++}`;
    this.value = input(
      ...ngDevMode ? [void 0, { debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active = signal(
      false,
      ...ngDevMode ? [{ debugName: "active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.multiple = computed(
      () => this._host.multiple(),
      ...ngDevMode ? [{ debugName: "multiple" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = computed(
      () => {
        this.value();
        return this._host.isSelected(this);
      },
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /**
   * Whether the user can pick the option. A plain property, as the
   * key manager reads it to skip the option.
   */
  set disabled(value) {
    this._disabled.set(value);
  }
  get disabled() {
    return this._disabled();
  }
  /** Display text of the option */
  getLabel() {
    return this._element.nativeElement.textContent?.trim() ?? "";
  }
  pickOption() {
    if (!this.disabled)
      this._host.pick(this);
  }
  /**
   * Pick the option from the keyboard. It clicks the option, so a
   * `(click)` handler on the `app-option` runs as it does for the mouse.
   */
  click() {
    this._element.nativeElement.click();
  }
  setActiveStyles() {
    this.active.set(true);
    this._element.nativeElement.scrollIntoView?.({ block: "nearest" });
  }
  setInactiveStyles() {
    this.active.set(false);
  }
  static {
    this.\u0275fac = function OptionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OptionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OptionComponent, selectors: [["app-option"]], hostAttrs: ["role", "option"], hostVars: 5, hostBindings: function OptionComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("mousedown", function OptionComponent_mousedown_HostBindingHandler($event) {
          return $event.preventDefault();
        })("click", function OptionComponent_click_HostBindingHandler() {
          return ctx.pickOption();
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id);
        \u0275\u0275attribute("aria-selected", ctx.selected())("aria-disabled", ctx.disabled);
        \u0275\u0275classProp("active", ctx.active());
      }
    }, inputs: { value: [1, "value"], disabled: [2, "disabled", "disabled", booleanAttribute] }, ngContentSelectors: _c0, decls: 3, vars: 1, consts: [["aria-hidden", "true", 1, "option-check"], [1, "option-text"]], template: function OptionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275conditionalCreate(0, OptionComponent_Conditional_0_Template, 1, 0, "span", 0);
        \u0275\u0275domElementStart(1, "span", 1);
        \u0275\u0275projection(2);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.multiple() ? 0 : -1);
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OptionComponent, [{
    type: Component,
    args: [{
      selector: "app-option",
      template: `
        @if (multiple()) {
            <span class="option-check" aria-hidden="true"></span>
        }
        <span class="option-text"><ng-content /></span>
    `,
      host: {
        role: "option",
        "[id]": "id",
        "[attr.aria-selected]": "selected()",
        "[attr.aria-disabled]": "disabled",
        "[class.active]": "active()",
        // Keep the focus on the select or input that owns the option
        "(mousedown)": "$event.preventDefault()",
        "(click)": "pickOption()"
      }
    }]
  }], null, { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }], disabled: [{
    type: Input,
    args: [{ transform: booleanAttribute }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OptionComponent, { className: "OptionComponent", filePath: "libs/components/src/lib/controls/option.component.ts", lineNumber: 51 });
})();

// libs/components/src/lib/controls/select.component.ts
var _c02 = [[["app-select-trigger"]], [["", "select-search", ""]], "*"];
var _c1 = ["app-select-trigger", "[select-search]", "*"];
function SelectComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.placeholder());
  }
}
function SelectComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projection(0);
  }
}
function SelectComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r0.display(), " ");
  }
}
function SelectComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275listener("keydown", function SelectComponent_ng_template_5_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPanelKeydown($event));
    });
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementStart(2, "div", 5);
    \u0275\u0275projection(3, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r0.panel_id);
    \u0275\u0275attribute("aria-multiselectable", ctx_r0.multiple());
  }
}
var SelectTriggerDirective = class _SelectTriggerDirective {
  static {
    this.\u0275fac = function SelectTriggerDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SelectTriggerDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _SelectTriggerDirective, selectors: [["app-select-trigger"]] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectTriggerDirective, [{
    type: Directive,
    args: [{ selector: "app-select-trigger" }]
  }], null, null);
})();
var SAME_VALUE = (a, b) => a === b;
var PANEL_KEYS = ["ArrowUp", "ArrowDown", "Enter", "Escape", "Tab"];
var next_id2 = 0;
var SelectComponent = class _SelectComponent {
  constructor() {
    this._element = inject(ElementRef);
    this._injector = inject(Injector);
    this._onChange = () => void 0;
    this._onTouched = () => void 0;
    this.panel_id = `app-select-panel-${next_id2++}`;
    this.positions = PANEL_POSITIONS;
    this.viewport_margin = VIEWPORT_MARGIN;
    this.value = model(
      ...ngDevMode ? [void 0, { debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.placeholder = input(
      "",
      ...ngDevMode ? [{ debugName: "placeholder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.multiple = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "multiple" } : (
      /* istanbul ignore next */
      {}
    )), { transform: booleanAttribute }));
    this.disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
      /* istanbul ignore next */
      {}
    )), { transform: booleanAttribute }));
    this.compareWith = input(
      SAME_VALUE,
      ...ngDevMode ? [{ debugName: "compareWith" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectionChange = output();
    this.openedChange = output();
    this.options = contentChildren(OptionComponent, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
      /* istanbul ignore next */
      {}
    )), { descendants: true }));
    this.custom_trigger = contentChild(
      SelectTriggerDirective,
      ...ngDevMode ? [{ debugName: "custom_trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.opened = signal(
      false,
      ...ngDevMode ? [{ debugName: "opened" }] : (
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
    this.origin = signal(
      this._element,
      ...ngDevMode ? [{ debugName: "origin" }] : (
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
    this._form_disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "_form_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_disabled = computed(
      () => this.disabled() || this._form_disabled(),
      ...ngDevMode ? [{ debugName: "is_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = computed(
      () => this.options().filter((option) => this.isSelected(option)),
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._display = signal(
      "",
      ...ngDevMode ? [{ debugName: "_display" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.empty = computed(
      () => {
        const value = this.value();
        if (Array.isArray(value))
          return !value.length;
        const blank = value === void 0 || value === null || value === "";
        return blank && !this._display();
      },
      ...ngDevMode ? [{ debugName: "empty" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._placeholder_label = null;
    this.display = this._display.asReadonly();
    afterEveryRender(() => {
      const text = this.selected().map((option) => option.getLabel()).join(", ");
      if (text !== this._display())
        this._display.set(text);
      this._labelFromPlaceholder();
    });
  }
  /**
   * A combobox does not take its name from its text, so use the
   * placeholder when the page gives the select no label. A label that the
   * page sets later replaces it.
   */
  _labelFromPlaceholder() {
    const host = this._element.nativeElement;
    const current = host.getAttribute("aria-label");
    const own = this._placeholder_label !== null && current === this._placeholder_label;
    if (!own) {
      this._placeholder_label = null;
      if (current !== null || host.hasAttribute("aria-labelledby")) {
        return;
      }
    }
    const placeholder = host.hasAttribute("aria-labelledby") ? "" : this.placeholder();
    if (!placeholder) {
      if (own)
        host.removeAttribute("aria-label");
      this._placeholder_label = null;
    } else if (placeholder !== current) {
      host.setAttribute("aria-label", placeholder);
      this._placeholder_label = placeholder;
    }
  }
  isSelected(option) {
    const value = this.value();
    const same = this.compareWith();
    return this.multiple() && Array.isArray(value) ? value.some((item) => same(option.value(), item)) : same(option.value(), value);
  }
  pick(option) {
    const option_value = option.value();
    if (this.multiple()) {
      const value = this.value();
      const list = Array.isArray(value) ? value : [];
      const same = this.compareWith();
      const next = list.some((item) => same(option_value, item)) ? list.filter((item) => !same(option_value, item)) : [...list, option_value];
      this._setValue(next);
      this._key_manager?.setActiveItem(option);
      return;
    }
    this._setValue(option_value);
    this.close();
  }
  open() {
    if (this.opened() || this.is_disabled())
      return;
    const host = this._element.nativeElement;
    const box = host.closest(".field-box") ?? host;
    this.origin.set(box);
    this.width.set(box.getBoundingClientRect().width);
    this._key_manager = new ActiveDescendantKeyManager(this.options, this._injector).withWrap().withTypeAhead();
    this._key_manager.change.subscribe(() => this.active_id.set(this._key_manager.activeItem?.id ?? null));
    this.opened.set(true);
    this.openedChange.emit(true);
    requestAnimationFrame(() => {
      const first = this.selected()[0];
      if (first)
        this._key_manager?.setActiveItem(first);
      else
        this._key_manager?.setFirstItemActive();
    });
  }
  close() {
    if (!this.opened())
      return;
    const doc = this._element.nativeElement.ownerDocument;
    const panel = doc.getElementById(this.panel_id)?.parentElement;
    const refocus = !!panel?.contains(doc.activeElement);
    this.opened.set(false);
    this.active_id.set(null);
    this._key_manager?.setActiveItem(-1);
    this._key_manager?.destroy();
    this._key_manager = void 0;
    this._onTouched();
    this.openedChange.emit(false);
    if (refocus)
      this.focus();
  }
  toggle() {
    if (this.opened())
      this.close();
    else
      this.open();
  }
  focus() {
    this._element.nativeElement.focus();
  }
  /** Close on a click outside the panel. A click on the select toggles it */
  onOutsideClick(event) {
    const target = event.target;
    if (!this._element.nativeElement.contains(target))
      this.close();
  }
  onBlur() {
    if (!this.opened())
      this._onTouched();
  }
  onKeydown(keyboard_event) {
    const event = keyboard_event;
    if (this.is_disabled())
      return;
    const key = event.key;
    if (!this.opened()) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(key)) {
        event.preventDefault();
        this.open();
      }
      return;
    }
    if (key === "Escape" || key === "Tab") {
      if (key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
      this.close();
    } else if (key === "Enter" || key === " " && !this._typing()) {
      event.preventDefault();
      this._key_manager?.activeItem?.click();
    } else {
      this._key_manager?.onKeydown(event);
    }
  }
  /**
   * Keys from the `select-search` input. The input is in the panel, not in
   * the select, so the keys that move through the options come here.
   */
  onPanelKeydown(event) {
    if (!PANEL_KEYS.includes(event.key) || event.ctrlKey || event.metaKey) {
      return;
    }
    this.onKeydown(event);
  }
  writeValue(value) {
    this.value.set(value);
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(disabled) {
    this._form_disabled.set(disabled);
  }
  _setValue(value) {
    this.value.set(value);
    this._onChange(value);
    this.selectionChange.emit({ value });
  }
  /** Whether a typeahead search is in progress, so space is part of it */
  _typing() {
    return !!this._key_manager?.isTyping();
  }
  static {
    this.\u0275fac = function SelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SelectComponent, selectors: [["app-select"]], contentQueries: function SelectComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx.options, OptionComponent, 5)(dirIndex, ctx.custom_trigger, SelectTriggerDirective, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, hostAttrs: ["role", "combobox", "aria-haspopup", "listbox"], hostVars: 7, hostBindings: function SelectComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function SelectComponent_click_HostBindingHandler() {
          return ctx.toggle();
        })("keydown", function SelectComponent_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        })("blur", function SelectComponent_blur_HostBindingHandler() {
          return ctx.onBlur();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("tabindex", ctx.is_disabled() ? -1 : 0)("aria-disabled", ctx.is_disabled())("aria-expanded", ctx.opened())("aria-controls", ctx.opened() ? ctx.panel_id : null)("aria-activedescendant", ctx.active_id());
        \u0275\u0275classProp("disabled", ctx.is_disabled());
      }
    }, inputs: { value: [1, "value"], placeholder: [1, "placeholder"], multiple: [1, "multiple"], disabled: [1, "disabled"], compareWith: [1, "compareWith"] }, outputs: { value: "valueChange", selectionChange: "selectionChange", openedChange: "openedChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _SelectComponent),
        multi: true
      },
      {
        provide: OPTION_HOST,
        useExisting: forwardRef(() => _SelectComponent)
      }
    ])], ngContentSelectors: _c1, decls: 6, vars: 8, consts: [[1, "select-value"], [1, "select-placeholder"], ["aria-hidden", "true", 1, "select-arrow"], ["cdkConnectedOverlay", "", "cdkConnectedOverlayUsePopover", "inline", 3, "overlayOutsideClick", "detach", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayPush", "cdkConnectedOverlayMinWidth", "cdkConnectedOverlayDisposeOnNavigation"], [1, "select-panel", 3, "keydown"], ["role", "listbox", 3, "id"]], template: function SelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c02);
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275conditionalCreate(1, SelectComponent_Conditional_1_Template, 2, 1, "span", 1)(2, SelectComponent_Conditional_2_Template, 1, 0)(3, SelectComponent_Conditional_3_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "span", 2);
        \u0275\u0275template(5, SelectComponent_ng_template_5_Template, 4, 2, "ng-template", 3);
        \u0275\u0275listener("overlayOutsideClick", function SelectComponent_Template_ng_template_overlayOutsideClick_5_listener($event) {
          return ctx.onOutsideClick($event);
        })("detach", function SelectComponent_Template_ng_template_detach_5_listener() {
          return ctx.close();
        });
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.empty() ? 1 : ctx.custom_trigger() ? 2 : 3);
        \u0275\u0275advance(4);
        \u0275\u0275property("cdkConnectedOverlayOrigin", ctx.origin())("cdkConnectedOverlayOpen", ctx.opened())("cdkConnectedOverlayPositions", ctx.positions)("cdkConnectedOverlayViewportMargin", ctx.viewport_margin)("cdkConnectedOverlayPush", true)("cdkConnectedOverlayMinWidth", ctx.width())("cdkConnectedOverlayDisposeOnNavigation", true);
      }
    }, dependencies: [CdkConnectedOverlay], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectComponent, [{
    type: Component,
    args: [{
      selector: "app-select",
      template: `
        <span class="select-value">
            @if (empty()) {
                <span class="select-placeholder">{{ placeholder() }}</span>
            } @else if (custom_trigger()) {
                <ng-content select="app-select-trigger" />
            } @else {
                {{ display() }}
            }
        </span>
        <span class="select-arrow" aria-hidden="true"></span>
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="opened()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayMinWidth]="width()"
            [cdkConnectedOverlayDisposeOnNavigation]="true"
            cdkConnectedOverlayUsePopover="inline"
            (overlayOutsideClick)="onOutsideClick($event)"
            (detach)="close()"
        >
            <div class="select-panel" (keydown)="onPanelKeydown($event)">
                <ng-content select="[select-search]" />
                <div
                    role="listbox"
                    [id]="panel_id"
                    [attr.aria-multiselectable]="multiple()"
                >
                    <ng-content />
                </div>
            </div>
        </ng-template>
    `,
      imports: [CdkConnectedOverlay],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => SelectComponent),
          multi: true
        },
        {
          provide: OPTION_HOST,
          useExisting: forwardRef(() => SelectComponent)
        }
      ],
      host: {
        role: "combobox",
        "aria-haspopup": "listbox",
        "[attr.tabindex]": "is_disabled() ? -1 : 0",
        "[attr.aria-disabled]": "is_disabled()",
        "[attr.aria-expanded]": "opened()",
        "[attr.aria-controls]": "opened() ? panel_id : null",
        "[attr.aria-activedescendant]": "active_id()",
        "[class.disabled]": "is_disabled()",
        "(click)": "toggle()",
        "(keydown)": "onKeydown($event)",
        "(blur)": "onBlur()"
      }
    }]
  }], () => [], { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: Output, args: ["valueChange"] }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], multiple: [{ type: Input, args: [{ isSignal: true, alias: "multiple", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], compareWith: [{ type: Input, args: [{ isSignal: true, alias: "compareWith", required: false }] }], selectionChange: [{ type: Output, args: ["selectionChange"] }], openedChange: [{ type: Output, args: ["openedChange"] }], options: [{ type: ContentChildren, args: [forwardRef(() => OptionComponent), __spreadProps(__spreadValues({}, {
    descendants: true
  }), { isSignal: true })] }], custom_trigger: [{ type: ContentChild, args: [forwardRef(() => SelectTriggerDirective), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SelectComponent, { className: "SelectComponent", filePath: "libs/components/src/lib/controls/select.component.ts", lineNumber: 119 });
})();

// libs/components/src/lib/load-error.component.ts
var LoadErrorComponent = class _LoadErrorComponent {
  constructor() {
    this.retry = output();
  }
  static {
    this.\u0275fac = function LoadErrorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LoadErrorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoadErrorComponent, selectors: [["load-error"]], outputs: { retry: "retry" }, decls: 9, vars: 6, consts: [["role", "alert", 1, "flex", "flex-col", "items-center", "justify-center", "gap-2", "p-8", "text-center"], [1, "text-error", "text-3xl"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", 3, "click"]], template: function LoadErrorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "icon", 1);
        \u0275\u0275text(2, "error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "button", 2);
        \u0275\u0275listener("click", function LoadErrorComponent_Template_button_click_6_listener() {
          return ctx.retry.emit();
        });
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "COMMON.LOAD_ERROR"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.RETRY"), " ");
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadErrorComponent, [{
    type: Component,
    args: [{
      selector: "load-error",
      template: `
        <div
            role="alert"
            class="flex flex-col items-center justify-center gap-2 p-8 text-center"
        >
            <icon class="text-error text-3xl">error</icon>
            <p>{{ 'COMMON.LOAD_ERROR' | translate }}</p>
            <!-- type="button": inside a form the default submits it -->
            <button
                btn
                ripple
                type="button"
                class="inverse"
                (click)="retry.emit()"
            >
                {{ 'COMMON.RETRY' | translate }}
            </button>
        </div>
    `,
      imports: [IconComponent, TranslatePipe]
    }]
  }], null, { retry: [{ type: Output, args: ["retry"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoadErrorComponent, { className: "LoadErrorComponent", filePath: "libs/components/src/lib/load-error.component.ts", lineNumber: 34 });
})();

// libs/components/src/lib/remote-setup-qr.component.ts
function RemoteSetupQrComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "section", 0);
    \u0275\u0275domElement(1, "img", 1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementStart(3, "div", 2)(4, "h2", 3);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "p", 4);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "p", 5);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275domElementStart(13, "span", 6);
    \u0275\u0275text(14);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", ctx, \u0275\u0275sanitizeUrl)("alt", \u0275\u0275pipeBind1(2, 6, "COMMON.REMOTE_SETUP_QR_ALT"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 8, "COMMON.REMOTE_SETUP_TITLE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 10, "COMMON.REMOTE_SETUP_SCAN"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 12, "COMMON.REMOTE_SETUP_DEVICE_ID"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.device_id);
  }
}
var RemoteSetupQrComponent = class _RemoteSetupQrComponent {
  constructor() {
    this._setup = inject(RemoteSetupService);
    this.device_id = this._setup.device_id;
    this.qr_code = computed(
      () => this._setup.available() ? generateQRCode(this._setup.setup_url(), "#fff", "#000") : "",
      ...ngDevMode ? [{ debugName: "qr_code" }] : (
        /* istanbul ignore next */
        []
      )
    );
    inject(DestroyRef).onDestroy(this._setup.showSetupScreen());
  }
  static {
    this.\u0275fac = function RemoteSetupQrComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RemoteSetupQrComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RemoteSetupQrComponent, selectors: [["remote-setup-qr"]], decls: 1, vars: 1, consts: [[1, "bg-base-100", "border-base-300", "flex", "flex-col", "items-center", "gap-4", "rounded-sm", "border", "p-4", "text-center", "shadow-md", "portrait:w-120", "portrait:max-w-[calc(100vw-2rem)]", "portrait:sm:flex-row", "portrait:sm:text-left", "landscape:w-64"], [1, "size-40", "shrink-0", "rounded-sm", "bg-white", "p-1", 3, "src", "alt"], [1, "flex", "min-w-0", "flex-col", "gap-2"], [1, "font-medium"], [1, "text-sm", "opacity-70"], [1, "text-sm"], ["device-id", "", 1, "bg-base-200", "rounded-sm", "px-2", "py-1", "font-mono", "select-all"]], template: function RemoteSetupQrComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, RemoteSetupQrComponent_Conditional_0_Template, 15, 14, "section", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.qr_code()) ? 0 : -1, tmp_0_0);
      }
    }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: contents;\n}\n/*# sourceMappingURL=remote-setup-qr.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RemoteSetupQrComponent, [{
    type: Component,
    args: [{ selector: "remote-setup-qr", template: `
        @if (qr_code(); as code) {
            <section
                class="bg-base-100 border-base-300 flex flex-col items-center gap-4 rounded-sm border p-4 text-center shadow-md portrait:w-120 portrait:max-w-[calc(100vw-2rem)] portrait:sm:flex-row portrait:sm:text-left landscape:w-64"
            >
                <img
                    class="size-40 shrink-0 rounded-sm bg-white p-1"
                    [src]="code"
                    [alt]="'COMMON.REMOTE_SETUP_QR_ALT' | translate"
                />
                <div class="flex min-w-0 flex-col gap-2">
                    <h2 class="font-medium">
                        {{ 'COMMON.REMOTE_SETUP_TITLE' | translate }}
                    </h2>
                    <p class="text-sm opacity-70">
                        {{ 'COMMON.REMOTE_SETUP_SCAN' | translate }}
                    </p>
                    <p class="text-sm">
                        {{ 'COMMON.REMOTE_SETUP_DEVICE_ID' | translate }}:
                        <span
                            device-id
                            class="bg-base-200 rounded-sm px-2 py-1 font-mono select-all"
                            >{{ device_id }}</span
                        >
                    </p>
                </div>
            </section>
        }
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;c56154a65d2f25aeb30f9e3d4fddc8d29a75b1cfe211ec52ebd65b8c2849fb61;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/remote-setup-qr.component.ts */\n:host {\n  display: contents;\n}\n/*# sourceMappingURL=remote-setup-qr.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RemoteSetupQrComponent, { className: "RemoteSetupQrComponent", filePath: "libs/components/src/lib/remote-setup-qr.component.ts", lineNumber: 61 });
})();

// libs/components/src/lib/virtual-keyboard.component.ts
var DEFAULT_KEYS = [
  "0123456789".split(""),
  "qwertyuiop_".split(""),
  "asdfghjkl+".split(""),
  "zxcvbnm@.-".split(""),
  ["{caps}", "{space}", "{backspace}", "{enter}"]
];
var FADE_DURATION = 160;
var VirtualKeyboardComponent = class _VirtualKeyboardComponent extends AsyncHandler {
  static {
    this._enabled = false;
  }
  static {
    this._instances = /* @__PURE__ */ new Set();
  }
  /** Whether virtual keyboard should activate */
  static get enabled() {
    return this._enabled;
  }
  static set enabled(value) {
    this._enabled = value;
    for (const instance of this._instances) {
      instance.syncNativeKeyboardState();
    }
  }
  onFocus() {
    this.syncNativeKeyboardState();
    if (!_VirtualKeyboardComponent.enabled)
      return;
    this.open();
    this.clearTimeout("blur-sm");
  }
  onBlur() {
    this.timeout("blur-sm", () => this.close());
  }
  constructor() {
    super();
    this._element = inject(ElementRef);
    this._overlay = inject(Overlay);
    this.keyset = model(
      DEFAULT_KEYS,
      ...ngDevMode ? [{ debugName: "keyset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.state = signal(
      "normal",
      ...ngDevMode ? [{ debugName: "state" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._overlay_ref = null;
    this._keyboard_el = null;
    this._position = "bottom";
    this._native_keyboard_prevented = false;
    this._original_readonly = false;
    this._original_inputmode = null;
    this._rendered_state = "normal";
    _VirtualKeyboardComponent._instances.add(this);
    this.syncNativeKeyboardState();
    effect(() => {
      const keys = this.keyset();
      if (!keys)
        this.keyset.set(DEFAULT_KEYS);
    });
  }
  ngOnDestroy() {
    _VirtualKeyboardComponent._instances.delete(this);
    this.restoreNativeKeyboardState();
    super.ngOnDestroy();
    this.close(true);
  }
  focusInput() {
    this._element?.nativeElement?.blur();
    this._element?.nativeElement?.focus();
  }
  open() {
    this.clearTimeout("close-animation");
    if (this._overlay_ref) {
      this._overlay_ref.overlayElement.style.pointerEvents = "auto";
      if (this._keyboard_el)
        this._keyboard_el.style.opacity = "1";
      return;
    }
    this._position = this.preferredPosition();
    const position_strategy = this._overlay.position().global().centerHorizontally();
    if (this._position === "top") {
      position_strategy.top("0");
    } else {
      position_strategy.bottom("0");
    }
    this._overlay_ref = this._overlay.create({
      width: "100vw",
      positionStrategy: position_strategy
    });
    this._overlay_ref.hostElement.style.display = "block";
    this.applyOverlayPosition();
    this.renderKeyboard();
  }
  close(immediate = false) {
    if (!this._overlay_ref)
      return;
    this.clearTimeout("close-animation");
    if (immediate || !this._keyboard_el) {
      this._overlay_ref.dispose();
      this._overlay_ref = null;
      this._keyboard_el = null;
      return;
    }
    this._overlay_ref.overlayElement.style.pointerEvents = "none";
    this._keyboard_el.style.opacity = "0";
    this.timeout("close-animation", () => {
      this._overlay_ref?.dispose();
      this._overlay_ref = null;
      this._keyboard_el = null;
    }, FADE_DURATION);
  }
  handleKeyPress(key) {
    const input_el = this._element.nativeElement;
    const str = input_el.value || "";
    const start = input_el.selectionStart ?? str.length;
    const end = input_el.selectionEnd ?? start;
    let cursor_pos = start;
    let select_end = end;
    const insert = (text) => {
      const max = input_el.maxLength;
      if (text && max >= 0 && str.length - (end - start) + text.length > max) {
        return;
      }
      input_el.value = `${str.slice(0, start)}${text}${str.slice(end)}`;
      cursor_pos = select_end = start + text.length;
    };
    switch (key.toLowerCase()) {
      case "{caps}":
        this.state.set(this.state() === "caps" ? "normal" : "caps");
        break;
      case "{shift}":
        this.state.set(this.state() === "shift" ? "normal" : "shift");
        break;
      case "{backspace}":
        if (start !== end) {
          insert("");
        } else if (start > 0) {
          input_el.value = `${str.slice(0, start - 1)}${str.slice(start)}`;
          cursor_pos = select_end = start - 1;
        }
        break;
      case "{space}":
        insert(" ");
        break;
      case "{enter}":
        if (input_el instanceof HTMLTextAreaElement)
          insert("\n");
        else
          return this.pressEnter(input_el);
        break;
      default:
        if (this.state() === "shift")
          this.state.set("normal");
        insert(key);
    }
    input_el.dispatchEvent(new InputEvent("input"));
    this.updateKeyState();
    this.timeout("focus", () => {
      this.focusInput();
      try {
        input_el.setSelectionRange(cursor_pos, select_end);
      } catch {
      }
    }, 50);
  }
  /**
   * Send the Enter key events, so Enter handlers such as `(keyup.enter)`
   * run, then close the keyboard. Forms are not submitted, as a native
   * submit of a form without a submit handler reloads the page.
   */
  pressEnter(input_el) {
    this.clearTimeout("focus");
    const init = {
      key: "Enter",
      code: "Enter",
      bubbles: true,
      cancelable: true
    };
    input_el.dispatchEvent(new KeyboardEvent("keydown", init));
    input_el.dispatchEvent(new KeyboardEvent("keyup", init));
    input_el.blur();
  }
  updateKeyState() {
    if (this.state() === this._rendered_state)
      return;
    this._rendered_state = this.state();
    this.keyset.set(this.keyset().map((_) => _.map((k) => k.length > 1 ? k : k[this.state() !== "normal" ? "toUpperCase" : "toLowerCase"]())));
    if (this._overlay_ref)
      this.renderKeyboard();
  }
  syncNativeKeyboardState() {
    if (_VirtualKeyboardComponent.enabled) {
      this.preventNativeKeyboard();
    } else {
      this.restoreNativeKeyboardState();
    }
  }
  reposition() {
    if (!this._overlay_ref)
      return;
    const position = this.preferredPosition();
    if (position === this._position)
      return;
    this.close(true);
    this.open();
  }
  renderKeyboard() {
    if (!this._overlay_ref)
      return;
    const overlay_el = this._overlay_ref.overlayElement;
    const should_animate = !this._keyboard_el;
    this.applyOverlayPosition();
    overlay_el.replaceChildren();
    const keyboard_el = document.createElement("div");
    keyboard_el.setAttribute("keyboard-view", "");
    keyboard_el.className = "border-base-200 bg-base-200 flex w-screen flex-col gap-[16px] p-[8px]";
    keyboard_el.style.background = "var(--base-200)";
    keyboard_el.style.borderBottom = this._position === "top" ? "1px solid var(--base-200)" : "";
    keyboard_el.style.borderTop = this._position === "bottom" ? "1px solid var(--base-200)" : "";
    keyboard_el.style.display = "flex";
    keyboard_el.style.flexDirection = "column";
    keyboard_el.style.gap = "16px";
    keyboard_el.style.opacity = should_animate ? "0" : "1";
    keyboard_el.style.padding = "8px";
    keyboard_el.style.transition = `opacity ${FADE_DURATION}ms ease`;
    keyboard_el.style.width = "100vw";
    for (const row of this.keyset()) {
      const row_el = document.createElement("div");
      row_el.setAttribute("row", "");
      row_el.className = "flex items-center justify-center gap-[8px]";
      row_el.style.alignItems = "center";
      row_el.style.display = "flex";
      row_el.style.gap = "8px";
      row_el.style.justifyContent = "center";
      for (const key of row) {
        row_el.appendChild(this.renderKey(key));
      }
      keyboard_el.appendChild(row_el);
    }
    overlay_el.appendChild(keyboard_el);
    this._keyboard_el = keyboard_el;
    if (should_animate) {
      requestAnimationFrame(() => {
        if (this._keyboard_el === keyboard_el) {
          keyboard_el.style.opacity = "1";
        }
      });
    }
  }
  renderKey(key) {
    const button_el = document.createElement("button");
    button_el.setAttribute("key", key);
    button_el.setAttribute("tabindex", "0");
    button_el.type = "button";
    button_el.className = "border-base-200 bg-base-100 relative cursor-pointer rounded-xl border p-[8px]";
    button_el.style.height = "56px";
    button_el.style.width = key[0] === "{" && key.length > 1 ? "160px" : "64px";
    button_el.style.transition = "box-shadow 200ms, top 200ms";
    button_el.style.boxShadow = "0 4px 0 0.04px rgba(0, 0, 0, 0.1)";
    if (key === "{space}") {
      button_el.style.flex = "1";
      button_el.style.minWidth = "160px";
      button_el.style.maxWidth = "400px";
    }
    button_el.textContent = this.keyLabel(key);
    button_el.addEventListener("mousedown", (event) => event.preventDefault());
    button_el.addEventListener("focus", () => this.focusInput());
    button_el.addEventListener("click", () => this.handleKeyPress(key));
    if (key === "{caps}") {
      const dot_el = document.createElement("div");
      dot_el.setAttribute("dot", "");
      dot_el.className = `absolute top-[8px] right-[8px] h-[8px] w-[8px] rounded-full ${this.state() !== "normal" ? "bg-success" : "bg-base-200"}`;
      button_el.appendChild(dot_el);
    }
    return button_el;
  }
  keyLabel(key) {
    return key === "{space}" ? "Space" : key === "{caps}" ? "Caps Lock" : key === "{backspace}" ? "Backspace" : key === "{enter}" ? "Enter" : key;
  }
  preventNativeKeyboard() {
    const input_el = this._element.nativeElement;
    if (!this._native_keyboard_prevented) {
      this._original_readonly = input_el.readOnly;
      this._original_inputmode = input_el.getAttribute("inputmode");
      this._native_keyboard_prevented = true;
    }
    input_el.readOnly = true;
    input_el.setAttribute("readonly", "");
    input_el.setAttribute("inputmode", "none");
  }
  restoreNativeKeyboardState() {
    if (!this._native_keyboard_prevented)
      return;
    const input_el = this._element.nativeElement;
    input_el.readOnly = this._original_readonly;
    if (this._original_readonly) {
      input_el.setAttribute("readonly", "");
    } else {
      input_el.removeAttribute("readonly");
    }
    if (this._original_inputmode === null) {
      input_el.removeAttribute("inputmode");
    } else {
      input_el.setAttribute("inputmode", this._original_inputmode);
    }
    this._native_keyboard_prevented = false;
  }
  applyOverlayPosition() {
    if (!this._overlay_ref)
      return;
    const overlay_el = this._overlay_ref.overlayElement;
    overlay_el.style.position = "fixed";
    overlay_el.style.left = "0";
    overlay_el.style.right = "0";
    overlay_el.style.width = "100vw";
    overlay_el.style.top = this._position === "top" ? "0" : "";
    overlay_el.style.bottom = this._position === "bottom" ? "0" : "";
  }
  preferredPosition() {
    const box = this._element.nativeElement.getBoundingClientRect();
    const space_above = box.top;
    const space_below = window.innerHeight - box.bottom;
    return space_below >= space_above ? "bottom" : "top";
  }
  static {
    this.\u0275fac = function VirtualKeyboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VirtualKeyboardComponent)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _VirtualKeyboardComponent, selectors: [["input", "keyboard", ""], ["textarea", "keyboard", ""]], hostBindings: function VirtualKeyboardComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("pointerdown", function VirtualKeyboardComponent_pointerdown_HostBindingHandler() {
          return ctx.syncNativeKeyboardState();
        })("focus", function VirtualKeyboardComponent_focus_HostBindingHandler() {
          return ctx.onFocus();
        })("blur", function VirtualKeyboardComponent_blur_HostBindingHandler() {
          return ctx.onBlur();
        })("resize", function VirtualKeyboardComponent_resize_HostBindingHandler() {
          return ctx.reposition();
        }, \u0275\u0275resolveWindow);
      }
    }, inputs: { keyset: [1, "keyset"] }, outputs: { keyset: "keysetChange" }, features: [\u0275\u0275InheritDefinitionFeature] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VirtualKeyboardComponent, [{
    type: Directive,
    args: [{
      selector: "input[keyboard],textarea[keyboard]",
      host: {
        "(pointerdown)": "syncNativeKeyboardState()",
        "(focus)": "onFocus()",
        "(blur)": "onBlur()",
        "(window:resize)": "reposition()"
      }
    }]
  }], () => [], { keyset: [{ type: Input, args: [{ isSignal: true, alias: "keyset", required: false }] }, { type: Output, args: ["keysetChange"] }] });
})();

// apps/signage/src/app/bootstrap.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function BootstrapComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "app-spinner", 8);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.loading());
  }
}
function BootstrapComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "load-error", 9);
    \u0275\u0275listener("retry", function BootstrapComponent_Conditional_6_Template_load_error_retry_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reloadDisplays());
    });
    \u0275\u0275elementEnd();
  }
}
function BootstrapComponent_Conditional_7_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 12)(1, "div", 14)(2, "div");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", option_r4.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(option_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r0.building(option_r4)?.display_name || ctx_r0.building(option_r4)?.name || "Unknown Building", " - ", ctx_r0.level(option_r4)?.display_name || ctx_r0.level(option_r4)?.name || "Unknown Level", " ");
  }
}
function BootstrapComponent_Conditional_7_Conditional_10_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    \u0275\u0275property("value", option_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", option_r6.name, " ");
  }
}
function BootstrapComponent_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field")(4, "app-select", 17);
    \u0275\u0275twoWayListener("ngModelChange", function BootstrapComponent_Conditional_7_Conditional_10_Template_app_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.active_template, $event) || (ctx_r0.active_template = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(5, "app-option", 18);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(8, BootstrapComponent_Conditional_7_Conditional_10_For_9_Template, 2, 2, "app-option", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "APP.SIGNAGE.BOOTSTRAP_TEMPLATE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.active_template);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 5, "APP.SIGNAGE.BOOTSTRAP_TEMPLATE_NONE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.templates());
  }
}
function BootstrapComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 5)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "app-select", 11, 0);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function BootstrapComponent_Conditional_7_Template_app_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.active_display, $event) || (ctx_r0.active_display = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(8, BootstrapComponent_Conditional_7_For_9_Template, 6, 4, "app-option", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, BootstrapComponent_Conditional_7_Conditional_10_Template, 10, 7);
    \u0275\u0275elementStart(11, "button", 13);
    \u0275\u0275listener("click", function BootstrapComponent_Conditional_7_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.bootstrapPanel());
    });
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 7, "APP.SIGNAGE.BOOTSTRAP_DISPLAY"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.active_display);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(7, 9, "APP.SIGNAGE.BOOTSTRAP_DISPLAY_SELECT"))("disabled", !ctx_r0.displays().length);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.displays());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.templates_enabled() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.active_display());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 11, "COMMON.BOOTSTRAP_SUBMIT"), " ");
  }
}
function BootstrapComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "remote-setup-qr");
  }
}
var STORE_PREFIX = "PlaceOS.SIGNAGE";
var STORE_BUILDING_KEY = `${STORE_PREFIX}.building`;
var STORE_TEMPLATE_KEY = `${STORE_PREFIX}.template`;
var BootstrapComponent = class _BootstrapComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._settings = inject(SettingsService);
    this.loading = signal(
      hasBootstrappedDisplay() ? i18n("APP.SIGNAGE.BOOTSTRAP_LOADING_CHECK") : "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_display = signal(
      "",
      ...ngDevMode ? [{ debugName: "active_display" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_template = signal(
      "",
      ...ngDevMode ? [{ debugName: "active_template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.templates_enabled = this._settings.signal("templates_enabled", false);
    this._opening = false;
    this._picker_shown = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_picker_shown" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: () => !this.loading(),
      computation: (shown, previous) => shown || !!previous?.value
    }));
    this._displays = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_displays" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._org.initialised() && this._picker_shown(),
      loader: async ({ params: initialised, abortSignal }) => {
        if (!initialised)
          return [];
        const org_id = this._org.organisation?.id;
        const result = await systems_exports.query({
          zone_id: org_id ? [org_id] : void 0,
          limit: 500,
          fields: [
            "id",
            "name",
            "display_name",
            "email",
            "zones"
          ],
          signage: true
        }, { signal: abortSignal }).then(orThrowPage);
        return [...result.data].sort((a, b) => (a.display_name || a.name).localeCompare(b.display_name || b.name));
      }
    }));
    this._templates = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_templates" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this.templates_enabled() && this._org.initialised() && this._picker_shown(),
      loader: async ({ params: enabled, abortSignal }) => {
        if (!enabled)
          return [];
        const result = await signage_templates_exports.query({ limit: 500 }, { signal: abortSignal }).then(orThrowPage).catch(() => ({ data: [] }));
        return [...result.data].sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      }
    }));
    this.displays = computed(
      () => this._displays.hasValue() ? this._displays.value() : [],
      ...ngDevMode ? [{ debugName: "displays" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.displays_failed = computed(
      () => !!this._displays.error(),
      ...ngDevMode ? [{ debugName: "displays_failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.templates = computed(
      () => this._templates.value() ?? [],
      ...ngDevMode ? [{ debugName: "templates" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  get version() {
    return VERSION;
  }
  level(system) {
    return this._org.levelWithID([...system.zones || []]);
  }
  building(system) {
    const zones = system.zones || [];
    return this._org.buildings.find(({ id }) => zones.includes(id));
  }
  /** Fetch the display list again after it failed to load */
  reloadDisplays() {
    this._displays.reload();
  }
  ngOnInit() {
    this._org.limit_init = true;
    log("BOOTSTRAP", "Initialising...");
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => {
      if (params.has("clear") && params.get("clear") === "true") {
        log("BOOTSTRAP", "Bootstrapped data clear");
        localStorage.removeItem(STORE_DISPLAY_KEY);
        localStorage.removeItem(STORE_BUILDING_KEY);
        localStorage.removeItem(STORE_TEMPLATE_KEY);
      }
      this.active_template.set(params.get("template") || "");
      if (params.has("display")) {
        this.active_display.set(params.get("display"));
        log("BOOTSTRAP", "Bootstrapped data for display set");
        this.bootstrapPanel();
      }
    }));
    this.timeout("check", () => this.checkBootstrap(), 1e3);
  }
  /**
   * Store bootstrapped values and navigate to the main page
   */
  async bootstrapPanel() {
    this.loading.set(i18n("APP.SIGNAGE.BOOTSTRAP_LOADING"));
    const active_display = this.active_display();
    if (!active_display || !localStorage) {
      log("BOOTSTRAP", `Unable to bootstrap panel. Reason: ${!active_display ? "No display ID set" : "Local Storage unavailable"}`);
      this.loading.set("");
      return;
    }
    localStorage.setItem(STORE_DISPLAY_KEY, active_display);
    const template_id = this.templates_enabled() ? this.active_template() : "";
    if (template_id) {
      localStorage.setItem(STORE_TEMPLATE_KEY, template_id);
    } else {
      localStorage.removeItem(STORE_TEMPLATE_KEY);
    }
    log("BOOTSTRAP", `Bootstrapped panel to display ${active_display}`);
    await this.openPlayer(active_display, template_id);
  }
  /**
   * Check for any existing bootstrapped values
   */
  checkBootstrap() {
    VirtualKeyboardComponent.enabled = localStorage.getItem("OSK.enabled") === "true";
    if (this._opening)
      return;
    const display_id = localStorage.getItem(STORE_DISPLAY_KEY);
    if (!display_id) {
      log("BOOTSTRAP", `No bootstrap details found for system`);
      this.loading.set("");
      return;
    }
    this.loading.set(i18n("APP.SIGNAGE.BOOTSTRAP_LOADING_CHECK"));
    const template_id = this.templates_enabled() && (this.active_template() || localStorage.getItem(STORE_TEMPLATE_KEY)) || "";
    if (this.active_template() && this.templates_enabled()) {
      localStorage.setItem(STORE_TEMPLATE_KEY, template_id);
    }
    log("BOOTSTRAP", `Application already bootstrapped to display ${display_id}`);
    this.openPlayer(display_id, template_id);
  }
  /**
   * Navigate to the player. The loading state stays up while the route
   * guard runs, which can take a while offline, and the picker only comes
   * back if the navigation does not go through.
   */
  async openPlayer(display_id, template_id) {
    this._opening = true;
    let opened = false;
    try {
      opened = await this._router.navigate(template_id ? ["/template", template_id, display_id] : ["/signage", display_id]);
    } catch (error) {
      log("BOOTSTRAP", "Failed to open the player", error, "warn");
    }
    if (opened)
      return;
    this._opening = false;
    this.loading.set("");
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275BootstrapComponent_BaseFactory;
      return function BootstrapComponent_Factory(__ngFactoryType__) {
        return (\u0275BootstrapComponent_BaseFactory || (\u0275BootstrapComponent_BaseFactory = \u0275\u0275getInheritedFactory(_BootstrapComponent)))(__ngFactoryType__ || _BootstrapComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BootstrapComponent, selectors: [["", "bootstrap", ""]], features: [\u0275\u0275InheritDefinitionFeature], decls: 17, vars: 17, consts: [["select", ""], [1, "bg-base-200", "absolute", "inset-0", "flex", "flex-col", "items-center", "gap-3", "overflow-y-auto", "p-2", "landscape:flex-row", "landscape:flex-wrap", "landscape:items-start", "landscape:justify-center"], ["form", "", 1, "bg-base-100", "flex", "w-120", "max-w-[calc(100vw-2rem)]", "flex-col", "items-center", "overflow-hidden", "rounded-sm", "shadow-sm"], [1, "bg-secondary", "text-secondary-content", "mb-2", "w-full", "px-4", "py-3", "text-lg", "font-medium"], [1, "m-auto", "flex", "flex-col", "items-center", "p-8"], [1, "px-4", "py-2"], [1, "absolute", "right-0", "bottom-0", "z-10", "p-2", "text-right"], [1, "text-xs", "opacity-40"], [3, "diameter"], [3, "retry"], ["for", "display"], ["name", "display", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], [3, "value"], ["btn", "", "ripple", "", 1, "mb-2", "w-full", 3, "click", "disabled"], [1, "flex", "flex-col", "leading-tight"], [1, "text-xs", "opacity-30"], ["for", "template"], ["name", "template", 3, "ngModelChange", "ngModel"], ["value", ""]], template: function BootstrapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "header", 3);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, BootstrapComponent_Conditional_5_Template, 4, 2, "div", 4)(6, BootstrapComponent_Conditional_6_Template, 1, 0, "load-error")(7, BootstrapComponent_Conditional_7_Template, 14, 13, "main", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, BootstrapComponent_Conditional_8_Template, 1, 0, "remote-setup-qr");
        \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 7);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "date");
        \u0275\u0275pipe(16, "date");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, "APP.SIGNAGE.BOOTSTRAP_TITLE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 5 : ctx.displays_failed() ? 6 : 7);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.loading() && !ctx.displays_failed() ? 8 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(12, 9, "COMMON.CONTROLS_VERSION"), ": ", ctx.version.hash, " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(15, 11, ctx.version.time, "longDate"), " (", \u0275\u0275pipeBind2(16, 14, ctx.version.time, "shortTime"), ") ");
      }
    }, dependencies: [
      CommonModule,
      SpinnerComponent,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      FormsModule,
      NgControlStatus,
      NgModel,
      LoadErrorComponent,
      RemoteSetupQrComponent,
      DatePipe,
      TranslatePipe
    ], styles: ["\napp-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n[form][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  padding: 0 1em;\n}\n/*# sourceMappingURL=bootstrap.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BootstrapComponent, [{
    type: Component,
    args: [{ selector: "[bootstrap]", template: `
        <div
            class="bg-base-200 absolute inset-0 flex flex-col items-center gap-3 overflow-y-auto p-2 landscape:flex-row landscape:flex-wrap landscape:items-start landscape:justify-center"
        >
            <div
                form
                class="bg-base-100 flex w-120 max-w-[calc(100vw-2rem)] flex-col items-center overflow-hidden rounded-sm shadow-sm"
            >
                <header
                    class="bg-secondary text-secondary-content mb-2 w-full px-4 py-3 text-lg font-medium"
                >
                    {{ 'APP.SIGNAGE.BOOTSTRAP_TITLE' | translate }}
                </header>
                @if (loading()) {
                    <div class="m-auto flex flex-col items-center p-8">
                        <app-spinner [diameter]="32"></app-spinner>
                        <p>{{ loading() }}</p>
                    </div>
                } @else if (displays_failed()) {
                    <load-error (retry)="reloadDisplays()" />
                } @else {
                    <main class="px-4 py-2">
                        <label for="display">
                            {{ 'APP.SIGNAGE.BOOTSTRAP_DISPLAY' | translate }}
                        </label>
                        <app-form-field>
                            <app-select
                                #select
                                name="display"
                                [(ngModel)]="active_display"
                                [placeholder]="
                                    'APP.SIGNAGE.BOOTSTRAP_DISPLAY_SELECT'
                                        | translate
                                "
                                [disabled]="!displays().length"
                            >
                                @for (option of displays(); track option.id) {
                                    <app-option [value]="option.id">
                                        <div
                                            class="flex flex-col leading-tight"
                                        >
                                            <div>{{ option.name }}</div>
                                            <div class="text-xs opacity-30">
                                                {{
                                                    building(option)
                                                        ?.display_name ||
                                                        building(option)
                                                            ?.name ||
                                                        'Unknown Building'
                                                }}
                                                -
                                                {{
                                                    level(option)
                                                        ?.display_name ||
                                                        level(option)?.name ||
                                                        'Unknown Level'
                                                }}
                                            </div>
                                        </div>
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                        @if (templates_enabled()) {
                            <label for="template">
                                {{
                                    'APP.SIGNAGE.BOOTSTRAP_TEMPLATE' | translate
                                }}
                            </label>
                            <app-form-field>
                                <app-select
                                    name="template"
                                    [(ngModel)]="active_template"
                                >
                                    <app-option value="">
                                        {{
                                            'APP.SIGNAGE.BOOTSTRAP_TEMPLATE_NONE'
                                                | translate
                                        }}
                                    </app-option>
                                    @for (
                                        option of templates();
                                        track option.id
                                    ) {
                                        <app-option [value]="option.id">
                                            {{ option.name }}
                                        </app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        }
                        <button
                            btn
                            ripple
                            class="mb-2 w-full"
                            [disabled]="!active_display()"
                            (click)="bootstrapPanel()"
                        >
                            {{ 'COMMON.BOOTSTRAP_SUBMIT' | translate }}
                        </button>
                    </main>
                }
            </div>
            @if (!loading() && !displays_failed()) {
                <remote-setup-qr />
            }
            <div class="absolute right-0 bottom-0 z-10 p-2 text-right">
                <div class="text-xs opacity-40">
                    {{ 'COMMON.CONTROLS_VERSION' | translate }}:
                    {{ version.hash }}
                </div>
                <div class="text-xs opacity-40">
                    {{ version.time | date: 'longDate' }}
                    ({{ version.time | date: 'shortTime' }})
                </div>
            </div>
        </div>
    `, imports: [
      CommonModule,
      TranslatePipe,
      SpinnerComponent,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      FormsModule,
      LoadErrorComponent,
      RemoteSetupQrComponent
    ], styles: ["/* angular:styles/component:css;6d7df6ffb8603a5ba27e9f5085bafaa3d98c2a3d106ee2484eeff8fe4017fade;/home/runner/work/user-interfaces/user-interfaces/apps/signage/src/app/bootstrap.component.ts */\napp-form-field {\n  width: 100%;\n}\n[form] > div {\n  padding: 0 1em;\n}\n/*# sourceMappingURL=bootstrap.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BootstrapComponent, { className: "BootstrapComponent", filePath: "apps/signage/src/app/bootstrap.component.ts", lineNumber: 190 });
})();
export {
  BootstrapComponent
};
//# debugId=5e37b600-eecb-5dcf-90ba-c2383d8142f4
//# sourceMappingURL=bootstrap.component-O5KKBH2S.js.map
