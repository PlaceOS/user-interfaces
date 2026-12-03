import {
  ParkingService
} from "./chunk-5PVWBOXY.js";
import {
  BookingFormService,
  deskFromAsset,
  queryDeskAssetsInZone
} from "./chunk-AYUWQZDK.js";
import {
  RichTextInputComponent
} from "./chunk-SN6NZW7Q.js";
import {
  SpacesService
} from "./chunk-IHXFRYQ2.js";
import {
  escapeHtml
} from "./chunk-DQTHW53B.js";
import {
  ExploreStateService
} from "./chunk-Z2LFRYXY.js";
import {
  TimeFieldComponent
} from "./chunk-BCFA5ZS4.js";
import {
  AuthenticatedImageDirective,
  UserAvatarComponent,
  searchStaff
} from "./chunk-EYRQROCM.js";
import {
  EventFormService,
  newCalendarEventFromBooking
} from "./chunk-J3ZSMJD4.js";
import {
  OptionComponent,
  PaymentsService,
  SelectComponent,
  SettingsToggleComponent,
  loadLockerResources,
  openConfirmModal,
  provideValueAccessor,
  queryAllBookings,
  queryBookings,
  queryEvents,
  queryEventsOrThrow,
  removeBooking,
  removeEvent,
  setBookingCheckedIn
} from "./chunk-DR4BOWVT.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-EBH45M35.js";
import {
  DialogCloseDirective,
  DialogTitleDirective,
  SpinnerComponent
} from "./chunk-DAWB2P2L.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-3XURTBTD.js";
import {
  requestSpacesForZone
} from "./chunk-IBJIXPQJ.js";
import {
  setHours
} from "./chunk-XKLET5UH.js";
import {
  marked
} from "./chunk-DWCIQIE5.js";
import {
  TranslatePipe
} from "./chunk-BIQLTGGV.js";
import {
  FormFieldComponent
} from "./chunk-6QWEV37P.js";
import {
  FormField,
  email,
  form,
  required
} from "./chunk-OCFGTODD.js";
import {
  TooltipDirective
} from "./chunk-MI3LN6QR.js";
import {
  CustomTooltipComponent,
  CustomTooltipData
} from "./chunk-XRABD5QM.js";
import {
  CdkTrapFocus
} from "./chunk-IW4JMWCQ.js";
import {
  CdkScrollable,
  OverlayContainer
} from "./chunk-TQUX4RW7.js";
import {
  IconComponent
} from "./chunk-A2OXQWF6.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel,
  RangeValueAccessor
} from "./chunk-WM734DXH.js";
import {
  AsyncHandler,
  Booking,
  CalendarEvent,
  Clipboard,
  Desk,
  MINUTES,
  MapsPeopleService,
  OrganisationService,
  SettingsService,
  Space,
  UploadsService,
  VERSION,
  addWeeks,
  authority,
  currentUser,
  current_user,
  endOfWeek,
  firstValueWhere,
  getModule,
  getUnixTime,
  hasNewVersion,
  isAfter,
  isBefore,
  jsonRecord,
  jsonRecords,
  jsonStrings,
  jsonText,
  logout,
  reloadUserData,
  settingSignal,
  userSignal
} from "./chunk-PSYWJTTA.js";
import {
  LocaleService,
  addDays,
  addMinutes,
  asset_categories_exports,
  asset_types_exports,
  assets_exports,
  constructFrom,
  differenceInMilliseconds,
  differenceInMinutes,
  enUS,
  endOfDay,
  firstTruthyValueFrom,
  flatten,
  format,
  getDefaultOptions,
  getDefaultOptions2,
  getISOWeek,
  getTimezoneOffsetInMilliseconds,
  getWeek,
  getWeekYear,
  i18n,
  isProtectedDayOfYearToken,
  isProtectedWeekYearToken,
  isSameDay,
  longFormatters,
  metadata_exports,
  millisecondsInHour,
  millisecondsInMinute,
  millisecondsInSecond,
  orThrow,
  orThrowPage,
  randomString,
  responseErrorMessage,
  set,
  startOfDay,
  startOfISOWeek,
  startOfMinute,
  startOfWeek,
  systems_exports,
  toDate,
  unique,
  users_exports,
  warnOrThrowProtectedError
} from "./chunk-DB6PRS5B.js";
import {
  notifyError,
  notifyInfo,
  notifySuccess
} from "./chunk-B2CDTQMA.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-4YY5GWUA.js";
import {
  CommonModule,
  Component,
  DOCUMENT,
  DatePipe,
  DestroyRef,
  DomSanitizer,
  HostListener,
  Injectable,
  Injector,
  Input,
  NgTemplateOutlet,
  Output,
  SecurityContext,
  ViewChild,
  booleanAttribute,
  computed,
  debounced,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵariaProperty,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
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
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-NZQEE6TC.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/getISODay.js
function getISODay(date, options) {
  const day = toDate(date, options?.in).getDay();
  return day === 0 ? 7 : day;
}

// node_modules/date-fns/transpose.js
function transpose(date, constructor) {
  const date_ = isConstructor(constructor) ? new constructor(0) : constructFrom(constructor, 0);
  date_.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
  date_.setHours(
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds()
  );
  return date_;
}
function isConstructor(constructor) {
  return typeof constructor === "function" && constructor.prototype?.constructor === constructor;
}

// node_modules/date-fns/parse/_lib/Setter.js
var TIMEZONE_UNIT_PRIORITY = 10;
var Setter = class {
  subPriority = 0;
  validate(_utcDate, _options) {
    return true;
  }
};
var ValueSetter = class extends Setter {
  constructor(value, validateValue, setValue, priority, subPriority) {
    super();
    this.value = value;
    this.validateValue = validateValue;
    this.setValue = setValue;
    this.priority = priority;
    if (subPriority) {
      this.subPriority = subPriority;
    }
  }
  validate(date, options) {
    return this.validateValue(date, this.value, options);
  }
  set(date, flags, options) {
    return this.setValue(date, flags, this.value, options);
  }
};
var DateTimezoneSetter = class extends Setter {
  priority = TIMEZONE_UNIT_PRIORITY;
  subPriority = -1;
  constructor(context, reference) {
    super();
    this.context = context || ((date) => constructFrom(reference, date));
  }
  set(date, flags) {
    if (flags.timestampIsSet) return date;
    return constructFrom(date, transpose(date, this.context));
  }
};

// node_modules/date-fns/parse/_lib/Parser.js
var Parser = class {
  run(dateString, token, match, options) {
    const result = this.parse(dateString, token, match, options);
    if (!result) {
      return null;
    }
    return {
      setter: new ValueSetter(
        result.value,
        this.validate,
        this.set,
        this.priority,
        this.subPriority
      ),
      rest: result.rest
    };
  }
  validate(_utcDate, _value, _options) {
    return true;
  }
};

// node_modules/date-fns/parse/_lib/parsers/EraParser.js
var EraParser = class extends Parser {
  priority = 140;
  parse(dateString, token, match) {
    switch (token) {
      // AD, BC
      case "G":
      case "GG":
      case "GGG":
        return match.era(dateString, { width: "abbreviated" }) || match.era(dateString, { width: "narrow" });
      // A, B
      case "GGGGG":
        return match.era(dateString, { width: "narrow" });
      // Anno Domini, Before Christ
      case "GGGG":
      default:
        return match.era(dateString, { width: "wide" }) || match.era(dateString, { width: "abbreviated" }) || match.era(dateString, { width: "narrow" });
    }
  }
  set(date, flags, value) {
    flags.era = value;
    date.setFullYear(value, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["R", "u", "t", "T"];
};

// node_modules/date-fns/parse/_lib/constants.js
var numericPatterns = {
  month: /^(1[0-2]|0?\d)/,
  // 0 to 12
  date: /^(3[0-1]|[0-2]?\d)/,
  // 0 to 31
  dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
  // 0 to 366
  week: /^(5[0-3]|[0-4]?\d)/,
  // 0 to 53
  hour23h: /^(2[0-3]|[0-1]?\d)/,
  // 0 to 23
  hour24h: /^(2[0-4]|[0-1]?\d)/,
  // 0 to 24
  hour11h: /^(1[0-1]|0?\d)/,
  // 0 to 11
  hour12h: /^(1[0-2]|0?\d)/,
  // 0 to 12
  minute: /^[0-5]?\d/,
  // 0 to 59
  second: /^[0-5]?\d/,
  // 0 to 59
  singleDigit: /^\d/,
  // 0 to 9
  twoDigits: /^\d{1,2}/,
  // 0 to 99
  threeDigits: /^\d{1,3}/,
  // 0 to 999
  fourDigits: /^\d{1,4}/,
  // 0 to 9999
  anyDigitsSigned: /^-?\d+/,
  singleDigitSigned: /^-?\d/,
  // 0 to 9, -0 to -9
  twoDigitsSigned: /^-?\d{1,2}/,
  // 0 to 99, -0 to -99
  threeDigitsSigned: /^-?\d{1,3}/,
  // 0 to 999, -0 to -999
  fourDigitsSigned: /^-?\d{1,4}/
  // 0 to 9999, -0 to -9999
};
var timezonePatterns = {
  basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
  basic: /^([+-])(\d{2})(\d{2})|Z/,
  basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
  extended: /^([+-])(\d{2}):(\d{2})|Z/,
  extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};

// node_modules/date-fns/parse/_lib/utils.js
function mapValue(parseFnResult, mapFn) {
  if (!parseFnResult) {
    return parseFnResult;
  }
  return {
    value: mapFn(parseFnResult.value),
    rest: parseFnResult.rest
  };
}
function parseNumericPattern(pattern, dateString) {
  const matchResult = dateString.match(pattern);
  if (!matchResult) {
    return null;
  }
  return {
    value: parseInt(matchResult[0], 10),
    rest: dateString.slice(matchResult[0].length)
  };
}
function parseTimezonePattern(pattern, dateString) {
  const matchResult = dateString.match(pattern);
  if (!matchResult) {
    return null;
  }
  if (matchResult[0] === "Z") {
    return {
      value: 0,
      rest: dateString.slice(1)
    };
  }
  const sign = matchResult[1] === "+" ? 1 : -1;
  const hours = matchResult[2] ? parseInt(matchResult[2], 10) : 0;
  const minutes = matchResult[3] ? parseInt(matchResult[3], 10) : 0;
  const seconds = matchResult[5] ? parseInt(matchResult[5], 10) : 0;
  return {
    value: sign * (hours * millisecondsInHour + minutes * millisecondsInMinute + seconds * millisecondsInSecond),
    rest: dateString.slice(matchResult[0].length)
  };
}
function parseAnyDigitsSigned(dateString) {
  return parseNumericPattern(numericPatterns.anyDigitsSigned, dateString);
}
function parseNDigits(n, dateString) {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigit, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigits, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigits, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigits, dateString);
    default:
      return parseNumericPattern(new RegExp("^\\d{1," + n + "}"), dateString);
  }
}
function parseNDigitsSigned(n, dateString) {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigitSigned, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigitsSigned, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigitsSigned, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigitsSigned, dateString);
    default:
      return parseNumericPattern(new RegExp("^-?\\d{1," + n + "}"), dateString);
  }
}
function dayPeriodEnumToHours(dayPeriod) {
  switch (dayPeriod) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    case "am":
    case "midnight":
    case "night":
    default:
      return 0;
  }
}
function normalizeTwoDigitYear(twoDigitYear, currentYear) {
  const isCommonEra = currentYear > 0;
  const absCurrentYear = isCommonEra ? currentYear : 1 - currentYear;
  let result;
  if (absCurrentYear <= 50) {
    result = twoDigitYear || 100;
  } else {
    const rangeEnd = absCurrentYear + 50;
    const rangeEndCentury = Math.trunc(rangeEnd / 100) * 100;
    const isPreviousCentury = twoDigitYear >= rangeEnd % 100;
    result = twoDigitYear + rangeEndCentury - (isPreviousCentury ? 100 : 0);
  }
  return isCommonEra ? result : 1 - result;
}
function isLeapYearIndex(year) {
  return year % 400 === 0 || year % 4 === 0 && year % 100 !== 0;
}

// node_modules/date-fns/parse/_lib/parsers/YearParser.js
var YearParser = class extends Parser {
  priority = 130;
  incompatibleTokens = ["Y", "R", "u", "w", "I", "i", "e", "c", "t", "T"];
  parse(dateString, token, match) {
    const valueCallback = (year) => ({
      year,
      isTwoDigitYear: token === "yy"
    });
    switch (token) {
      case "y":
        return mapValue(parseNDigits(4, dateString), valueCallback);
      case "yo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "year"
          }),
          valueCallback
        );
      default:
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
    }
  }
  validate(_date, value) {
    return value.isTwoDigitYear || value.year > 0;
  }
  set(date, flags, value) {
    const currentYear = date.getFullYear();
    if (value.isTwoDigitYear) {
      const normalizedTwoDigitYear = normalizeTwoDigitYear(
        value.year,
        currentYear
      );
      date.setFullYear(normalizedTwoDigitYear, 0, 1);
      date.setHours(0, 0, 0, 0);
      return date;
    }
    const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
    date.setFullYear(year, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/date-fns/parse/_lib/parsers/LocalWeekYearParser.js
var LocalWeekYearParser = class extends Parser {
  priority = 130;
  parse(dateString, token, match) {
    const valueCallback = (year) => ({
      year,
      isTwoDigitYear: token === "YY"
    });
    switch (token) {
      case "Y":
        return mapValue(parseNDigits(4, dateString), valueCallback);
      case "Yo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "year"
          }),
          valueCallback
        );
      default:
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
    }
  }
  validate(_date, value) {
    return value.isTwoDigitYear || value.year > 0;
  }
  set(date, flags, value, options) {
    const currentYear = getWeekYear(date, options);
    if (value.isTwoDigitYear) {
      const normalizedTwoDigitYear = normalizeTwoDigitYear(
        value.year,
        currentYear
      );
      date.setFullYear(
        normalizedTwoDigitYear,
        0,
        options.firstWeekContainsDate
      );
      date.setHours(0, 0, 0, 0);
      return startOfWeek(date, options);
    }
    const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
    date.setFullYear(year, 0, options.firstWeekContainsDate);
    date.setHours(0, 0, 0, 0);
    return startOfWeek(date, options);
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "Q",
    "q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "i",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/ISOWeekYearParser.js
var ISOWeekYearParser = class extends Parser {
  priority = 130;
  parse(dateString, token) {
    if (token === "R") {
      return parseNDigitsSigned(4, dateString);
    }
    return parseNDigitsSigned(token.length, dateString);
  }
  set(date, _flags, value) {
    const firstWeekOfYear = constructFrom(date, 0);
    firstWeekOfYear.setFullYear(value, 0, 4);
    firstWeekOfYear.setHours(0, 0, 0, 0);
    return startOfISOWeek(firstWeekOfYear);
  }
  incompatibleTokens = [
    "G",
    "y",
    "Y",
    "u",
    "Q",
    "q",
    "M",
    "L",
    "w",
    "d",
    "D",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/ExtendedYearParser.js
var ExtendedYearParser = class extends Parser {
  priority = 130;
  parse(dateString, token) {
    if (token === "u") {
      return parseNDigitsSigned(4, dateString);
    }
    return parseNDigitsSigned(token.length, dateString);
  }
  set(date, _flags, value) {
    date.setFullYear(value, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["G", "y", "Y", "R", "w", "I", "i", "e", "c", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/QuarterParser.js
var QuarterParser = class extends Parser {
  priority = 120;
  parse(dateString, token, match) {
    switch (token) {
      // 1, 2, 3, 4
      case "Q":
      case "QQ":
        return parseNDigits(token.length, dateString);
      // 1st, 2nd, 3rd, 4th
      case "Qo":
        return match.ordinalNumber(dateString, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "QQQ":
        return match.quarter(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "QQQQQ":
        return match.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // 1st quarter, 2nd quarter, ...
      case "QQQQ":
      default:
        return match.quarter(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.quarter(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 4;
  }
  set(date, _flags, value) {
    date.setMonth((value - 1) * 3, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "M",
    "L",
    "w",
    "I",
    "d",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/StandAloneQuarterParser.js
var StandAloneQuarterParser = class extends Parser {
  priority = 120;
  parse(dateString, token, match) {
    switch (token) {
      // 1, 2, 3, 4
      case "q":
      case "qq":
        return parseNDigits(token.length, dateString);
      // 1st, 2nd, 3rd, 4th
      case "qo":
        return match.ordinalNumber(dateString, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "qqq":
        return match.quarter(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "qqqqq":
        return match.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // 1st quarter, 2nd quarter, ...
      case "qqqq":
      default:
        return match.quarter(dateString, {
          width: "wide",
          context: "standalone"
        }) || match.quarter(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 4;
  }
  set(date, _flags, value) {
    date.setMonth((value - 1) * 3, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "Q",
    "M",
    "L",
    "w",
    "I",
    "d",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/MonthParser.js
var MonthParser = class extends Parser {
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "L",
    "w",
    "I",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
  priority = 110;
  parse(dateString, token, match) {
    const valueCallback = (value) => value - 1;
    switch (token) {
      // 1, 2, ..., 12
      case "M":
        return mapValue(
          parseNumericPattern(numericPatterns.month, dateString),
          valueCallback
        );
      // 01, 02, ..., 12
      case "MM":
        return mapValue(parseNDigits(2, dateString), valueCallback);
      // 1st, 2nd, ..., 12th
      case "Mo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "month"
          }),
          valueCallback
        );
      // Jan, Feb, ..., Dec
      case "MMM":
        return match.month(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.month(dateString, { width: "narrow", context: "formatting" });
      // J, F, ..., D
      case "MMMMM":
        return match.month(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // January, February, ..., December
      case "MMMM":
      default:
        return match.month(dateString, { width: "wide", context: "formatting" }) || match.month(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.month(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    date.setMonth(value, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/date-fns/parse/_lib/parsers/StandAloneMonthParser.js
var StandAloneMonthParser = class extends Parser {
  priority = 110;
  parse(dateString, token, match) {
    const valueCallback = (value) => value - 1;
    switch (token) {
      // 1, 2, ..., 12
      case "L":
        return mapValue(
          parseNumericPattern(numericPatterns.month, dateString),
          valueCallback
        );
      // 01, 02, ..., 12
      case "LL":
        return mapValue(parseNDigits(2, dateString), valueCallback);
      // 1st, 2nd, ..., 12th
      case "Lo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "month"
          }),
          valueCallback
        );
      // Jan, Feb, ..., Dec
      case "LLL":
        return match.month(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.month(dateString, { width: "narrow", context: "standalone" });
      // J, F, ..., D
      case "LLLLL":
        return match.month(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // January, February, ..., December
      case "LLLL":
      default:
        return match.month(dateString, { width: "wide", context: "standalone" }) || match.month(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.month(dateString, { width: "narrow", context: "standalone" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    date.setMonth(value, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "M",
    "w",
    "I",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setWeek.js
function setWeek(date, week, options) {
  const date_ = toDate(date, options?.in);
  const diff = getWeek(date_, options) - week;
  date_.setDate(date_.getDate() - diff * 7);
  return toDate(date_, options?.in);
}

// node_modules/date-fns/parse/_lib/parsers/LocalWeekParser.js
var LocalWeekParser = class extends Parser {
  priority = 100;
  parse(dateString, token, match) {
    switch (token) {
      case "w":
        return parseNumericPattern(numericPatterns.week, dateString);
      case "wo":
        return match.ordinalNumber(dateString, { unit: "week" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 53;
  }
  set(date, _flags, value, options) {
    return startOfWeek(setWeek(date, value, options), options);
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "i",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setISOWeek.js
function setISOWeek(date, week, options) {
  const _date = toDate(date, options?.in);
  const diff = getISOWeek(_date, options) - week;
  _date.setDate(_date.getDate() - diff * 7);
  return _date;
}

// node_modules/date-fns/parse/_lib/parsers/ISOWeekParser.js
var ISOWeekParser = class extends Parser {
  priority = 100;
  parse(dateString, token, match) {
    switch (token) {
      case "I":
        return parseNumericPattern(numericPatterns.week, dateString);
      case "Io":
        return match.ordinalNumber(dateString, { unit: "week" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 53;
  }
  set(date, _flags, value) {
    return startOfISOWeek(setISOWeek(date, value));
  }
  incompatibleTokens = [
    "y",
    "Y",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "w",
    "d",
    "D",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/DateParser.js
var DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var DAYS_IN_MONTH_LEAP_YEAR = [
  31,
  29,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
var DateParser = class extends Parser {
  priority = 90;
  subPriority = 1;
  parse(dateString, token, match) {
    switch (token) {
      case "d":
        return parseNumericPattern(numericPatterns.date, dateString);
      case "do":
        return match.ordinalNumber(dateString, { unit: "date" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(date, value) {
    const year = date.getFullYear();
    const isLeapYear = isLeapYearIndex(year);
    const month = date.getMonth();
    if (isLeapYear) {
      return value >= 1 && value <= DAYS_IN_MONTH_LEAP_YEAR[month];
    } else {
      return value >= 1 && value <= DAYS_IN_MONTH[month];
    }
  }
  set(date, _flags, value) {
    date.setDate(value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "w",
    "I",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/DayOfYearParser.js
var DayOfYearParser = class extends Parser {
  priority = 90;
  subpriority = 1;
  parse(dateString, token, match) {
    switch (token) {
      case "D":
      case "DD":
        return parseNumericPattern(numericPatterns.dayOfYear, dateString);
      case "Do":
        return match.ordinalNumber(dateString, { unit: "date" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(date, value) {
    const year = date.getFullYear();
    const isLeapYear = isLeapYearIndex(year);
    if (isLeapYear) {
      return value >= 1 && value <= 366;
    } else {
      return value >= 1 && value <= 365;
    }
  }
  set(date, _flags, value) {
    date.setMonth(0, value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "M",
    "L",
    "w",
    "I",
    "d",
    "E",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setDay.js
function setDay(date, day, options) {
  const defaultOptions = getDefaultOptions();
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions.weekStartsOn ?? defaultOptions.locale?.options?.weekStartsOn ?? 0;
  const date_ = toDate(date, options?.in);
  const currentDay = date_.getDay();
  const remainder = day % 7;
  const dayIndex = (remainder + 7) % 7;
  const delta = 7 - weekStartsOn;
  const diff = day < 0 || day > 6 ? day - (currentDay + delta) % 7 : (dayIndex + delta) % 7 - (currentDay + delta) % 7;
  return addDays(date_, diff, options);
}

// node_modules/date-fns/parse/_lib/parsers/DayParser.js
var DayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match) {
    switch (token) {
      // Tue
      case "E":
      case "EE":
      case "EEE":
        return match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // T
      case "EEEEE":
        return match.day(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "EEEEEE":
        return match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // Tuesday
      case "EEEE":
      default:
        return match.day(dateString, { width: "wide", context: "formatting" }) || match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["D", "i", "e", "c", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/LocalDayParser.js
var LocalDayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match, options) {
    const valueCallback = (value) => {
      const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
      return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
    };
    switch (token) {
      // 3
      case "e":
      case "ee":
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
      // 3rd
      case "eo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "day"
          }),
          valueCallback
        );
      // Tue
      case "eee":
        return match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // T
      case "eeeee":
        return match.day(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "eeeeee":
        return match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // Tuesday
      case "eeee":
      default:
        return match.day(dateString, { width: "wide", context: "formatting" }) || match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "E",
    "i",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/StandAloneLocalDayParser.js
var StandAloneLocalDayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match, options) {
    const valueCallback = (value) => {
      const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
      return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
    };
    switch (token) {
      // 3
      case "c":
      case "cc":
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
      // 3rd
      case "co":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "day"
          }),
          valueCallback
        );
      // Tue
      case "ccc":
        return match.day(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.day(dateString, { width: "short", context: "standalone" }) || match.day(dateString, { width: "narrow", context: "standalone" });
      // T
      case "ccccc":
        return match.day(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // Tu
      case "cccccc":
        return match.day(dateString, { width: "short", context: "standalone" }) || match.day(dateString, { width: "narrow", context: "standalone" });
      // Tuesday
      case "cccc":
      default:
        return match.day(dateString, { width: "wide", context: "standalone" }) || match.day(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.day(dateString, { width: "short", context: "standalone" }) || match.day(dateString, { width: "narrow", context: "standalone" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "E",
    "i",
    "e",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setISODay.js
function setISODay(date, day, options) {
  const date_ = toDate(date, options?.in);
  const currentDay = getISODay(date_, options);
  const diff = day - currentDay;
  return addDays(date_, diff, options);
}

// node_modules/date-fns/parse/_lib/parsers/ISODayParser.js
var ISODayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match) {
    const valueCallback = (value) => {
      if (value === 0) {
        return 7;
      }
      return value;
    };
    switch (token) {
      // 2
      case "i":
      case "ii":
        return parseNDigits(token.length, dateString);
      // 2nd
      case "io":
        return match.ordinalNumber(dateString, { unit: "day" });
      // Tue
      case "iii":
        return mapValue(
          match.day(dateString, {
            width: "abbreviated",
            context: "formatting"
          }) || match.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      // T
      case "iiiii":
        return mapValue(
          match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      // Tu
      case "iiiiii":
        return mapValue(
          match.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      // Tuesday
      case "iiii":
      default:
        return mapValue(
          match.day(dateString, {
            width: "wide",
            context: "formatting"
          }) || match.day(dateString, {
            width: "abbreviated",
            context: "formatting"
          }) || match.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 7;
  }
  set(date, _flags, value) {
    date = setISODay(date, value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "y",
    "Y",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "w",
    "d",
    "D",
    "E",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/AMPMParser.js
var AMPMParser = class extends Parser {
  priority = 80;
  parse(dateString, token, match) {
    switch (token) {
      case "a":
      case "aa":
      case "aaa":
        return match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaaa":
        return match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return match.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["b", "B", "H", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/AMPMMidnightParser.js
var AMPMMidnightParser = class extends Parser {
  priority = 80;
  parse(dateString, token, match) {
    switch (token) {
      case "b":
      case "bb":
      case "bbb":
        return match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbbb":
        return match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return match.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "B", "H", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/DayPeriodParser.js
var DayPeriodParser = class extends Parser {
  priority = 80;
  parse(dateString, token, match) {
    switch (token) {
      case "B":
      case "BB":
      case "BBB":
        return match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBBB":
        return match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return match.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "b", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour1to12Parser.js
var Hour1to12Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match) {
    switch (token) {
      case "h":
        return parseNumericPattern(numericPatterns.hour12h, dateString);
      case "ho":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 12;
  }
  set(date, _flags, value) {
    const isPM = date.getHours() >= 12;
    if (isPM && value < 12) {
      date.setHours(value + 12, 0, 0, 0);
    } else if (!isPM && value === 12) {
      date.setHours(0, 0, 0, 0);
    } else {
      date.setHours(value, 0, 0, 0);
    }
    return date;
  }
  incompatibleTokens = ["H", "K", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour0to23Parser.js
var Hour0to23Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match) {
    switch (token) {
      case "H":
        return parseNumericPattern(numericPatterns.hour23h, dateString);
      case "Ho":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 23;
  }
  set(date, _flags, value) {
    date.setHours(value, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "b", "h", "K", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour0To11Parser.js
var Hour0To11Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match) {
    switch (token) {
      case "K":
        return parseNumericPattern(numericPatterns.hour11h, dateString);
      case "Ko":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    const isPM = date.getHours() >= 12;
    if (isPM && value < 12) {
      date.setHours(value + 12, 0, 0, 0);
    } else {
      date.setHours(value, 0, 0, 0);
    }
    return date;
  }
  incompatibleTokens = ["h", "H", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour1To24Parser.js
var Hour1To24Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match) {
    switch (token) {
      case "k":
        return parseNumericPattern(numericPatterns.hour24h, dateString);
      case "ko":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 24;
  }
  set(date, _flags, value) {
    const hours = value <= 24 ? value % 24 : value;
    date.setHours(hours, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "b", "h", "H", "K", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/MinuteParser.js
var MinuteParser = class extends Parser {
  priority = 60;
  parse(dateString, token, match) {
    switch (token) {
      case "m":
        return parseNumericPattern(numericPatterns.minute, dateString);
      case "mo":
        return match.ordinalNumber(dateString, { unit: "minute" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 59;
  }
  set(date, _flags, value) {
    date.setMinutes(value, 0, 0);
    return date;
  }
  incompatibleTokens = ["t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/SecondParser.js
var SecondParser = class extends Parser {
  priority = 50;
  parse(dateString, token, match) {
    switch (token) {
      case "s":
        return parseNumericPattern(numericPatterns.second, dateString);
      case "so":
        return match.ordinalNumber(dateString, { unit: "second" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 59;
  }
  set(date, _flags, value) {
    date.setSeconds(value, 0);
    return date;
  }
  incompatibleTokens = ["t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/FractionOfSecondParser.js
var FractionOfSecondParser = class extends Parser {
  priority = 30;
  parse(dateString, token) {
    const valueCallback = (value) => Math.trunc(value * Math.pow(10, -token.length + 3));
    return mapValue(parseNDigits(token.length, dateString), valueCallback);
  }
  set(date, _flags, value) {
    date.setMilliseconds(value);
    return date;
  }
  incompatibleTokens = ["t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/ISOTimezoneWithZParser.js
var ISOTimezoneWithZParser = class extends Parser {
  priority = 10;
  parse(dateString, token) {
    switch (token) {
      case "X":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalMinutes,
          dateString
        );
      case "XX":
        return parseTimezonePattern(timezonePatterns.basic, dateString);
      case "XXXX":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalSeconds,
          dateString
        );
      case "XXXXX":
        return parseTimezonePattern(
          timezonePatterns.extendedOptionalSeconds,
          dateString
        );
      case "XXX":
      default:
        return parseTimezonePattern(timezonePatterns.extended, dateString);
    }
  }
  set(date, flags, value) {
    if (flags.timestampIsSet) return date;
    return constructFrom(
      date,
      date.getTime() - getTimezoneOffsetInMilliseconds(date) - value
    );
  }
  incompatibleTokens = ["t", "T", "x"];
};

// node_modules/date-fns/parse/_lib/parsers/ISOTimezoneParser.js
var ISOTimezoneParser = class extends Parser {
  priority = 10;
  parse(dateString, token) {
    switch (token) {
      case "x":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalMinutes,
          dateString
        );
      case "xx":
        return parseTimezonePattern(timezonePatterns.basic, dateString);
      case "xxxx":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalSeconds,
          dateString
        );
      case "xxxxx":
        return parseTimezonePattern(
          timezonePatterns.extendedOptionalSeconds,
          dateString
        );
      case "xxx":
      default:
        return parseTimezonePattern(timezonePatterns.extended, dateString);
    }
  }
  set(date, flags, value) {
    if (flags.timestampIsSet) return date;
    return constructFrom(
      date,
      date.getTime() - getTimezoneOffsetInMilliseconds(date) - value
    );
  }
  incompatibleTokens = ["t", "T", "X"];
};

// node_modules/date-fns/parse/_lib/parsers/TimestampSecondsParser.js
var TimestampSecondsParser = class extends Parser {
  priority = 40;
  parse(dateString) {
    return parseAnyDigitsSigned(dateString);
  }
  set(date, _flags, value) {
    return [constructFrom(date, value * 1e3), { timestampIsSet: true }];
  }
  incompatibleTokens = "*";
};

// node_modules/date-fns/parse/_lib/parsers/TimestampMillisecondsParser.js
var TimestampMillisecondsParser = class extends Parser {
  priority = 20;
  parse(dateString) {
    return parseAnyDigitsSigned(dateString);
  }
  set(date, _flags, value) {
    return [constructFrom(date, value), { timestampIsSet: true }];
  }
  incompatibleTokens = "*";
};

// node_modules/date-fns/parse/_lib/parsers.js
var parsers = {
  G: new EraParser(),
  y: new YearParser(),
  Y: new LocalWeekYearParser(),
  R: new ISOWeekYearParser(),
  u: new ExtendedYearParser(),
  Q: new QuarterParser(),
  q: new StandAloneQuarterParser(),
  M: new MonthParser(),
  L: new StandAloneMonthParser(),
  w: new LocalWeekParser(),
  I: new ISOWeekParser(),
  d: new DateParser(),
  D: new DayOfYearParser(),
  E: new DayParser(),
  e: new LocalDayParser(),
  c: new StandAloneLocalDayParser(),
  i: new ISODayParser(),
  a: new AMPMParser(),
  b: new AMPMMidnightParser(),
  B: new DayPeriodParser(),
  h: new Hour1to12Parser(),
  H: new Hour0to23Parser(),
  K: new Hour0To11Parser(),
  k: new Hour1To24Parser(),
  m: new MinuteParser(),
  s: new SecondParser(),
  S: new FractionOfSecondParser(),
  X: new ISOTimezoneWithZParser(),
  x: new ISOTimezoneParser(),
  t: new TimestampSecondsParser(),
  T: new TimestampMillisecondsParser()
};

// node_modules/date-fns/parse.js
var formattingTokensRegExp = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g;
var longFormattingTokensRegExp = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g;
var escapedStringRegExp = /^'([^]*?)'?$/;
var doubleQuoteRegExp = /''/g;
var notWhitespaceRegExp = /\S/;
var unescapedLatinCharacterRegExp = /[a-zA-Z]/;
function parse(dateStr, formatStr, referenceDate, options) {
  const invalidDate = () => constructFrom(options?.in || referenceDate, NaN);
  const defaultOptions = getDefaultOptions2();
  const locale = options?.locale ?? defaultOptions.locale ?? enUS;
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions.firstWeekContainsDate ?? defaultOptions.locale?.options?.firstWeekContainsDate ?? 1;
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions.weekStartsOn ?? defaultOptions.locale?.options?.weekStartsOn ?? 0;
  if (!formatStr)
    return dateStr ? invalidDate() : toDate(referenceDate, options?.in);
  const subFnOptions = {
    firstWeekContainsDate,
    weekStartsOn,
    locale
  };
  const setters = [new DateTimezoneSetter(options?.in, referenceDate)];
  const tokens = formatStr.match(longFormattingTokensRegExp).map((substring) => {
    const firstCharacter = substring[0];
    if (firstCharacter in longFormatters) {
      const longFormatter = longFormatters[firstCharacter];
      return longFormatter(substring, locale.formatLong);
    }
    return substring;
  }).join("").match(formattingTokensRegExp);
  const usedTokens = [];
  for (let token of tokens) {
    if (!options?.useAdditionalWeekYearTokens && isProtectedWeekYearToken(token)) {
      warnOrThrowProtectedError(token, formatStr, dateStr);
    }
    if (!options?.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(token)) {
      warnOrThrowProtectedError(token, formatStr, dateStr);
    }
    const firstCharacter = token[0];
    const parser = parsers[firstCharacter];
    if (parser) {
      const { incompatibleTokens } = parser;
      if (Array.isArray(incompatibleTokens)) {
        const incompatibleToken = usedTokens.find(
          (usedToken) => incompatibleTokens.includes(usedToken.token) || usedToken.token === firstCharacter
        );
        if (incompatibleToken) {
          throw new RangeError(
            `The format string mustn't contain \`${incompatibleToken.fullToken}\` and \`${token}\` at the same time`
          );
        }
      } else if (parser.incompatibleTokens === "*" && usedTokens.length > 0) {
        throw new RangeError(
          `The format string mustn't contain \`${token}\` and any other token at the same time`
        );
      }
      usedTokens.push({ token: firstCharacter, fullToken: token });
      const parseResult = parser.run(
        dateStr,
        token,
        locale.match,
        subFnOptions
      );
      if (!parseResult) {
        return invalidDate();
      }
      setters.push(parseResult.setter);
      dateStr = parseResult.rest;
    } else {
      if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
        throw new RangeError(
          "Format string contains an unescaped latin alphabet character `" + firstCharacter + "`"
        );
      }
      if (token === "''") {
        token = "'";
      } else if (firstCharacter === "'") {
        token = cleanEscapedString(token);
      }
      if (dateStr.indexOf(token) === 0) {
        dateStr = dateStr.slice(token.length);
      } else {
        return invalidDate();
      }
    }
  }
  if (dateStr.length > 0 && notWhitespaceRegExp.test(dateStr)) {
    return invalidDate();
  }
  const uniquePrioritySetters = setters.map((setter) => setter.priority).sort((a, b) => b - a).filter((priority, index, array) => array.indexOf(priority) === index).map(
    (priority) => setters.filter((setter) => setter.priority === priority).sort((a, b) => b.subPriority - a.subPriority)
  ).map((setterArray) => setterArray[0]);
  let date = toDate(referenceDate, options?.in);
  if (isNaN(+date)) return invalidDate();
  const flags = {};
  for (const setter of uniquePrioritySetters) {
    if (!setter.validate(date, subFnOptions)) {
      return invalidDate();
    }
    const result = setter.set(date, flags, subFnOptions);
    if (Array.isArray(result)) {
      date = result[0];
      Object.assign(flags, result[1]);
    } else {
      date = result;
    }
  }
  return date;
}
function cleanEscapedString(input2) {
  return input2.match(escapedStringRegExp)[1].replace(doubleQuoteRegExp, "'");
}

// libs/components/src/lib/fullscreen-modal-shell.component.ts
var _c0 = ["*"];
function FullscreenModalShellComponent_Conditional_4_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275ariaProperty("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function FullscreenModalShellComponent_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FullscreenModalShellComponent_Conditional_4_Conditional_0_Conditional_0_Template, 4, 3, "button", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r0.loading() ? 0 : -1);
  }
}
function FullscreenModalShellComponent_Conditional_4_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", ctx_r0.close());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.CLOSE"));
  }
}
function FullscreenModalShellComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FullscreenModalShellComponent_Conditional_4_Conditional_1_Conditional_0_Template, 4, 4, "a", 8);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r0.loading() ? 0 : -1);
  }
}
function FullscreenModalShellComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FullscreenModalShellComponent_Conditional_4_Conditional_0_Template, 1, 1)(1, FullscreenModalShellComponent_Conditional_4_Conditional_1_Template, 1, 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r0.close()?.length ? 0 : 1);
  }
}
function FullscreenModalShellComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projection(0);
    \u0275\u0275element(1, "div", 9);
  }
}
function FullscreenModalShellComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275element(1, "app-spinner", 10);
    \u0275\u0275elementStart(2, "p", 11);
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
function FullscreenModalShellComponent_Conditional_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "kbd", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.confirm_hotkey());
  }
}
function FullscreenModalShellComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 12)(1, "button", 13);
    \u0275\u0275listener("click", function FullscreenModalShellComponent_Conditional_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirm.emit());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275conditionalCreate(4, FullscreenModalShellComponent_Conditional_8_Conditional_4_Template, 2, 1, "kbd", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("max-w-156", !ctx_r0.full_width());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.confirm_disabled());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.confirm_text() || \u0275\u0275pipeBind1(3, 5, "COMMON.SAVE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.confirm_hotkey() ? 4 : -1);
  }
}
var FullscreenModalShellComponent = class _FullscreenModalShellComponent {
  constructor() {
    this.loading = input(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.heading = input(
      "Fullscreen Modal",
      ...ngDevMode ? [{ debugName: "heading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirm_text = input(
      "",
      ...ngDevMode ? [{ debugName: "confirm_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirm_hotkey = input(
      "",
      ...ngDevMode ? [{ debugName: "confirm_hotkey" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirm_disabled = input(
      false,
      ...ngDevMode ? [{ debugName: "confirm_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.close = input(
      [],
      ...ngDevMode ? [{ debugName: "close" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_confirm = input(
      false,
      ...ngDevMode ? [{ debugName: "hide_confirm" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_close = input(
      false,
      ...ngDevMode ? [{ debugName: "hide_close" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.full_width = input(
      false,
      ...ngDevMode ? [{ debugName: "full_width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirm = output();
  }
  static {
    this.\u0275fac = function FullscreenModalShellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FullscreenModalShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FullscreenModalShellComponent, selectors: [["fullscreen-modal-shell"], ["", "fs-modal-shell", ""]], inputs: { loading: [1, "loading"], heading: [1, "heading"], confirm_text: [1, "confirm_text"], confirm_hotkey: [1, "confirm_hotkey"], confirm_disabled: [1, "confirm_disabled"], close: [1, "close"], hide_confirm: [1, "hide_confirm"], hide_close: [1, "hide_close"], full_width: [1, "full_width"] }, outputs: { confirm: "confirm" }, ngContentSelectors: _c0, decls: 9, vars: 12, consts: [["cdkScrollable", "", 1, "bg-base-200", "fixed", "inset-0", "flex", "flex-col", "items-center", "overflow-auto", "px-2"], [1, "border-base-300", "bg-base-100", "fixed", "top-0", "mx-auto", "h-screen", "max-w-full", "border-x"], [1, "bg-base-200", "sticky", "top-0", "z-10", "mx-auto", "my-2", "flex", "h-14", "w-full", "items-center", "justify-between", "rounded-sm", "border-none", "px-4", "py-2"], ["appDialogTitle", "", 1, "flex", "items-center", "text-xl", "font-medium", "capitalize", 3, "innerHTML"], [1, "z-0", "mx-auto", "h-1/2", "w-full", "flex-1", "space-y-8", "p-2"], [1, "flex", "h-1/2", "w-full", "flex-1", "flex-col", "items-center", "justify-center", "space-y-4", "p-12"], [1, "bg-base-200", "fixed", "bottom-0", "left-1/2", "z-10", "mx-auto", "my-2", "flex", "w-full", "-translate-x-1/2", "items-center", "justify-end", "rounded-sm", "border-none", "px-4", "py-2", 3, "max-w-156"], ["icon", "", "ripple", "", "appDialogClose", "", 3, "aria-label"], ["icon", "", "ripple", "", 3, "routerLink"], [1, "h-24", "w-full"], [3, "diameter"], [1, "text-center", "opacity-70"], [1, "bg-base-200", "fixed", "bottom-0", "left-1/2", "z-10", "mx-auto", "my-2", "flex", "w-full", "-translate-x-1/2", "items-center", "justify-end", "rounded-sm", "border-none", "px-4", "py-2"], ["btn", "", "ripple", "", 1, "flex", "min-w-32", "items-center", "justify-center", "gap-2", 3, "click", "disabled"], [1, "border-base-300", "bg-base-100", "text-base-content", "rounded", "border", "px-2", "py-1", "text-xs", "leading-none", "shadow-sm"]], template: function FullscreenModalShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "div", 1);
        \u0275\u0275elementStart(2, "header", 2);
        \u0275\u0275element(3, "h2", 3);
        \u0275\u0275conditionalCreate(4, FullscreenModalShellComponent_Conditional_4_Template, 2, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "main", 4);
        \u0275\u0275conditionalCreate(6, FullscreenModalShellComponent_Conditional_6_Template, 2, 0)(7, FullscreenModalShellComponent_Conditional_7_Template, 4, 2, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, FullscreenModalShellComponent_Conditional_8_Template, 5, 7, "footer", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275classProp("w-160", !ctx.full_width())("w-full", ctx.full_width());
        \u0275\u0275advance();
        \u0275\u0275classProp("max-w-156", !ctx.full_width());
        \u0275\u0275advance();
        \u0275\u0275property("innerHTML", ctx.heading(), \u0275\u0275sanitizeHtml);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.hide_close() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("max-w-156", !ctx.full_width());
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 6 : 7);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() && !ctx.hide_confirm() ? 8 : -1);
      }
    }, dependencies: [
      CdkScrollable,
      SpinnerComponent,
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      RouterModule,
      RouterLink,
      TranslatePipe
    ], styles: ["\nmain[_ngcontent-%COMP%] {\n  scroll-margin-top: 60px;\n}\n/*# sourceMappingURL=fullscreen-modal-shell.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FullscreenModalShellComponent, [{
    type: Component,
    args: [{ selector: "fullscreen-modal-shell,[fs-modal-shell]", template: `
        <div
            cdkScrollable
            class="bg-base-200 fixed inset-0 flex flex-col items-center overflow-auto px-2"
        >
            <div
                class="border-base-300 bg-base-100 fixed top-0 mx-auto h-screen max-w-full border-x"
                [class.w-160]="!full_width()"
                [class.w-full]="full_width()"
            ></div>
            <header
                class="bg-base-200 sticky top-0 z-10 mx-auto my-2 flex h-14 w-full items-center justify-between rounded-sm border-none px-4 py-2"
                [class.max-w-156]="!full_width()"
            >
                <h2
                    appDialogTitle
                    class="flex items-center text-xl font-medium capitalize"
                    [innerHTML]="heading()"
                ></h2>
                @if (!hide_close()) {
                    @if (!close()?.length) {
                        @if (!loading()) {
                            <button
                                icon
                                ripple
                                appDialogClose
                                [aria-label]="'COMMON.CLOSE' | translate"
                            >
                                <icon>close</icon>
                            </button>
                        }
                    } @else {
                        @if (!loading()) {
                            <a
                                icon
                                ripple
                                [routerLink]="close()"
                                [attr.aria-label]="'COMMON.CLOSE' | translate"
                            >
                                <icon>close</icon>
                            </a>
                        }
                    }
                }
            </header>
            <main
                class="z-0 mx-auto h-1/2 w-full flex-1 space-y-8 p-2"
                [class.max-w-156]="!full_width()"
            >
                @if (!loading()) {
                    <ng-content></ng-content>
                    <div class="h-24 w-full"></div>
                } @else {
                    <div
                        class="flex h-1/2 w-full flex-1 flex-col items-center justify-center space-y-4 p-12"
                        animate.enter="motion-fade-in"
                    >
                        <app-spinner [diameter]="32"></app-spinner>
                        <p class="text-center opacity-70">{{ loading() }}</p>
                    </div>
                }
            </main>
            @if (!loading() && !hide_confirm()) {
                <footer
                    class="bg-base-200 fixed bottom-0 left-1/2 z-10 mx-auto my-2 flex w-full -translate-x-1/2 items-center justify-end rounded-sm border-none px-4 py-2"
                    [class.max-w-156]="!full_width()"
                >
                    <button
                        btn
                        ripple
                        class="flex min-w-32 items-center justify-center gap-2"
                        [disabled]="confirm_disabled()"
                        (click)="confirm.emit()"
                    >
                        {{ confirm_text() || ('COMMON.SAVE' | translate) }}
                        @if (confirm_hotkey()) {
                            <kbd
                                class="border-base-300 bg-base-100 text-base-content rounded border px-2 py-1 text-xs leading-none shadow-sm"
                                >{{ confirm_hotkey() }}</kbd
                            >
                        }
                    </button>
                </footer>
            }
        </div>
    `, imports: [
      CdkScrollable,
      TranslatePipe,
      SpinnerComponent,
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      RouterModule
    ], styles: ["/* angular:styles/component:css;9cba738a8b61f6e8c0fc50691e933d058b687b91fec8fff6415921963f4014b6;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/fullscreen-modal-shell.component.ts */\nmain {\n  scroll-margin-top: 60px;\n}\n/*# sourceMappingURL=fullscreen-modal-shell.component.css.map */\n"] }]
  }], null, { loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], heading: [{ type: Input, args: [{ isSignal: true, alias: "heading", required: false }] }], confirm_text: [{ type: Input, args: [{ isSignal: true, alias: "confirm_text", required: false }] }], confirm_hotkey: [{ type: Input, args: [{ isSignal: true, alias: "confirm_hotkey", required: false }] }], confirm_disabled: [{ type: Input, args: [{ isSignal: true, alias: "confirm_disabled", required: false }] }], close: [{ type: Input, args: [{ isSignal: true, alias: "close", required: false }] }], hide_confirm: [{ type: Input, args: [{ isSignal: true, alias: "hide_confirm", required: false }] }], hide_close: [{ type: Input, args: [{ isSignal: true, alias: "hide_close", required: false }] }], full_width: [{ type: Input, args: [{ isSignal: true, alias: "full_width", required: false }] }], confirm: [{ type: Output, args: ["confirm"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FullscreenModalShellComponent, { className: "FullscreenModalShellComponent", filePath: "libs/components/src/lib/fullscreen-modal-shell.component.ts", lineNumber: 114 });
})();

// libs/components/src/lib/controls/chip-list.component.ts
function ChipListComponent_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ChipListComponent_For_1_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const item_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.remove(item_r3));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.REMOVE") + " " + item_r3);
  }
}
function ChipListComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1)(1, "span", 3);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ChipListComponent_For_1_Conditional_3_Template, 4, 3, "button", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.is_disabled() ? 3 : -1);
  }
}
var ChipListComponent = class _ChipListComponent {
  constructor() {
    this._onChange = () => void 0;
    this._onTouched = () => void 0;
    this.value = model(
      [],
      ...ngDevMode ? [{ debugName: "value" }] : (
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
    this.inputId = input(
      null,
      ...ngDevMode ? [{ debugName: "inputId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.separators = input(
      ["Enter", ","],
      ...ngDevMode ? [{ debugName: "separators" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
      /* istanbul ignore next */
      {}
    )), { transform: booleanAttribute }));
    this.list = computed(
      () => this.value() || [],
      ...ngDevMode ? [{ debugName: "list" }] : (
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
  }
  onKeydown(event, element) {
    if (this.separators().includes(event.key)) {
      if (!element.value.trim())
        return;
      event.preventDefault();
      this.addText(element);
    } else if (event.key === "Backspace" && !element.value) {
      if (event.repeat)
        return;
      const items = this.list();
      if (items.length)
        this.remove(items[items.length - 1]);
    }
  }
  /** Add the text of the input as an item and clear the input */
  addText(element) {
    this._onTouched();
    const item = element.value.trim();
    if (!item)
      return;
    if (!this.list().includes(item))
      this._set([...this.list(), item]);
    element.value = "";
  }
  remove(item) {
    this._set(this.list().filter((existing) => existing !== item));
  }
  writeValue(value) {
    this.value.set(value || []);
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
  _set(value) {
    this.value.set(value);
    this._onChange(value);
  }
  static {
    this.\u0275fac = function ChipListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChipListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChipListComponent, selectors: [["app-chip-list"]], hostAttrs: ["role", "list"], inputs: { value: [1, "value"], placeholder: [1, "placeholder"], inputId: [1, "inputId"], separators: [1, "separators"], disabled: [1, "disabled"] }, outputs: { value: "valueChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _ChipListComponent),
        multi: true
      }
    ])], decls: 4, vars: 3, consts: [["text_input", ""], ["role", "listitem", 1, "chip"], [1, "chip-input", 3, "keydown", "blur", "id", "placeholder", "disabled"], [1, "chip-text"], ["type", "button", 1, "chip-action"], ["type", "button", 1, "chip-action", 3, "click"]], template: function ChipListComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275repeaterCreate(0, ChipListComponent_For_1_Template, 4, 2, "span", 1, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementStart(2, "input", 2, 0);
        \u0275\u0275listener("keydown", function ChipListComponent_Template_input_keydown_2_listener($event) {
          \u0275\u0275restoreView(_r1);
          const text_input_r5 = \u0275\u0275reference(3);
          return \u0275\u0275resetView(ctx.onKeydown($event, text_input_r5));
        })("blur", function ChipListComponent_Template_input_blur_2_listener() {
          \u0275\u0275restoreView(_r1);
          const text_input_r5 = \u0275\u0275reference(3);
          return \u0275\u0275resetView(ctx.addText(text_input_r5));
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275repeater(ctx.list());
        \u0275\u0275advance(2);
        \u0275\u0275property("id", ctx.inputId())("placeholder", ctx.placeholder())("disabled", ctx.is_disabled());
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChipListComponent, [{
    type: Component,
    args: [{
      selector: "app-chip-list",
      template: `
        @for (item of list(); track item) {
            <span class="chip" role="listitem">
                <span class="chip-text">{{ item }}</span>
                @if (!is_disabled()) {
                    <button
                        type="button"
                        class="chip-action"
                        [attr.aria-label]="
                            ('COMMON.REMOVE' | translate) + ' ' + item
                        "
                        (click)="remove(item)"
                    >
                        <icon>cancel</icon>
                    </button>
                }
            </span>
        }
        <input
            #text_input
            class="chip-input"
            [id]="inputId()"
            [placeholder]="placeholder()"
            [disabled]="is_disabled()"
            (keydown)="onKeydown($event, text_input)"
            (blur)="addText(text_input)"
        />
    `,
      imports: [IconComponent, TranslatePipe],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => ChipListComponent),
          multi: true
        }
      ],
      host: { role: "list" }
    }]
  }], null, { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: Output, args: ["valueChange"] }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], inputId: [{ type: Input, args: [{ isSignal: true, alias: "inputId", required: false }] }], separators: [{ type: Input, args: [{ isSignal: true, alias: "separators", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChipListComponent, { className: "ChipListComponent", filePath: "libs/components/src/lib/controls/chip-list.component.ts", lineNumber: 61 });
})();

// libs/components/src/lib/image-viewer.component.ts
var ImageViewerComponent = class _ImageViewerComponent {
  constructor() {
    this.url = inject(DIALOG_DATA);
  }
  static {
    this.\u0275fac = function ImageViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ImageViewerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImageViewerComponent, selectors: [["image-viewer"]], decls: 6, vars: 4, consts: [[1, "bg-base-200", "h-screen", "w-screen"], ["auth", "", "alt", "", 1, "h-full", "w-full", "object-contain", "object-center", 3, "source"], ["icon", "", "ripple", "", "appDialogClose", "", 1, "bg-base-100", "absolute", "top-1", "right-1"]], template: function ImageViewerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "img", 1);
        \u0275\u0275elementStart(2, "button", 2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementStart(4, "icon");
        \u0275\u0275text(5, "close");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("source", ctx.url);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 2, "COMMON.CLOSE"));
      }
    }, dependencies: [
      IconComponent,
      AuthenticatedImageDirective,
      DialogCloseDirective,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImageViewerComponent, [{
    type: Component,
    args: [{ selector: "image-viewer", template: `
        <div class="bg-base-200 h-screen w-screen">
            <img
                auth
                alt=""
                class="h-full w-full object-contain object-center"
                [source]="url"
            />
            <button
                class="bg-base-100 absolute top-1 right-1"
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </div>
    `, imports: [
      IconComponent,
      AuthenticatedImageDirective,
      DialogCloseDirective,
      TranslatePipe
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImageViewerComponent, { className: "ImageViewerComponent", filePath: "libs/components/src/lib/image-viewer.component.ts", lineNumber: 37 });
})();

// libs/form-fields/src/lib/file-checks.ts
function matchesAccept(file, accept = "") {
  const rules = accept.split(",").map((rule) => rule.trim().toLowerCase()).filter((rule) => !!rule);
  if (!rules.length)
    return true;
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return rules.some((rule) => rule.startsWith(".") ? name.endsWith(rule) : rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule);
}
function checkFile(file, { accept, max_size }) {
  if (!matchesAccept(file, accept)) {
    notifyError(i18n("FORM.FILE_TYPE_NOT_ALLOWED", { name: file.name }));
    return false;
  }
  if (max_size > 0 && file.size > max_size) {
    const size = `${Math.round(max_size / 1024 / 1024 * 10) / 10} MB`;
    notifyError(i18n("FORM.FILE_TOO_LARGE", { name: file.name, size }));
    return false;
  }
  return true;
}

// libs/form-fields/src/lib/watch-upload.ts
function watchUpload(uploads, file, injector, on_change) {
  const upload = uploads.uploadFileWithProgress(file);
  const watcher = effect(() => {
    const value = upload();
    if (!value)
      return;
    const details = value instanceof Error ? {
      id: "",
      name: file.name,
      progress: 0,
      link: "",
      formatted_size: "",
      size: file.size,
      upload: null,
      error: value.message || "Upload failed"
    } : value;
    untracked(() => on_change(details));
    if (details.error || details.progress >= 100)
      watcher.destroy();
  }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "watcher" } : (
    /* istanbul ignore next */
    {}
  )), { injector }));
}

// libs/form-fields/src/lib/image-list-field.component.ts
var _c02 = ["image_list"];
var _c1 = ["file_input"];
var _forTrack0 = ($index, $item) => $item.key;
function ImageListFieldComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "img", 14);
    \u0275\u0275elementStart(2, "div", 15);
    \u0275\u0275element(3, "div", 16);
    \u0275\u0275elementStart(4, "div", 17)(5, "button", 18);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_For_11_Template_button_click_5_listener() {
      const url_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.copyLink(url_r2));
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 18);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_For_11_Template_button_click_9_listener() {
      const url_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewImage(url_r2));
    });
    \u0275\u0275elementStart(11, "icon");
    \u0275\u0275text(12, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 19);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_For_11_Template_button_click_13_listener() {
      const url_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeImage(url_r2));
    });
    \u0275\u0275elementStart(15, "icon");
    \u0275\u0275text(16, "close");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const url_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("transform", "translate(-" + ctx_r2.offset() + "00%)");
    \u0275\u0275advance();
    \u0275\u0275property("source", url_r2);
    \u0275\u0275advance(4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 7, "COMMON.COPY_LINK"));
    \u0275\u0275advance(4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 9, "COMMON.VIEW"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.disabled());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 11, "COMMON.REMOVE"));
  }
}
function ImageListFieldComponent_For_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 21);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", item_r5.progress)("diameter", 64);
  }
}
function ImageListFieldComponent_For_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 22);
    \u0275\u0275text(1, "warning");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("label", item_r5.error);
  }
}
function ImageListFieldComponent_For_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "icon", 24);
    \u0275\u0275text(2, "refresh");
    \u0275\u0275elementEnd()();
  }
}
function ImageListFieldComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("click", function ImageListFieldComponent_For_13_Template_div_click_0_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.retryUpload(item_r5));
    });
    \u0275\u0275conditionalCreate(1, ImageListFieldComponent_For_13_Conditional_1_Template, 1, 2, "app-spinner", 21);
    \u0275\u0275conditionalCreate(2, ImageListFieldComponent_For_13_Conditional_2_Template, 2, 1, "icon", 22);
    \u0275\u0275conditionalCreate(3, ImageListFieldComponent_For_13_Conditional_3_Template, 3, 0, "div", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("transform", "translate(-" + ctx_r2.offset() + "00%)");
    \u0275\u0275property("appTooltip", item_r5.error);
    \u0275\u0275advance();
    \u0275\u0275conditional(!item_r5.error ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.error ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.error ? 3 : -1);
  }
}
function ImageListFieldComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousOffset());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.offset() === 0);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.PREVIOUS"));
  }
}
function ImageListFieldComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextOffset());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.offset() >= ctx_r2.length() - ctx_r2.view_space());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.NEXT"));
  }
}
var ImageListFieldComponent = class _ImageListFieldComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._clipboard = inject(Clipboard);
    this._uploads = inject(UploadsService);
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
    this.list = signal(
      [],
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploads = signal(
      [],
      ...ngDevMode ? [{ debugName: "uploads" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.offset = signal(
      0,
      ...ngDevMode ? [{ debugName: "offset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.max_size = input(
      0,
      ...ngDevMode ? [{ debugName: "max_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.dragging = signal(
      false,
      ...ngDevMode ? [{ debugName: "dragging" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.view_space = signal(
      0,
      ...ngDevMode ? [{ debugName: "view_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.length = computed(
      () => this.list().length + this.uploads().length + 1,
      ...ngDevMode ? [{ debugName: "length" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._list_el = viewChild(
      "image_list",
      ...ngDevMode ? [{ debugName: "_list_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._file_input = viewChild(
      "file_input",
      ...ngDevMode ? [{ debugName: "_file_input" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.registerOnChange = (fn) => this._onChange = fn;
    this.registerOnTouched = (fn) => this._onTouch = fn;
    this.setDisabledState = (s) => this.disabled.set(s);
  }
  ngAfterViewInit() {
    this.updateViewSpace();
  }
  updateViewSpace() {
    this.timeout("init_view_space", () => {
      const box = this._list_el()?.nativeElement?.getBoundingClientRect();
      if (!box)
        return;
      this.view_space.set(Math.floor(box.width / 152));
    }, 100);
  }
  copyLink(url) {
    this._clipboard.copy(url);
    notifyInfo(i18n("COMMON.LINK_COPIED"));
  }
  viewImage(url) {
    this._dialog.open(ImageViewerComponent, { data: url });
  }
  removeImage(url) {
    this.setValue(this.list().filter((_) => _ !== url));
  }
  addImageUrl(url) {
    this.setValue(unique([...this.list(), url]));
  }
  /**
   * Upload a failed file again. The upload service stops tracking an upload
   * after it fails, so this starts a new upload in place of a resume.
   */
  retryUpload(item) {
    if (this.disabled() || !item.error)
      return;
    this._removeUpload(item.key);
    this._uploadFile(item.file);
  }
  previousOffset() {
    this.offset.update((value) => value - 1);
  }
  nextOffset() {
    this.offset.update((value) => value + 1);
  }
  uploadImages(event) {
    const element = event.target;
    if (!element?.files?.length)
      return;
    const limits = { accept: "image/*", max_size: this.max_size() };
    for (let i = 0; i < element.files.length; i++) {
      if (checkFile(element.files[i], limits))
        this._uploadFile(element.files[i]);
    }
    const input2 = this._file_input()?.nativeElement;
    if (input2)
      input2.value = "";
  }
  setValue(value) {
    const list = value || [];
    this.list.set(list);
    if (this._onChange)
      this._onChange(list);
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.list.set(value || []);
  }
  /** Start an upload and show its progress until it completes or fails */
  _uploadFile(file) {
    const key = randomString(8);
    this.uploads.update((list) => [...list, { key, file, progress: 0 }]);
    watchUpload(this._uploads, file, this._injector, (details) => {
      if (details.error) {
        notifyError(i18n("FORM.UPLOAD_FAILED", {
          name: file.name,
          error: details.error
        }));
      } else if (details.progress >= 100) {
        this._removeUpload(key);
        this.addImageUrl(details.link);
        return;
      }
      this.uploads.update((list) => list.map((item) => item.key === key ? __spreadProps(__spreadValues({}, item), {
        progress: details.progress,
        error: details.error
      }) : item));
    });
  }
  _removeUpload(key) {
    this.uploads.update((list) => list.filter((_) => _.key !== key));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ImageListFieldComponent_BaseFactory;
      return function ImageListFieldComponent_Factory(__ngFactoryType__) {
        return (\u0275ImageListFieldComponent_BaseFactory || (\u0275ImageListFieldComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ImageListFieldComponent)))(__ngFactoryType__ || _ImageListFieldComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImageListFieldComponent, selectors: [["image-list-field"]], viewQuery: function ImageListFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._list_el, _c02, 5)(ctx._file_input, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { max_size: [1, "max_size"] }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _ImageListFieldComponent)]), \u0275\u0275InheritDefinitionFeature], decls: 20, vars: 20, consts: [["image_list", ""], ["file_input", ""], ["images", "", 1, "relative", "mb-2", "flex", "w-full", "items-center", "space-x-2", "overflow-hidden", "py-2", 3, "resize"], ["image", "", 1, "border-base-200", "hover:border-base-300", "hover:bg-base-200", "relative", "flex", "h-32", "w-36", "shrink-0", "cursor-pointer", "flex-col", "items-center", "justify-center", "rounded-xl", "border-2", "border-dashed"], [1, "text-4xl", "opacity-60"], [1, "px-4", "text-center", "opacity-60"], ["type", "file", "accept", "image/*", "multiple", "", 1, "absolute", "inset-0", "h-32", "w-32", "cursor-pointer", "opacity-0", 3, "dragenter", "dragleave", "drop", "change", "disabled"], ["image", "", 1, "bg-base-200", "relative", "h-32", "w-36", "shrink-0", "overflow-hidden", "rounded-sm", "bg-cover", "bg-center", 3, "transform"], ["upload", "", 1, "border-base-content/10", "bg-base-200", "flex", "h-32", "w-36", "shrink-0", "items-center", "justify-center", "rounded-sm", "border", "bg-cover", "bg-center", 3, "transform", "appTooltip"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "left-0", "-translate-y-1/2", "transform", 3, "disabled"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "right-0", "-translate-y-1/2", "transform", 3, "disabled"], [1, "w-full"], [3, "valueChange", "placeholder", "disabled", "value"], ["image", "", 1, "bg-base-200", "relative", "h-32", "w-36", "shrink-0", "overflow-hidden", "rounded-sm", "bg-cover", "bg-center"], ["auth", "", "alt", "", 1, "pointer-events-none", "absolute", "top-1/2", "left-1/2", "z-10", "-translate-x-1/2", "-translate-y-1/2", "object-contain", 3, "source"], ["overlay", "", 1, "text-base-100", "absolute", "inset-0", "z-20"], ["bg", "", 1, "absolute", "inset-0", "bg-black", "opacity-0"], ["actions", "", 1, "absolute", "top-0", "right-0", "left-0", "flex", "items-center", "justify-center", "space-x-2", "opacity-0"], ["icon", "", 3, "click"], ["icon", "", "type", "button", 3, "click", "disabled"], ["upload", "", 1, "border-base-content/10", "bg-base-200", "flex", "h-32", "w-36", "shrink-0", "items-center", "justify-center", "rounded-sm", "border", "bg-cover", "bg-center", 3, "click", "appTooltip"], [3, "value", "diameter"], [1, "text-error", "text-6xl", 3, "label"], ["overlay", "", 1, "text-base-100", "hover:bg-base-content/50", "absolute", "inset-0", "flex", "items-center", "justify-center"], [1, "text-3xl", "opacity-0"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "left-0", "-translate-y-1/2", "transform", 3, "click", "disabled"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "right-0", "-translate-y-1/2", "transform", 3, "click", "disabled"]], template: function ImageListFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275listener("resize", function ImageListFieldComponent_Template_div_resize_0_listener() {
          return ctx.updateViewSpace();
        }, \u0275\u0275resolveWindow);
        \u0275\u0275elementStart(2, "div", 3)(3, "icon", 4);
        \u0275\u0275text(4, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 5);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "input", 6, 1);
        \u0275\u0275listener("dragenter", function ImageListFieldComponent_Template_input_dragenter_8_listener() {
          return ctx.dragging.set(true);
        })("dragleave", function ImageListFieldComponent_Template_input_dragleave_8_listener() {
          return ctx.dragging.set(false);
        })("drop", function ImageListFieldComponent_Template_input_drop_8_listener() {
          return ctx.dragging.set(false);
        })("change", function ImageListFieldComponent_Template_input_change_8_listener($event) {
          return ctx.uploadImages($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275repeaterCreate(10, ImageListFieldComponent_For_11_Template, 17, 13, "div", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275repeaterCreate(12, ImageListFieldComponent_For_13_Template, 4, 6, "div", 8, _forTrack0);
        \u0275\u0275conditionalCreate(14, ImageListFieldComponent_Conditional_14_Template, 4, 4, "button", 9);
        \u0275\u0275conditionalCreate(15, ImageListFieldComponent_Conditional_15_Template, 4, 4, "button", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "app-form-field", 11)(17, "app-chip-list", 12);
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275pipe(19, "translate");
        \u0275\u0275listener("valueChange", function ImageListFieldComponent_Template_app_chip_list_valueChange_17_listener($event) {
          return ctx.setValue([...$event]);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("transform", "translate(-" + ctx.offset() + "00%)");
        \u0275\u0275classProp("border-primary", ctx.dragging())("bg-base-200", ctx.dragging());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 14, "COMMON.IMAGE_UPLOADS"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.disabled());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.list());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.uploads());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.length() > ctx.view_space() ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.length() > ctx.view_space() ? 15 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(18, 16, "COMMON.IMAGE_ADD_URL"))("disabled", ctx.disabled())("value", ctx.list());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 18, "COMMON.IMAGES"));
      }
    }, dependencies: [
      FormFieldComponent,
      ChipListComponent,
      SpinnerComponent,
      TooltipDirective,
      IconComponent,
      AuthenticatedImageDirective,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  width: 100%;\n}\n[overlay][_ngcontent-%COMP%] {\n  transition: background 200ms;\n}\n[image][_ngcontent-%COMP%]:hover   [actions][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]:focus-within   [actions][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]:hover    > icon[_ngcontent-%COMP%] {\n  opacity: 1 !important;\n}\n[image][_ngcontent-%COMP%]:hover   [bg][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]:focus-within   [bg][_ngcontent-%COMP%] {\n  opacity: 0.4 !important;\n}\n[actions][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]    > icon[_ngcontent-%COMP%] {\n  transition: opacity 200ms;\n}\n[image][_ngcontent-%COMP%] {\n  transition: transform 200ms;\n}\n/*# sourceMappingURL=image-list-field.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImageListFieldComponent, [{
    type: Component,
    args: [{ selector: "image-list-field", template: `
        <div
            images
            #image_list
            class="relative mb-2 flex w-full items-center space-x-2 overflow-hidden py-2"
            (window:resize)="updateViewSpace()"
        >
            <div
                image
                class="border-base-200 hover:border-base-300 hover:bg-base-200 relative flex h-32 w-36 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed"
                [class.border-primary]="dragging()"
                [class.bg-base-200]="dragging()"
                [style.transform]="'translate(-' + offset() + '00%)'"
            >
                <icon class="text-4xl opacity-60">add</icon>
                <p class="px-4 text-center opacity-60">
                    {{ 'COMMON.IMAGE_UPLOADS' | translate }}
                </p>
                <input
                    #file_input
                    type="file"
                    accept="image/*"
                    (dragenter)="dragging.set(true)"
                    (dragleave)="dragging.set(false)"
                    (drop)="dragging.set(false)"
                    multiple
                    class="absolute inset-0 h-32 w-32 cursor-pointer opacity-0"
                    [disabled]="disabled()"
                    (change)="uploadImages($event)"
                />
            </div>
            @for (url of list(); track url; let i = $index) {
                <div
                    image
                    class="bg-base-200 relative h-32 w-36 shrink-0 overflow-hidden rounded-sm bg-cover bg-center"
                    [style.transform]="'translate(-' + offset() + '00%)'"
                >
                    <img
                        auth
                        alt=""
                        [source]="url"
                        class="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 object-contain"
                    />
                    <div overlay class="text-base-100 absolute inset-0 z-20">
                        <div
                            bg
                            class="absolute inset-0 bg-black opacity-0"
                        ></div>
                        <div
                            actions
                            class="absolute top-0 right-0 left-0 flex items-center justify-center space-x-2 opacity-0"
                        >
                            <button
                                icon
                                (click)="copyLink(url)"
                                [attr.aria-label]="
                                    'COMMON.COPY_LINK' | translate
                                "
                            >
                                <icon>link</icon>
                            </button>
                            <button
                                icon
                                (click)="viewImage(url)"
                                [attr.aria-label]="'COMMON.VIEW' | translate"
                            >
                                <icon>visibility</icon>
                            </button>
                            <button
                                icon
                                type="button"
                                [disabled]="disabled()"
                                (click)="removeImage(url)"
                                [attr.aria-label]="'COMMON.REMOVE' | translate"
                            >
                                <icon>close</icon>
                            </button>
                        </div>
                    </div>
                </div>
            }
            @for (item of uploads(); track item.key) {
                <div
                    upload
                    class="border-base-content/10 bg-base-200 flex h-32 w-36 shrink-0 items-center justify-center rounded-sm border bg-cover bg-center"
                    [style.transform]="'translate(-' + offset() + '00%)'"
                    [appTooltip]="item.error"
                    (click)="retryUpload(item)"
                >
                    @if (!item.error) {
                        <app-spinner
                            [value]="item.progress"
                            [diameter]="64"
                        ></app-spinner>
                    }
                    @if (item.error) {
                        <icon class="text-error text-6xl" [label]="item.error"
                            >warning</icon
                        >
                    }
                    @if (item.error) {
                        <div
                            overlay
                            class="text-base-100 hover:bg-base-content/50 absolute inset-0 flex items-center justify-center"
                        >
                            <icon class="text-3xl opacity-0">refresh</icon>
                        </div>
                    }
                </div>
            }
            @if (length() > view_space()) {
                <button
                    icon
                    ripple
                    [disabled]="offset() === 0"
                    class="bg-base-100 absolute top-1/2 left-0 -translate-y-1/2 transform"
                    (click)="previousOffset()"
                    [attr.aria-label]="'COMMON.PREVIOUS' | translate"
                >
                    <icon>chevron_left</icon>
                </button>
            }
            @if (length() > view_space()) {
                <button
                    icon
                    ripple
                    [disabled]="offset() >= length() - view_space()"
                    class="bg-base-100 absolute top-1/2 right-0 -translate-y-1/2 transform"
                    (click)="nextOffset()"
                    [attr.aria-label]="'COMMON.NEXT' | translate"
                >
                    <icon>chevron_right</icon>
                </button>
            }
        </div>
        <app-form-field class="w-full">
            <app-chip-list
                [attr.aria-label]="'COMMON.IMAGES' | translate"
                [placeholder]="'COMMON.IMAGE_ADD_URL' | translate"
                [disabled]="disabled()"
                [value]="list()"
                (valueChange)="setValue([...$event])"
            />
        </app-form-field>
    `, providers: [provideValueAccessor(() => ImageListFieldComponent)], imports: [
      FormFieldComponent,
      ChipListComponent,
      SpinnerComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      AuthenticatedImageDirective
    ], styles: ["/* angular:styles/component:css;cb7bd11156081758b8cc251ecd282740ff7855108866254d55cbf4ed7c590e27;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/image-list-field.component.ts */\n:host {\n  width: 100%;\n}\n[overlay] {\n  transition: background 200ms;\n}\n[image]:hover [actions],\n[image]:focus-within [actions],\n[image]:hover > icon {\n  opacity: 1 !important;\n}\n[image]:hover [bg],\n[image]:focus-within [bg] {\n  opacity: 0.4 !important;\n}\n[actions],\n[image] > icon {\n  transition: opacity 200ms;\n}\n[image] {\n  transition: transform 200ms;\n}\n/*# sourceMappingURL=image-list-field.component.css.map */\n"] }]
  }], null, { max_size: [{ type: Input, args: [{ isSignal: true, alias: "max_size", required: false }] }], _list_el: [{ type: ViewChild, args: ["image_list", { isSignal: true }] }], _file_input: [{ type: ViewChild, args: ["file_input", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImageListFieldComponent, { className: "ImageListFieldComponent", filePath: "libs/form-fields/src/lib/image-list-field.component.ts", lineNumber: 237 });
})();

// libs/form-fields/src/lib/support-ticket-modal.component.ts
function SupportTicketModalComponent_For_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bld_r1 = ctx.$implicit;
    \u0275\u0275property("value", bld_r1.display_name || bld_r1.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bld_r1.display_name || bld_r1.name, " ");
  }
}
function SupportTicketModalComponent_Conditional_38_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    \u0275\u0275property("value", type_r2?.name || type_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r2.name || type_r2, " ");
  }
}
function SupportTicketModalComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 7)(5, "app-select", 3);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275repeaterCreate(7, SupportTicketModalComponent_Conditional_38_For_8_Template, 2, 2, "app-option", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "COMMON.SUPPORT_TYPE"));
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "COMMON.SUPPORT_TYPE"))("formField", ctx_r2.form.issue_type);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.support_request_types());
  }
}
function SupportTicketModalComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.DESCRIPTION_REQUIRED"), " ");
  }
}
function SupportTicketModalComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "image-list-field", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "COMMON.IMAGES"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r2.form.images);
    \u0275\u0275control();
  }
}
var SupportTicketModalComponent = class _SupportTicketModalComponent {
  constructor() {
    this._dialog_ref = inject(DialogRef);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._sanitizer = inject(DomSanitizer);
    this._support_email = this._settings.signal("support_email", "support@place.tech");
    this._support_issue_types = this._settings.signal("support_issue_types", []);
    this._allow_images = this._settings.signal("allow_support_ticket_images", false);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.model = signal(
      {
        name: "",
        email: "",
        location: "",
        description: "",
        issue_type: "",
        images: []
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model, (p) => {
      required(p.name);
      required(p.email);
      email(p.email);
      required(p.description);
    });
    this.desc_error = signal(
      false,
      ...ngDevMode ? [{ debugName: "desc_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.support_email = this._support_email;
    this.support_request_types = this._support_issue_types;
    this.allow_images = this._allow_images;
    this.buildings = this._org.building_list;
  }
  ngOnInit() {
    const user = currentUser();
    if (user) {
      this.model.update((m) => __spreadProps(__spreadValues({}, m), {
        name: user.name,
        email: user.email
      }));
    }
    if (this._org.building) {
      this.model.update((m) => __spreadProps(__spreadValues({}, m), {
        location: this._org.building.display_name || this._org.building.name
      }));
    }
  }
  async submit() {
    this.form().markAsTouched();
    this._updateDescError();
    if (!this.form().valid())
      return;
    const mod = this._org.module("smtp", "Mailer");
    if (!mod)
      return notifyError(i18n("COMMON.SUPPORT_NO_MAILER"));
    this.loading.set(true);
    try {
      const { name, email: email2, location: location2, description, images, issue_type } = this.model();
      const image_urls = images.map((url) => new URL(url, globalThis.location.origin).href);
      const safe_description = this._sanitizer.sanitize(SecurityContext.HTML, description) || "";
      const support_email = this.support_request_types().find((type) => type.name === issue_type)?.email || this.support_email();
      const header = i18n("COMMON.SUPPORT_MAIL_HEADER", {
        issue_type: issue_type ? " - " + issue_type : ""
      });
      await mod.execute("send_mail", [
        support_email,
        header,
        `${name}
${email2}

${location2}

${description.replace(/<[^>]+>/g, "")}

${image_urls.join("\n")}`,
        `<p>${escapeHtml(name)}</p><p>${escapeHtml(email2)}</p><p>${escapeHtml(location2)}</p><p>${safe_description}</p>${image_urls.map(escapeHtml).join("<br>")}`,
        [],
        [],
        [],
        [],
        null,
        `${email2}`
      ]);
      this._dialog_ref.close();
      notifySuccess(i18n("COMMON.SUPPORT_SUCCESS"));
    } catch (error) {
      notifyError(i18n("COMMON.SUPPORT_FAILED", {
        error: error?.message || i18n("FORM.ERROR_UNKNOWN")
      }));
    } finally {
      this.loading.set(false);
    }
  }
  _updateDescError() {
    this.desc_error.set(this.form.description().invalid() && this.form.description().touched());
  }
  static {
    this.\u0275fac = function SupportTicketModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportTicketModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupportTicketModalComponent, selectors: [["support-ticket-modal"]], decls: 52, vars: 47, consts: [[3, "confirm", "heading", "loading", "confirm_text"], [1, "flex", "flex-wrap", "items-center", "sm:space-x-2"], [1, "flex", "flex-1", "flex-col"], [3, "placeholder", "formField"], ["error", ""], ["type", "email", 3, "placeholder", "formField"], [1, "flex", "flex-col"], [1, "w-full"], [3, "value"], [1, ""], [1, "mb-4"], ["error", "", 1, "my-2", "text-xs"], [1, "pt-4"], [1, "mb-2", "text-center", "text-xs", "italic"], [3, "formField"]], template: function SupportTicketModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("confirm", function SupportTicketModalComponent_Template_fullscreen_modal_shell_confirm_0_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(3, "form")(4, "div", 1)(5, "div", 2)(6, "label");
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "app-form-field");
        \u0275\u0275element(12, "input", 3);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(14, "div", 4);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 2)(18, "label");
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275elementStart(21, "span");
        \u0275\u0275text(22, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "app-form-field");
        \u0275\u0275element(24, "input", 5);
        \u0275\u0275pipe(25, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(26, "div", 4);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(29, "div", 6)(30, "label");
        \u0275\u0275text(31);
        \u0275\u0275pipe(32, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "app-form-field", 7)(34, "app-select", 3);
        \u0275\u0275pipe(35, "translate");
        \u0275\u0275repeaterCreate(36, SupportTicketModalComponent_For_37_Template, 2, 2, "app-option", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(38, SupportTicketModalComponent_Conditional_38_Template, 9, 7, "div", 6);
        \u0275\u0275elementStart(39, "div", 9)(40, "label", 10);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "translate");
        \u0275\u0275elementStart(43, "span");
        \u0275\u0275text(44, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(45, "rich-text-input", 3);
        \u0275\u0275pipe(46, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(47, SupportTicketModalComponent_Conditional_47_Template, 3, 3, "div", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(48, SupportTicketModalComponent_Conditional_48_Template, 5, 4, "div", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "div", 13);
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 21, "COMMON.CONTROLS_SUPPORT"))("loading", ctx.loading() ? "true" : "")("confirm_text", \u0275\u0275pipeBind1(2, 23, "COMMON.SUBMIT"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 25, "FORM.NAME"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(13, 27, "FORM.NAME"))("formField", ctx.form.name);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 29, "FORM.NAME_REQUIRED"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 31, "FORM.EMAIL"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(25, 33, "FORM.EMAIL"))("formField", ctx.form.email);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 35, "FORM.EMAIL_REQUIRED"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 37, "COMMON.LOCATION"));
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(35, 39, "COMMON.LOCATION"))("formField", ctx.form.location);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.buildings());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.support_request_types().length ? 38 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 41, "COMMON.SUPPORT_DESCRIPTION"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(46, 43, "COMMON.SUPPORT_DESCRIPTION"))("formField", ctx.form.description);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.desc_error() ? 47 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.allow_images() ? 48 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 45, "COMMON.SUPPORT_MSG"), " ");
      }
    }, dependencies: [
      CommonModule,
      FormFieldComponent,
      FormField,
      RichTextInputComponent,
      ImageListFieldComponent,
      SelectComponent,
      OptionComponent,
      FullscreenModalShellComponent,
      TranslatePipe
    ], styles: ["\napp-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=support-ticket-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportTicketModalComponent, [{
    type: Component,
    args: [{ selector: "support-ticket-modal", template: `
        <fullscreen-modal-shell
            [heading]="'COMMON.CONTROLS_SUPPORT' | translate"
            [loading]="loading() ? 'true' : ''"
            [confirm_text]="'COMMON.SUBMIT' | translate"
            (confirm)="submit()"
        >
            <form>
                <div class="flex flex-wrap items-center sm:space-x-2">
                    <div class="flex flex-1 flex-col">
                        <label
                            >{{ 'FORM.NAME' | translate }}<span>*</span></label
                        >
                        <app-form-field>
                            <input
                                [placeholder]="'FORM.NAME' | translate"
                                [formField]="form.name"
                            />
                            <div error>
                                {{ 'FORM.NAME_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex flex-1 flex-col">
                        <label
                            >{{ 'FORM.EMAIL' | translate }}<span>*</span></label
                        >
                        <app-form-field>
                            <input
                                type="email"
                                [placeholder]="'FORM.EMAIL' | translate"
                                [formField]="form.email"
                            />
                            <div error>
                                {{ 'FORM.EMAIL_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="flex flex-col">
                    <label>{{ 'COMMON.LOCATION' | translate }}</label>
                    <app-form-field class="w-full">
                        <app-select
                            [placeholder]="'COMMON.LOCATION' | translate"
                            [formField]="form.location"
                        >
                            @for (bld of buildings(); track bld) {
                                <app-option
                                    [value]="bld.display_name || bld.name"
                                >
                                    {{ bld.display_name || bld.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                @if (support_request_types().length) {
                    <div class="flex flex-col">
                        <label>{{ 'COMMON.SUPPORT_TYPE' | translate }}</label>
                        <app-form-field class="w-full">
                            <app-select
                                [placeholder]="
                                    'COMMON.SUPPORT_TYPE' | translate
                                "
                                [formField]="form.issue_type"
                            >
                                @for (
                                    type of support_request_types();
                                    track type
                                ) {
                                    <app-option [value]="type?.name || type">
                                        {{ type.name || type }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                }
                <div class="">
                    <label class="mb-4">
                        {{ 'COMMON.SUPPORT_DESCRIPTION' | translate }}
                        <span>*</span>
                    </label>
                    <rich-text-input
                        [placeholder]="'COMMON.SUPPORT_DESCRIPTION' | translate"
                        [formField]="form.description"
                    ></rich-text-input>
                    @if (desc_error()) {
                        <div error class="my-2 text-xs">
                            {{ 'COMMON.DESCRIPTION_REQUIRED' | translate }}
                        </div>
                    }
                </div>
                @if (allow_images()) {
                    <div class="pt-4">
                        <label class="mb-4">{{
                            'COMMON.IMAGES' | translate
                        }}</label>
                        <image-list-field
                            [formField]="form.images"
                        ></image-list-field>
                    </div>
                }
            </form>
            <div class="mb-2 text-center text-xs italic">
                {{ 'COMMON.SUPPORT_MSG' | translate }}
            </div>
        </fullscreen-modal-shell>
    `, imports: [
      CommonModule,
      FormFieldComponent,
      FormField,
      RichTextInputComponent,
      ImageListFieldComponent,
      SelectComponent,
      OptionComponent,
      TranslatePipe,
      FullscreenModalShellComponent
    ], styles: ["/* angular:styles/component:css;4e539d73ce64dc567242b126c1c8bdc83ef94e87fe5ea02bf031339e60c46644;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/support-ticket-modal.component.ts */\napp-form-field {\n  width: 100%;\n}\n/*# sourceMappingURL=support-ticket-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupportTicketModalComponent, { className: "SupportTicketModalComponent", filePath: "libs/form-fields/src/lib/support-ticket-modal.component.ts", lineNumber: 164 });
})();

// libs/users/src/lib/wfh-settings-modal.component.ts
function WFHSettingsModalComponent_Conditional_4_Template(rf, ctx) {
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
function WFHSettingsModalComponent_Conditional_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 12);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275listener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_For_3_Template_input_ngModelChange_4_listener($event) {
      const day_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.setWeekdayEnabled(day_r2.getDay(), $event);
      return \u0275\u0275resetView($event && ctx_r2.initialiseDay(day_r2.getDay()));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, day_r2, "EEE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.weekdays_enabled()[day_r2.getDay()]);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(5, 6, day_r2, "EEEE"));
    \u0275\u0275control();
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r7 = ctx.$implicit;
    \u0275\u0275property("value", type_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r7.name, " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const \u0275$index_42_r9 = \u0275\u0275nextContext().$index;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addBlock(ctx_r2.settings()[day_r6.getDay()], \u0275$index_42_r9));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "add");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.WORK_BLOCK_ADD"));
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const \u0275$index_42_r9 = \u0275\u0275nextContext().$index;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeBlock(ctx_r2.settings()[day_r6.getDay()], \u0275$index_42_r9));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.WORK_BLOCK_REMOVE"));
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "a-time-field", 18);
    \u0275\u0275listener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template_a_time_field_ngModelChange_1_listener($event) {
      const block_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setStartTime(block_r5, day_r6.getDay(), $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(2, "a-time-field", 18);
    \u0275\u0275listener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template_a_time_field_ngModelChange_2_listener($event) {
      const block_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setEndTime(block_r5, day_r6.getDay(), $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(3, "app-form-field", 19)(4, "app-select", 20);
    \u0275\u0275twoWayListener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template_app_select_ngModelChange_4_listener($event) {
      const block_r5 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(block_r5.location, $event) || (block_r5.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(5, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_For_6_Template, 2, 2, "app-option", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_7_Template, 4, 3, "button", 22);
    \u0275\u0275conditionalCreate(8, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_8_Template, 4, 3, "button", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r5 = ctx.$implicit;
    const \u0275$index_42_r9 = ctx.$index;
    const day_r6 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.timeFrom(block_r5.start_time))("from", ctx_r2.timeFrom((\u0275$index_42_r9 > 0 ? ctx_r2.settings()[day_r6.getDay()].blocks[\u0275$index_42_r9 - 1]?.end_time : 0) || 0))("no_error", true);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.timeFrom(block_r5.end_time))("from", ctx_r2.timeFrom(block_r5.start_time + 0.25))("no_error", true);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", block_r5.location);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.options());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_42_r9 === 0 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_42_r9 !== 0 ? 8 : -1);
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15);
    \u0275\u0275repeaterCreate(2, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template, 9, 9, "div", 16, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3", 17);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.settings()[day_r6.getDay()].blocks);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 1, day_r6, "EEEE"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_Template, 7, 4, "div", 14);
  }
  if (rf & 2) {
    const day_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.weekdays_enabled()[day_r6.getDay()] ? 0 : -1);
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(3, "h3", 13);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.days);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.WORK_HOURS"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "img", 26);
    \u0275\u0275elementStart(2, "p", 27);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "COMMON.WORK_SETTINGS_EMPTY"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3)(1, "div", 6);
    \u0275\u0275repeaterCreate(2, WFHSettingsModalComponent_Conditional_5_For_3_Template, 6, 9, "div", 7, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(4, "h3", 8);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, WFHSettingsModalComponent_Conditional_5_Conditional_7_Template, 6, 3, "div", 9)(8, WFHSettingsModalComponent_Conditional_5_Conditional_8_Template, 5, 3, "div", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.days);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "COMMON.WORK_DAYS"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.has_working_days() ? 7 : 8);
  }
}
function WFHSettingsModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "app-spinner", 28);
    \u0275\u0275elementStart(2, "p", 27);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.WORK_SETTINGS_SAVE"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 5)(1, "button", 29);
    \u0275\u0275listener("click", function WFHSettingsModalComponent_Conditional_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveChanges());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "COMMON.SAVE"), " ");
  }
}
var WFHSettingsModalComponent = class _WFHSettingsModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.options = signal(
      [],
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.option = signal(
      "",
      ...ngDevMode ? [{ debugName: "option" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings = signal(
      [],
      ...ngDevMode ? [{ debugName: "settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.weekdays_enabled = signal(
      {},
      ...ngDevMode ? [{ debugName: "weekdays_enabled" }] : (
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
    this.days = new Array(7).fill(0).map((_, idx) => addDays(startOfWeek(addDays(Date.now(), 30)), idx));
    this.has_working_days = computed(
      () => {
        const weekdays_enabled = this.weekdays_enabled();
        return Object.keys(weekdays_enabled).some((day) => weekdays_enabled[day]);
      },
      ...ngDevMode ? [{ debugName: "has_working_days" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.now = computed(
      () => startOfMinute(Date.now()).getTime(),
      ...ngDevMode ? [{ debugName: "now" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    const user = currentUser();
    const prefs = this._data?.local ? this._data.preferences : user.work_preferences;
    const settings = [];
    const weekdays_enabled = {};
    for (const pref of prefs || []) {
      if (!pref)
        continue;
      const blocks = (pref.blocks || []).map((block) => __spreadValues({}, block));
      settings[pref.day_of_week] = __spreadProps(__spreadValues({}, pref), { blocks });
      if (blocks.length)
        weekdays_enabled[pref.day_of_week] = true;
    }
    this.settings.set(settings);
    this.weekdays_enabled.set(weekdays_enabled);
    const options = [
      { id: "wfo", name: i18n("COMMON.WORK_OFFICE"), icon: "business" },
      { id: "wfh", name: i18n("COMMON.WORK_HOME"), icon: "home" },
      { id: "aol", name: i18n("COMMON.WORK_LEAVE"), icon: "event_busy" }
    ];
    this.options.set(options);
    this.option.set(options[0].id);
  }
  timeFrom(hours) {
    return startOfMinute(set(addDays(/* @__PURE__ */ new Date(), 1), {
      hours: Math.floor(hours),
      minutes: hours * 60 % 60
    })).getTime();
  }
  fromTime(time) {
    const date = new Date(time);
    return date.getHours() + date.getMinutes() / 60;
  }
  initialiseDay(day) {
    const settings = this.settings();
    if (!settings[day])
      settings[day] = { day_of_week: day, blocks: [] };
    if (!settings[day].blocks)
      settings[day].blocks = [];
    if (settings[day].blocks.length === 0) {
      this.addBlock(settings[day], 0);
    }
    this.settings.set([...settings]);
  }
  addBlock(pref, index) {
    pref.blocks.splice(index + 1, 0, {
      start_time: 9,
      end_time: 17,
      location: "wfo"
    });
    this.cleanupBlocks(pref);
    this.settings.update((settings) => [...settings]);
  }
  removeBlock(pref, index) {
    if (pref.blocks.length <= 1)
      return;
    pref.blocks.splice(index, 1);
    this.settings.update((settings) => [...settings]);
  }
  setEndTime(block, day, time) {
    setTimeout(() => {
      block.end_time = this.fromTime(time);
      this.cleanupBlocks(this.settings()[day]);
      this.settings.update((settings) => [...settings]);
    }, 50);
  }
  setStartTime(block, day, time) {
    setTimeout(() => {
      block.start_time = this.fromTime(time);
      this.cleanupBlocks(this.settings()[day]);
      this.settings.update((settings) => [...settings]);
    }, 50);
  }
  cleanupBlocks(pref) {
    if (!pref?.blocks?.length)
      return;
    for (let i = 0; i < pref.blocks.length; i++) {
      const block = pref.blocks[i];
      if (i > 0) {
        if (block.start_time < pref.blocks[i - 1].end_time) {
          block.start_time = pref.blocks[i - 1].end_time;
        }
      }
      if (block.end_time <= block.start_time) {
        block.end_time = block.start_time + 1;
      }
    }
  }
  async saveChanges(close = true) {
    this.loading.set(true);
    this._dialog_ref.disableClose = true;
    const new_settings = new Array(7).fill(0).map((_, idx) => ({ day_of_week: idx, blocks: [] }));
    for (const day of this.days) {
      const day_of_week = day.getDay();
      if (this.weekdays_enabled()[day_of_week]) {
        new_settings[day_of_week] = {
          day_of_week,
          blocks: this.settings()[day_of_week].blocks
        };
      }
    }
    if (!this._data?.local) {
      try {
        const user = await users_exports.current().then(orThrow);
        await users_exports.update({
          id: user.id,
          body: {
            groups: user.groups.filter((_) => !_.startsWith("placeos_")),
            work_preferences: new_settings.map((pref) => ({
              day_of_week: pref.day_of_week,
              blocks: pref.blocks.map(({ start_time, end_time, location: location2 }) => ({
                start_time,
                end_time,
                location: location2
              }))
            }))
          }
        }).then(orThrow);
      } catch (error) {
        notifyError("Unable to save user work preferences.");
        throw error;
      } finally {
        this.loading.set(false);
        this._dialog_ref.disableClose = false;
      }
    } else {
      this.loading.set(false);
      this._dialog_ref.disableClose = false;
    }
    if (close) {
      if (!this._data?.local)
        reloadUserData();
      this._dialog_ref.close(new_settings);
    }
  }
  setWeekdayEnabled(day, enabled) {
    this.weekdays_enabled.update((current) => __spreadProps(__spreadValues({}, current), {
      [day]: enabled
    }));
  }
  static {
    this.\u0275fac = function WFHSettingsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WFHSettingsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WFHSettingsModalComponent, selectors: [["wfh-settings-modal"]], decls: 8, vars: 6, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], [1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", "", 1, "bg-base-200"], [1, "relative", "flex", "max-h-[calc(100vh-9rem)]", "w-160", "max-w-full", "flex-col", "space-y-2", "overflow-x-hidden", "overflow-y-auto", "rounded-sm", "px-2", "py-4", "sm:max-h-[65vh]", "sm:p-4"], ["loading", "", 1, "bg-base-100", "relative", "flex", "h-72", "w-[24rem]", "flex-col", "items-center", "justify-center", "space-y-2", "overflow-hidden", "rounded-sm", "text-center"], [1, "border-base-200", "flex", "justify-end", "border-t", "px-4", "py-2"], [1, "border-base-300", "relative", "mb-4", "flex", "w-full", "items-center", "justify-between", "space-x-2", "rounded-sm", "border", "p-2"], [1, "flex", "flex-1", "flex-col", "items-center", "pt-2"], [1, "bg-base-100", "absolute", "top-0", "left-2", "-translate-y-1/2", "px-2"], [1, "border-base-300", "relative", "flex", "w-full", "flex-col", "items-center", "justify-between", "space-y-4", "rounded-sm", "border", "px-2", "pt-6", "pb-4", "sm:px-4"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-4", "px-8", "py-16"], [1, "text-xs", "font-bold", "uppercase"], ["type", "checkbox", 1, "my-3", 3, "ngModelChange", "ngModel"], [1, "bg-base-100", "absolute", "top-0", "left-2", "m-0!", "-translate-y-1/2", "px-2"], [1, "border-base-200", "relative", "flex", "w-full", "items-center", "justify-between", "space-x-2", "rounded-sm", "border", "p-2"], [1, "w-1/2", "flex-1", "space-y-2", "pt-2"], [1, "flex", "items-center", "space-x-2"], [1, "border-base-200", "bg-base-100", "bg-opacity-50", "absolute", "top-0", "left-2", "-translate-y-1/2", "rounded-sm", "border", "px-2", "text-sm", "font-medium"], [1, "w-1/4", "flex-1", 3, "ngModelChange", "ngModel", "from", "no_error"], [1, "no-subscript", "w-1/4", "flex-1"], [3, "ngModelChange", "ngModel"], [3, "value"], ["icon", "", "ripple", "", 1, "border-base-400", "h-12", "w-12", "rounded-sm", "border"], ["icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border"], ["icon", "", "ripple", "", 1, "border-base-400", "h-12", "w-12", "rounded-sm", "border", 3, "click"], ["icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border", 3, "click"], ["src", "assets/icons/no-results.svg", 1, "m-auto"], [1, "opacity-30"], [3, "diameter"], ["btn", "", "ripple", "", 1, "w-48", 3, "click"]], template: function WFHSettingsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, WFHSettingsModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, WFHSettingsModalComponent_Conditional_5_Template, 9, 4, "main", 3)(6, WFHSettingsModalComponent_Conditional_6_Template, 5, 4, "div", 4);
        \u0275\u0275conditionalCreate(7, WFHSettingsModalComponent_Conditional_7_Template, 4, 3, "footer", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "COMMON.WORK_LOCATION_SETTINGS"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 5 : 6);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 7 : -1);
      }
    }, dependencies: [
      CommonModule,
      DialogCloseDirective,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      TimeFieldComponent,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      IconComponent,
      SpinnerComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WFHSettingsModalComponent, [{
    type: Component,
    args: [{ selector: `wfh-settings-modal`, template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'COMMON.WORK_LOCATION_SETTINGS' | translate }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                    class="bg-base-200"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main
                class="relative flex max-h-[calc(100vh-9rem)] w-160 max-w-full flex-col space-y-2 overflow-x-hidden overflow-y-auto rounded-sm px-2 py-4 sm:max-h-[65vh] sm:p-4"
            >
                <div
                    class="border-base-300 relative mb-4 flex w-full items-center justify-between space-x-2 rounded-sm border p-2"
                >
                    @for (day of days; track day) {
                        <div class="flex flex-1 flex-col items-center pt-2">
                            <div class="text-xs font-bold uppercase">
                                {{ day | date: 'EEE' }}
                            </div>
                            <input
                                type="checkbox"
                                class="my-3"
                                [attr.aria-label]="day | date: 'EEEE'"
                                [ngModel]="weekdays_enabled()[day.getDay()]"
                                (ngModelChange)="
                                    setWeekdayEnabled(day.getDay(), $event);
                                    $event && initialiseDay(day.getDay())
                                "
                            />
                        </div>
                    }
                    <h3
                        class="bg-base-100 absolute top-0 left-2 -translate-y-1/2 px-2"
                    >
                        {{ 'COMMON.WORK_DAYS' | translate }}
                    </h3>
                </div>
                @if (has_working_days()) {
                    <div
                        class="border-base-300 relative flex w-full flex-col items-center justify-between space-y-4 rounded-sm border px-2 pt-6 pb-4 sm:px-4"
                    >
                        @for (day of days; track day) {
                            @if (weekdays_enabled()[day.getDay()]) {
                                <div
                                    class="border-base-200 relative flex w-full items-center justify-between space-x-2 rounded-sm border p-2"
                                >
                                    <div class="w-1/2 flex-1 space-y-2 pt-2">
                                        @for (
                                            block of settings()[day.getDay()]
                                                .blocks;
                                            track block;
                                            let i = $index
                                        ) {
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <a-time-field
                                                    [ngModel]="
                                                        timeFrom(
                                                            block.start_time
                                                        )
                                                    "
                                                    (ngModelChange)="
                                                        setStartTime(
                                                            block,
                                                            day.getDay(),
                                                            $event
                                                        )
                                                    "
                                                    [from]="
                                                        timeFrom(
                                                            (i > 0
                                                                ? settings()[
                                                                      day.getDay()
                                                                  ].blocks[
                                                                      i - 1
                                                                  ]?.end_time
                                                                : 0) || 0
                                                        )
                                                    "
                                                    [no_error]="true"
                                                    class="w-1/4 flex-1"
                                                ></a-time-field>
                                                <a-time-field
                                                    [ngModel]="
                                                        timeFrom(block.end_time)
                                                    "
                                                    (ngModelChange)="
                                                        setEndTime(
                                                            block,
                                                            day.getDay(),
                                                            $event
                                                        )
                                                    "
                                                    [from]="
                                                        timeFrom(
                                                            block.start_time +
                                                                0.25
                                                        )
                                                    "
                                                    [no_error]="true"
                                                    class="w-1/4 flex-1"
                                                ></a-time-field>
                                                <app-form-field
                                                    class="no-subscript w-1/4 flex-1"
                                                >
                                                    <app-select
                                                        [(ngModel)]="
                                                            block.location
                                                        "
                                                    >
                                                        @for (
                                                            type of options();
                                                            track type
                                                        ) {
                                                            <app-option
                                                                [value]="
                                                                    type.id
                                                                "
                                                            >
                                                                {{ type.name }}
                                                            </app-option>
                                                        }
                                                    </app-select>
                                                </app-form-field>
                                                @if (i === 0) {
                                                    <button
                                                        [attr.aria-label]="
                                                            'COMMON.WORK_BLOCK_ADD'
                                                                | translate
                                                        "
                                                        icon
                                                        ripple
                                                        (click)="
                                                            addBlock(
                                                                settings()[
                                                                    day.getDay()
                                                                ],
                                                                i
                                                            )
                                                        "
                                                        class="border-base-400 h-12 w-12 rounded-sm border"
                                                    >
                                                        <icon>add</icon>
                                                    </button>
                                                }
                                                @if (i !== 0) {
                                                    <button
                                                        [attr.aria-label]="
                                                            'COMMON.WORK_BLOCK_REMOVE'
                                                                | translate
                                                        "
                                                        icon
                                                        ripple
                                                        class="border-error text-error h-12 w-12 rounded-sm border"
                                                        (click)="
                                                            removeBlock(
                                                                settings()[
                                                                    day.getDay()
                                                                ],
                                                                i
                                                            )
                                                        "
                                                    >
                                                        <icon>delete</icon>
                                                    </button>
                                                }
                                            </div>
                                        }
                                    </div>
                                    <h3
                                        class="border-base-200 bg-base-100 bg-opacity-50 absolute top-0 left-2 -translate-y-1/2 rounded-sm border px-2 text-sm font-medium"
                                    >
                                        {{ day | date: 'EEEE' }}
                                    </h3>
                                </div>
                            }
                        }
                        <h3
                            class="bg-base-100 absolute top-0 left-2 m-0! -translate-y-1/2 px-2"
                        >
                            {{ 'COMMON.WORK_HOURS' | translate }}
                        </h3>
                    </div>
                } @else {
                    <div
                        class="flex flex-col items-center justify-center space-y-4 px-8 py-16"
                    >
                        <img src="assets/icons/no-results.svg" class="m-auto" />
                        <p class="opacity-30">
                            {{ 'COMMON.WORK_SETTINGS_EMPTY' | translate }}
                        </p>
                    </div>
                }
            </main>
        } @else {
            <div
                loading
                class="bg-base-100 relative flex h-72 w-[24rem] flex-col items-center justify-center space-y-2 overflow-hidden rounded-sm text-center"
            >
                <app-spinner [diameter]="32"></app-spinner>
                <p class="opacity-30">
                    {{ 'COMMON.WORK_SETTINGS_SAVE' | translate }}
                </p>
            </div>
        }
        @if (!loading()) {
            <footer class="border-base-200 flex justify-end border-t px-4 py-2">
                <button btn ripple class="w-48" (click)="saveChanges()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `, imports: [
      CommonModule,
      DialogCloseDirective,
      TranslatePipe,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      TimeFieldComponent,
      FormsModule,
      IconComponent,
      SpinnerComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WFHSettingsModalComponent, { className: "WFHSettingsModalComponent", filePath: "libs/users/src/lib/wfh-settings-modal.component.ts", lineNumber: 269 });
})();

// libs/components/src/lib/accessibility-tooltip.component.ts
function AccessibilityTooltipComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 6);
    \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Conditional_8_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setDarkMode($event));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "icon", 8);
    \u0275\u0275text(3, "mode_night");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.dark_mode())("toggle", true);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "COMMON.DARK_MODE"));
  }
}
function AccessibilityTooltipComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 6);
    \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Conditional_9_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setLocatable($event));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "icon", 8);
    \u0275\u0275text(3, "emergency_share");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.locatable())("toggle", true);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "COMMON.LOCATABLE"));
  }
}
function AccessibilityTooltipComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 10)(4, "span", 11);
    \u0275\u0275text(5, "A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 12);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Conditional_17_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applySetting("font_size", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "span", 2);
    \u0275\u0275text(9, "A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 13);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "COMMON.TEXT_SIZE_MSG"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r1.font_size());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 6, "COMMON.TEXT_SIZE"));
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.font_size(), "px ");
  }
}
var AccessibilityTooltipComponent = class _AccessibilityTooltipComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._data = inject(CustomTooltipData);
    this._settings = inject(SettingsService);
    this.accessible = signal(
      false,
      ...ngDevMode ? [{ debugName: "accessible" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.locatable = signal(
      false,
      ...ngDevMode ? [{ debugName: "locatable" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_locate = settingSignal("allow_locatability_option", true);
    this._allow_dark_mode = this._settings.signal("allow_dark_mode", false);
    this._font_size = this._settings.signal("font_size", 16, true);
    this._accessible = this._settings.signal("accessible", false, true);
    this._theme = this._settings.theme_signal;
    this.dark_mode = computed(
      () => this._theme() === "dark",
      ...ngDevMode ? [{ debugName: "dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_change_dark_mode = computed(
      () => !!this._allow_dark_mode(),
      ...ngDevMode ? [{ debugName: "can_change_dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.font_size = this._font_size;
    this.applySetting = (n, v) => this.timeout("apply_setting", () => {
      this._settings.saveUserSetting(n, v);
      if (n === "accessible") {
        this.accessible.set(v);
      }
    }, 500);
    this.close = () => this._data?.close();
    this.setLocatable = (l) => {
      this._settings.updateLocatable(l);
      this.locatable.set(l);
    };
  }
  async ngOnInit() {
    this.accessible.set(!!this._accessible());
    this.subscription("user", current_user.subscribe((u) => {
      this.locatable.set(u.locatable);
    }));
  }
  setDarkMode(state) {
    const theme = this._theme();
    if (state && theme !== "dark")
      this._settings.setTheme("dark");
    else if (!state && theme === "dark")
      this._settings.setTheme("light");
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275AccessibilityTooltipComponent_BaseFactory;
      return function AccessibilityTooltipComponent_Factory(__ngFactoryType__) {
        return (\u0275AccessibilityTooltipComponent_BaseFactory || (\u0275AccessibilityTooltipComponent_BaseFactory = \u0275\u0275getInheritedFactory(_AccessibilityTooltipComponent)))(__ngFactoryType__ || _AccessibilityTooltipComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessibilityTooltipComponent, selectors: [["accessibility-tooltip"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 18, vars: 11, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "max-h-[65vh]", "w-[20rem]", "flex-col", "overflow-auto", "rounded-sm", "pb-3", "shadow-sm"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-3", "text-left", 3, "click"], [1, "text-2xl"], [1, ""], [1, "space-y-2", "p-2"], [3, "ngModel", "toggle"], [3, "ngModelChange", "ngModel", "toggle"], [1, "flex", "items-center", "space-x-2"], [1, "-ml-2", "text-xl"], [1, "bg-base-200", "px-8", "py-4", "text-center"], [1, "flex", "items-center", "space-x-4", "px-4"], [1, "text-sm"], ["type", "range", "min", "10", "max", "24", "step", "2", 1, "w-1/2", "flex-1", 3, "ngModelChange", "ngModel"], [1, "bg-base-300", "text-base-content", "my-2", "rounded-sm", "px-2", "py-1", "text-base"]], template: function AccessibilityTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function AccessibilityTooltipComponent_Template_button_click_1_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275conditionalCreate(8, AccessibilityTooltipComponent_Conditional_8_Template, 7, 5, "settings-toggle", 5);
        \u0275\u0275conditionalCreate(9, AccessibilityTooltipComponent_Conditional_9_Template, 7, 5, "settings-toggle", 5);
        \u0275\u0275elementStart(10, "settings-toggle", 6);
        \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Template_settings_toggle_ngModelChange_10_listener($event) {
          return ctx.applySetting("accessible", $event);
        });
        \u0275\u0275elementStart(11, "div", 7)(12, "icon", 8);
        \u0275\u0275text(13, "playlist_add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div");
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, AccessibilityTooltipComponent_Conditional_17_Template, 12, 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "COMMON.CONTROLS_ACCESSIBILITY"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.can_change_dark_mode() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.can_locate() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.accessible())("toggle", true);
        \u0275\u0275control();
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 9, "COMMON.TEXT_SIZE"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.accessible() ? 17 : -1);
      }
    }, dependencies: [
      SettingsToggleComponent,
      IconComponent,
      FormsModule,
      DefaultValueAccessor,
      RangeValueAccessor,
      NgControlStatus,
      NgModel,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessibilityTooltipComponent, [{
    type: Component,
    args: [{ selector: "accessibility-tooltip", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex max-h-[65vh] w-[20rem] flex-col overflow-auto rounded-sm pb-3 shadow-sm"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-3 text-left"
                (click)="close()"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="">
                    {{ 'COMMON.CONTROLS_ACCESSIBILITY' | translate }}
                </div>
            </button>
            <div class="space-y-2 p-2">
                @if (can_change_dark_mode()) {
                    <settings-toggle
                        [ngModel]="dark_mode()"
                        (ngModelChange)="setDarkMode($event)"
                        [toggle]="true"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="-ml-2 text-xl">mode_night</icon>
                            <div>{{ 'COMMON.DARK_MODE' | translate }}</div>
                        </div>
                    </settings-toggle>
                }
                @if (can_locate()) {
                    <settings-toggle
                        [ngModel]="locatable()"
                        (ngModelChange)="setLocatable($event)"
                        [toggle]="true"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="-ml-2 text-xl">emergency_share</icon>
                            <div>{{ 'COMMON.LOCATABLE' | translate }}</div>
                        </div>
                    </settings-toggle>
                }
                <settings-toggle
                    [ngModel]="accessible()"
                    (ngModelChange)="applySetting('accessible', $event)"
                    [toggle]="true"
                >
                    <div class="flex items-center space-x-2">
                        <icon class="-ml-2 text-xl">playlist_add</icon>
                        <div>{{ 'COMMON.TEXT_SIZE' | translate }}</div>
                    </div>
                </settings-toggle>
            </div>
            @if (accessible()) {
                <div class="bg-base-200 px-8 py-4 text-center">
                    {{ 'COMMON.TEXT_SIZE_MSG' | translate }}
                </div>
                <div class="flex items-center space-x-4 px-4">
                    <span class="text-sm">A</span>
                    <input
                        type="range"
                        class="w-1/2 flex-1"
                        min="10"
                        max="24"
                        step="2"
                        [attr.aria-label]="'COMMON.TEXT_SIZE' | translate"
                        [ngModel]="font_size()"
                        (ngModelChange)="applySetting('font_size', $event)"
                    />
                    <span class="text-2xl">A</span>
                    <span
                        class="bg-base-300 text-base-content my-2 rounded-sm px-2 py-1 text-base"
                    >
                        {{ font_size() }}px
                    </span>
                </div>
            }
        </div>
    `, imports: [
      SettingsToggleComponent,
      IconComponent,
      TranslatePipe,
      FormsModule
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessibilityTooltipComponent, { className: "AccessibilityTooltipComponent", filePath: "libs/components/src/lib/accessibility-tooltip.component.ts", lineNumber: 102 });
})();

// libs/components/src/lib/building-select.component.ts
function BuildingSelectComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 7)(1, "input", 8);
    \u0275\u0275listener("click", function BuildingSelectComponent_For_16_Template_input_click_1_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pick(item_r2.id));
    })("keydown.enter", function BuildingSelectComponent_For_16_Template_input_keydown_enter_1_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pick(item_r2.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", item_r2.id)("checked", item_r2.id === ctx_r2.active()?.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r2.display_name || item_r2.name, " ");
  }
}
var BuildingSelectComponent = class _BuildingSelectComponent {
  constructor() {
    this._data = inject(CustomTooltipData);
    this._org = inject(OrganisationService);
    this.is_region = this._data?.data === "region";
    this.label = this.is_region ? "COMMON.REGION_SELECT" : "COMMON.BUILDING_SELECT";
    this.items = this.is_region ? this._org.region_list : this._org.active_buildings;
    this.active = this.is_region ? this._org.active_region : this._org.active_building;
    this.arrow_key = false;
    this.close = () => this._data?.close();
  }
  /** Make the item with the given ID active, then close the tooltip */
  async pick(id) {
    if (this.arrow_key)
      return;
    if (this.is_region) {
      const region = this._org.region_list().find((_) => _.id === id);
      await this._org.setRegion(region);
      this._org.setBuilding(this._org.building, true);
    } else {
      const bld = this._org.active_buildings().find((_) => _.id === id);
      this._org.setBuilding(bld, true);
    }
    this.close();
  }
  static {
    this.\u0275fac = function BuildingSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BuildingSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BuildingSelectComponent, selectors: [["building-select"]], decls: 17, vars: 10, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "max-h-[65vh]", "w-74", "flex-col", "overflow-auto", "rounded-sm", "pb-3", "shadow-sm"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-3", "text-left", 3, "click"], [1, "text-2xl"], [1, "leading-tight"], [1, "text-xs", "opacity-30"], [1, "px-4", "py-2", "text-xs", "opacity-60"], ["role", "radiogroup", 1, "flex", "flex-col", "space-y-2", "px-2", 3, "keydown", "keyup"], [1, "flex", "items-center", "gap-3", "px-2", "py-1"], ["type", "radio", "name", "building-select", 3, "click", "keydown.enter", "value", "checked"]], template: function BuildingSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function BuildingSelectComponent_Template_button_click_1_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3)(5, "div");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 5);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 6);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275listener("keydown", function BuildingSelectComponent_Template_div_keydown_13_listener($event) {
          return ctx.arrow_key = $event.key.startsWith("Arrow");
        })("keyup", function BuildingSelectComponent_Template_div_keyup_13_listener() {
          return ctx.arrow_key = false;
        });
        \u0275\u0275repeaterCreate(15, BuildingSelectComponent_For_16_Template, 3, 3, "label", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", ctx.active()?.display_name || ctx.active()?.name, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, ctx.is_region ? "RESOURCE.REGION" : "RESOURCE.BUILDING"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 6, ctx.label), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 8, ctx.label));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.items());
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BuildingSelectComponent, [{
    type: Component,
    args: [{ selector: "building-select", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex max-h-[65vh] w-74 flex-col overflow-auto rounded-sm pb-3 shadow-sm"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-3 text-left"
                (click)="close()"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="leading-tight">
                    <div>
                        {{ active()?.display_name || active()?.name }}
                    </div>
                    <div class="text-xs opacity-30">
                        {{
                            (is_region
                                ? 'RESOURCE.REGION'
                                : 'RESOURCE.BUILDING'
                            ) | translate
                        }}
                    </div>
                </div>
            </button>
            <div class="px-4 py-2 text-xs opacity-60">
                {{ label | translate }}
            </div>
            <div
                role="radiogroup"
                [attr.aria-label]="label | translate"
                class="flex flex-col space-y-2 px-2"
                (keydown)="arrow_key = $event.key.startsWith('Arrow')"
                (keyup)="arrow_key = false"
            >
                @for (item of items(); track item) {
                    <label class="flex items-center gap-3 px-2 py-1">
                        <input
                            type="radio"
                            name="building-select"
                            [value]="item.id"
                            [checked]="item.id === active()?.id"
                            (click)="pick(item.id)"
                            (keydown.enter)="pick(item.id)"
                        />
                        {{ item.display_name || item.name }}
                    </label>
                }
            </div>
        </div>
    `, imports: [IconComponent, TranslatePipe] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BuildingSelectComponent, { className: "BuildingSelectComponent", filePath: "libs/components/src/lib/building-select.component.ts", lineNumber: 69 });
})();

// libs/components/src/lib/changelog-modal.component.ts
function ChangelogModalComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("innerHTML", ctx_r0.changelog(), \u0275\u0275sanitizeHtml);
  }
}
function ChangelogModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "icon", 3);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275text(4, "No changelog");
    \u0275\u0275elementEnd()();
  }
}
var ChangelogModalComponent = class _ChangelogModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.changelog = computed(
      () => marked(this._data.changelog || "", { async: false }),
      ...ngDevMode ? [{ debugName: "changelog" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ChangelogModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangelogModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChangelogModalComponent, selectors: [["changelog-modal"]], decls: 3, vars: 3, consts: [[3, "heading", "hide_confirm"], [1, "markdown", 3, "innerHTML"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-2"], [1, "text-3xl"], [1, "text"]], template: function ChangelogModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
        \u0275\u0275conditionalCreate(1, ChangelogModalComponent_Conditional_1_Template, 1, 1, "div", 1)(2, ChangelogModalComponent_Conditional_2_Template, 5, 0, "div", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("heading", "Changelog")("hide_confirm", true);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.changelog() ? 1 : 2);
      }
    }, dependencies: [FullscreenModalShellComponent, IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangelogModalComponent, [{
    type: Component,
    args: [{ selector: "changelog-modal", template: `
        <fullscreen-modal-shell [heading]="'Changelog'" [hide_confirm]="true">
            @if (changelog()) {
                <div class="markdown" [innerHTML]="changelog()"></div>
            } @else {
                <div
                    class="flex flex-col items-center justify-center space-y-2"
                >
                    <icon class="text-3xl">close</icon>
                    <div class="text">No changelog</div>
                </div>
            }
        </fullscreen-modal-shell>
    `, imports: [FullscreenModalShellComponent, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChangelogModalComponent, { className: "ChangelogModalComponent", filePath: "libs/components/src/lib/changelog-modal.component.ts", lineNumber: 31 });
})();

// libs/components/src/lib/changelog.service.ts
var ChangelogService = class _ChangelogService {
  constructor() {
    this._document = inject(DOCUMENT);
    this._dialog = inject(Dialog);
    this._changelog = signal(
      null,
      ...ngDevMode ? [{ debugName: "_changelog" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.available = computed(
      () => this._changelog() !== null,
      ...ngDevMode ? [{ debugName: "available" }] : (
        /* istanbul ignore next */
        []
      )
    );
    void this._load();
  }
  view() {
    const changelog = this._changelog();
    if (changelog === null)
      return;
    this._dialog.open(ChangelogModalComponent, { data: { changelog } });
  }
  async _load() {
    try {
      const url = new URL("CHANGELOG.md", this._document.baseURI);
      const response = await fetch(url);
      if (!response.ok)
        return;
      this._changelog.set(await response.text());
    } catch {
    }
  }
  static {
    this.\u0275fac = function ChangelogService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangelogService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ChangelogService, factory: _ChangelogService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangelogService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// libs/components/src/lib/desk-height-presets.component.ts
function DeskHeightPresetsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.DESK_HEIGHT_NOT_SET"), " ");
  }
}
function DeskHeightPresetsComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function DeskHeightPresetsComponent_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.SAVE"), " ");
  }
}
var DeskHeightPresetsComponent = class _DeskHeightPresetsComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this.show_close = model(
      false,
      ...ngDevMode ? [{ debugName: "show_close" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.close = output();
    this.not_set = signal(
      false,
      ...ngDevMode ? [{ debugName: "not_set" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.desk_sitting_height = signal(
      71,
      ...ngDevMode ? [{ debugName: "desk_sitting_height" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.desk_standing_height = signal(
      101,
      ...ngDevMode ? [{ debugName: "desk_standing_height" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.not_set.set(!this._settings.get("desk_sitting_height") && !this._settings.get("desk_standing_height"));
    this.desk_sitting_height.set(this._settings.get("desk_sitting_height") || 71);
    this.desk_standing_height.set(this._settings.get("desk_standing_height") || 101);
  }
  onClose() {
    this.saveSetting("desk_sitting_height", this.desk_sitting_height());
    this.saveSetting("desk_standing_height", this.desk_standing_height());
    this.close.emit();
  }
  /** Text of a desk height, e.g. `72.0cm` */
  formatLabel(value) {
    return `${value.toFixed(1)}cm`;
  }
  saveSetting(name, value) {
    this._settings.saveUserSetting(name, value);
  }
  static {
    this.\u0275fac = function DeskHeightPresetsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DeskHeightPresetsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeskHeightPresetsComponent, selectors: [["desk-height-presets"]], inputs: { show_close: [1, "show_close"] }, outputs: { show_close: "show_closeChange", close: "close" }, decls: 27, vars: 21, consts: [[1, "bg-base-100", "relative", "w-[20rem]", "rounded-sm", "p-4", "shadow-sm"], [1, "mb-2", "text-lg"], [1, "mb-4", "text-xs", "opacity-60"], [1, "bg-warning", "text-warning-content", "-mx-2", "mb-4", "rounded-sm", "p-2", "text-xs"], [1, "mt-2", "flex", "flex-col"], ["for", "desk-sitting-height"], [1, "flex", "items-center", "space-x-2"], ["type", "range", "min", "60", "max", "80", "step", "0.5", "id", "desk-sitting-height", 1, "flex-1", 3, "ngModelChange", "ngModel"], [1, "w-12", "text-right", "text-sm"], ["for", "desk-standing-height"], [1, "mr-2", "flex", "items-center", "space-x-2"], ["type", "range", "min", "90", "max", "120", "step", "0.5", "id", "desk-standing-height", 1, "flex-1", 3, "ngModelChange", "ngModel"], [1, "mr-2", "w-12", "text-right", "text-sm"], ["btn", "", "ripple", "", 1, "mt-2", "w-full"], ["btn", "", "ripple", "", 1, "mt-2", "w-full", 3, "click"]], template: function DeskHeightPresetsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, DeskHeightPresetsComponent_Conditional_7_Template, 3, 3, "div", 3);
        \u0275\u0275elementStart(8, "div", 2);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 4)(12, "label", 5);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 6)(16, "input", 7);
        \u0275\u0275listener("ngModelChange", function DeskHeightPresetsComponent_Template_input_ngModelChange_16_listener($event) {
          ctx.desk_sitting_height.set($event);
          return ctx.saveSetting("desk_sitting_height", $event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(17, "div", 8);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "label", 9);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10)(23, "input", 11);
        \u0275\u0275listener("ngModelChange", function DeskHeightPresetsComponent_Template_input_ngModelChange_23_listener($event) {
          ctx.desk_standing_height.set($event);
          return ctx.saveSetting("desk_standing_height", $event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(24, "div", 12);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(26, DeskHeightPresetsComponent_Conditional_26_Template, 3, 3, "button", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 11, "COMMON.DESK_HEIGHT_TITLE"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 13, "COMMON.DESK_HEIGHT_MSG"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.not_set() && ctx.show_close() ? 7 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 15, "COMMON.DESK_HEIGHT_INFO"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 17, "COMMON.DESK_HEIGHT_SITTING"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngModel", ctx.desk_sitting_height());
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.formatLabel(ctx.desk_sitting_height()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 19, "COMMON.DESK_HEIGHT_STANDING"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngModel", ctx.desk_standing_height());
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.formatLabel(ctx.desk_standing_height()), " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_close() ? 26 : -1);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, RangeValueAccessor, NgControlStatus, NgModel, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeskHeightPresetsComponent, [{
    type: Component,
    args: [{ selector: "desk-height-presets", template: `
        <div class="bg-base-100 relative w-[20rem] rounded-sm p-4 shadow-sm">
            <div class="mb-2 text-lg">
                {{ 'COMMON.DESK_HEIGHT_TITLE' | translate }}
            </div>
            <div class="mb-4 text-xs opacity-60">
                {{ 'COMMON.DESK_HEIGHT_MSG' | translate }}
            </div>
            @if (not_set() && show_close()) {
                <div
                    class="bg-warning text-warning-content -mx-2 mb-4 rounded-sm p-2 text-xs"
                >
                    {{ 'COMMON.DESK_HEIGHT_NOT_SET' | translate }}
                </div>
            }
            <div class="mb-4 text-xs opacity-60">
                {{ 'COMMON.DESK_HEIGHT_INFO' | translate }}
            </div>
            <div class="mt-2 flex flex-col">
                <label for="desk-sitting-height">{{
                    'COMMON.DESK_HEIGHT_SITTING' | translate
                }}</label>
                <div class="flex items-center space-x-2">
                    <input
                        type="range"
                        min="60"
                        max="80"
                        step="0.5"
                        class="flex-1"
                        id="desk-sitting-height"
                        [ngModel]="desk_sitting_height()"
                        (ngModelChange)="
                            desk_sitting_height.set($event);
                            saveSetting('desk_sitting_height', $event)
                        "
                    />
                    <div class="w-12 text-right text-sm">
                        {{ formatLabel(desk_sitting_height()) }}
                    </div>
                </div>
                <label for="desk-standing-height">{{
                    'COMMON.DESK_HEIGHT_STANDING' | translate
                }}</label>
                <div class="mr-2 flex items-center space-x-2">
                    <input
                        type="range"
                        min="90"
                        max="120"
                        step="0.5"
                        class="flex-1"
                        id="desk-standing-height"
                        [ngModel]="desk_standing_height()"
                        (ngModelChange)="
                            desk_standing_height.set($event);
                            saveSetting('desk_standing_height', $event)
                        "
                    />
                    <div class="mr-2 w-12 text-right text-sm">
                        {{ formatLabel(desk_standing_height()) }}
                    </div>
                </div>
            </div>
            @if (show_close()) {
                <button btn ripple (click)="onClose()" class="mt-2 w-full">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            }
        </div>
    `, imports: [TranslatePipe, FormsModule] }]
  }], null, { show_close: [{ type: Input, args: [{ isSignal: true, alias: "show_close", required: false }] }, { type: Output, args: ["show_closeChange"] }], close: [{ type: Output, args: ["close"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeskHeightPresetsComponent, { className: "DeskHeightPresetsComponent", filePath: "libs/components/src/lib/desk-height-presets.component.ts", lineNumber: 87 });
})();

// libs/components/src/lib/help-tooltip.component.ts
function HelpTooltipComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4)(1, "div", 5);
    \u0275\u0275element(2, "icon", 6);
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const tile_r1 = ctx.$implicit;
    \u0275\u0275property("href", tile_r1.link, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("icon", tile_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tile_r1.name);
  }
}
var HelpTooltipComponent = class _HelpTooltipComponent {
  constructor() {
    this._data = inject(CustomTooltipData);
    this._settings = inject(SettingsService);
    this._tiles = this._settings.signal("help", []);
    this.close = () => {
      this._data?.close();
    };
  }
  /** Tiles to display on the help page */
  get tiles() {
    return this._tiles();
  }
  static {
    this.\u0275fac = function HelpTooltipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HelpTooltipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HelpTooltipComponent, selectors: [["help-tooltip"]], decls: 9, vars: 3, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "w-74", "flex-col", "rounded-sm", "shadow-sm", 3, "click"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-4", "text-left"], [1, "text-2xl"], [1, ""], ["ripple", "", "target", "_blank", "rel", "noopener noreferrer", 1, "w-full", "p-2", "text-left", 3, "href"], [1, "hover:bg-base-200", "flex", "w-full", "items-center", "space-x-2", "rounded-sm", "p-2"], [1, "text-xl", 3, "icon"]], template: function HelpTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function HelpTooltipComponent_Template_div_click_0_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(1, "button", 1)(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275repeaterCreate(7, HelpTooltipComponent_For_8_Template, 5, 3, "a", 4, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 1, "COMMON.CONTROLS_HELP"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.tiles);
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HelpTooltipComponent, [{
    type: Component,
    args: [{ selector: "help-tooltip", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex w-74 flex-col rounded-sm shadow-sm"
            (click)="close()"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-4 text-left"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="">{{ 'COMMON.CONTROLS_HELP' | translate }}</div>
            </button>
            @for (tile of tiles; track tile) {
                <a
                    ripple
                    class="w-full p-2 text-left"
                    target="_blank"
                    rel="noopener noreferrer"
                    [href]="tile.link"
                >
                    <div
                        class="hover:bg-base-200 flex w-full items-center space-x-2 rounded-sm p-2"
                    >
                        <icon class="text-xl" [icon]="tile.icon"></icon>
                        <div>{{ tile.name }}</div>
                    </div>
                </a>
            }
        </div>
    `, imports: [TranslatePipe, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HelpTooltipComponent, { className: "HelpTooltipComponent", filePath: "libs/components/src/lib/help-tooltip.component.ts", lineNumber: 44 });
})();

// libs/components/src/lib/language-tooltip.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function LanguageSelectComponent_For_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lang_r2.local, " ");
  }
}
function LanguageSelectComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function LanguageSelectComponent_For_11_Template_button_click_0_listener() {
      const lang_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setLocale(lang_r2.id));
    });
    \u0275\u0275elementStart(1, "div", 7);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, LanguageSelectComponent_For_11_Conditional_6_Template, 2, 1, "div", 8);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const lang_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("mt-2", \u0275\u0275pipeBind1(2, 8, lang_r2.name) !== lang_r2.local)("border", ctx_r2.active_locale === lang_r2.id)("border-info", ctx_r2.active_locale === lang_r2.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 10, lang_r2.name));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275\u0275pipeBind1(7, 12, lang_r2.name) !== lang_r2.local ? 6 : -1);
  }
}
var LanguageSelectComponent = class _LanguageSelectComponent {
  constructor() {
    this._data = inject(CustomTooltipData);
    this._settings = inject(SettingsService);
    this._locale = inject(LocaleService);
    this._locales = this._settings.signal("locales", []);
    this.setLocale = (code) => {
      this._locale.setLocale(code);
      localStorage.setItem("PLACEOS.locale", code);
      setTimeout(() => location.reload(), 300);
    };
    this.close = () => this._data?.close();
  }
  get active_locale() {
    return this._locale.locale;
  }
  get locales() {
    return this._locales();
  }
  static {
    this.\u0275fac = function LanguageSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LanguageSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LanguageSelectComponent, selectors: [["language-select"]], decls: 12, vars: 6, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "max-h-[65vh]", "w-74", "flex-col", "overflow-auto", "rounded-sm", "pb-3", "shadow-sm", 3, "click"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-3", "text-left"], [1, "text-2xl"], [1, ""], [1, "px-4", "py-2", "text-xs", "opacity-60"], ["ripple", "", 1, "flex", "h-14", "items-center", "justify-between", "space-x-8", "px-2", "text-left"], ["ripple", "", 1, "flex", "h-14", "items-center", "justify-between", "space-x-8", "px-2", "text-left", 3, "click"], [1, "hover:bg-base-200", "flex", "flex-1", "items-center", "justify-between", "rounded-sm", "p-2", "leading-tight"], [1, "bg-base-300", "rounded-sm", "px-2", "py-1", "text-xs", "opacity-60"]], template: function LanguageSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function LanguageSelectComponent_Template_div_click_0_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(1, "button", 1)(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(10, LanguageSelectComponent_For_11_Template, 8, 14, "button", 5, _forTrack02);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "COMMON.LANGUAGE"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, "COMMON.LANGUAGE_SELECT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.locales);
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LanguageSelectComponent, [{
    type: Component,
    args: [{ selector: "language-select", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex max-h-[65vh] w-74 flex-col overflow-auto rounded-sm pb-3 shadow-sm"
            (click)="close()"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-3 text-left"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="">{{ 'COMMON.LANGUAGE' | translate }}</div>
            </button>
            <div class="px-4 py-2 text-xs opacity-60">
                {{ 'COMMON.LANGUAGE_SELECT' | translate }}
            </div>
            @for (lang of locales; track lang.id) {
                <button
                    ripple
                    (click)="setLocale(lang.id)"
                    class="flex h-14 items-center justify-between space-x-8 px-2 text-left"
                >
                    <div
                        class="hover:bg-base-200 flex flex-1 items-center justify-between rounded-sm p-2 leading-tight"
                        [class.mt-2]="(lang.name | translate) !== lang.local"
                        [class.border]="active_locale === lang.id"
                        [class.border-info]="active_locale === lang.id"
                    >
                        <div>{{ lang.name | translate }}</div>
                        @if ((lang.name | translate) !== lang.local) {
                            <div
                                class="bg-base-300 rounded-sm px-2 py-1 text-xs opacity-60"
                            >
                                {{ lang.local }}
                            </div>
                        }
                    </div>
                    <!-- <div class="text-3xl">{{ lang.flag }}</div> -->
                </button>
            }
        </div>
    `, imports: [TranslatePipe, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LanguageSelectComponent, { className: "LanguageSelectComponent", filePath: "libs/components/src/lib/language-tooltip.component.ts", lineNumber: 55 });
})();

// libs/components/src/lib/user-parking-tooltip.component.ts
var UserParkingTooltipComponent = class _UserParkingTooltipComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._tooltip = inject(CustomTooltipData, { optional: true });
    this.plate_number = signal(
      "",
      ...ngDevMode ? [{ debugName: "plate_number" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await firstTruthyValueFrom(this._settings.initialised);
    this.plate_number.set(this._settings.get("plate_number") || "");
  }
  save() {
    this._settings.saveUserSetting("plate_number", this.plate_number());
    notifySuccess(i18n("COMMON.PARKING_SETTINGS_SAVE"));
    this._tooltip?.close();
  }
  static {
    this.\u0275fac = function UserParkingTooltipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserParkingTooltipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserParkingTooltipComponent, selectors: [["user-parking-tooltip"]], decls: 14, vars: 13, consts: [[1, "border-base-300", "bg-base-100", "min-w-[20rem]", "space-y-2", "rounded-md", "border", "p-2"], [1, "border-base-300", "border-b", "text-lg", "font-medium"], [1, "flex", "flex-col"], ["for", "user-parking-plate-number"], [1, "no-subscript"], ["id", "user-parking-plate-number", 3, "ngModelChange", "ngModel", "placeholder"], ["btn", "", "ripple", "", 1, "w-full", 3, "click"]], template: function UserParkingTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2)(5, "label", 3);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "app-form-field", 4)(9, "input", 5);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275twoWayListener("ngModelChange", function UserParkingTooltipComponent_Template_input_ngModelChange_9_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.plate_number, $event) || (ctx.plate_number = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "button", 6);
        \u0275\u0275listener("click", function UserParkingTooltipComponent_Template_button_click_11_listener() {
          return ctx.save();
        });
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "COMMON.CONTROLS_PARKING"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, "BOOKINGS.PARKING_PLATE_NUMBER"));
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.plate_number);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(10, 9, "BOOKINGS.PARKING_PLATE_NUMBER"));
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 11, "COMMON.SAVE"), " ");
      }
    }, dependencies: [FormFieldComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserParkingTooltipComponent, [{
    type: Component,
    args: [{ selector: "user-parking-tooltip", template: `
        <div
            class="border-base-300 bg-base-100 min-w-[20rem] space-y-2 rounded-md border p-2"
        >
            <h3 class="border-base-300 border-b text-lg font-medium">
                {{ 'COMMON.CONTROLS_PARKING' | translate }}
            </h3>
            <div class="flex flex-col">
                <label for="user-parking-plate-number">{{
                    'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                }}</label>
                <app-form-field class="no-subscript">
                    <input
                        id="user-parking-plate-number"
                        [(ngModel)]="plate_number"
                        [placeholder]="
                            'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                        "
                    />
                </app-form-field>
            </div>
            <button btn ripple class="w-full" (click)="save()">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </div>
    `, imports: [FormFieldComponent, TranslatePipe, FormsModule] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserParkingTooltipComponent, { className: "UserParkingTooltipComponent", filePath: "libs/components/src/lib/user-parking-tooltip.component.ts", lineNumber: 44 });
})();

// libs/components/src/lib/work-location-tooltip.component.ts
function WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_For_2_Template_button_click_0_listener() {
      const loc_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const \u0275$index_23_r3 = \u0275\u0275nextContext(2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setLocation(\u0275$index_23_r3, loc_r2.id));
    });
    \u0275\u0275elementStart(1, "div", 19)(2, "icon", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const loc_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(loc_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, loc_r2.name), " ");
  }
}
function WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_For_2_Template, 7, 4, "button", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.locations());
  }
}
function WorkLocationTooltipComponent_Conditional_13_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 15);
  }
}
function WorkLocationTooltipComponent_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "icon", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 12)(5, "button", 13)(6, "div");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(12, "div", 14);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, WorkLocationTooltipComponent_Conditional_13_For_2_Conditional_16_Template, 1, 0, "div", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r5 = ctx.$implicit;
    const \u0275$index_23_r3 = ctx.$index;
    const work_menu_r6 = \u0275\u0275reference(11);
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-30", ctx_r3.now > ctx_r3.timeFrom(block_r5.end_time));
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-base-200", ctx_r3.now < ctx_r3.timeFrom(block_r5.start_time) || ctx_r3.now > ctx_r3.timeFrom(block_r5.end_time))("bg-info", ctx_r3.now >= ctx_r3.timeFrom(block_r5.start_time) && ctx_r3.now <= ctx_r3.timeFrom(block_r5.end_time))("text-info-content", ctx_r3.now >= ctx_r3.timeFrom(block_r5.start_time) && ctx_r3.now <= ctx_r3.timeFrom(block_r5.end_time));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.location_icon(ctx_r3.timeFrom(block_r5.start_time)));
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", work_menu_r6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.location(ctx_r3.timeFrom(block_r5.start_time)), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(14, 14, ctx_r3.timeFrom(block_r5.start_time), "shortTime"), " \u2013 ", \u0275\u0275pipeBind2(15, 17, ctx_r3.timeFrom(block_r5.end_time), "shortTime"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(\u0275$index_23_r3 > 0 ? 16 : -1);
  }
}
function WorkLocationTooltipComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, WorkLocationTooltipComponent_Conditional_13_For_2_Template, 17, 20, "div", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.active_preference?.blocks);
  }
}
function WorkLocationTooltipComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "icon", 21);
    \u0275\u0275text(2, "event_busy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 22);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 2, "COMMON.WORK_LOCATION_EMPTY"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.WORK_LOCATION_EDIT_INFO"), " ");
  }
}
function workOverridesBody(overrides) {
  return Object.fromEntries(Object.entries(overrides).map(([date, { day_of_week, blocks }]) => [
    date,
    {
      day_of_week,
      blocks: blocks.map(({ start_time, end_time, location: location2 }) => ({
        start_time,
        end_time,
        location: location2
      }))
    }
  ]));
}
async function saveTodayWorkLocation(preference, index, location2) {
  const user = currentUser();
  const date = format(Date.now(), "yyyy-MM-dd");
  const new_overrides = __spreadProps(__spreadValues({}, user.work_overrides), {
    [date]: __spreadProps(__spreadValues({}, preference), {
      blocks: [
        ...preference.blocks.slice(0, index),
        __spreadProps(__spreadValues({}, preference.blocks[index]), { location: location2 }),
        ...preference.blocks.slice(index + 1)
      ]
    })
  });
  for (const key in new_overrides) {
    const key_date = parse(key, "yyyy-MM-dd", /* @__PURE__ */ new Date());
    if (!new_overrides[key].blocks.length || isBefore(key_date, addDays(startOfDay(Date.now()), -1))) {
      delete new_overrides[key];
    }
  }
  try {
    await users_exports.update({
      id: user.id,
      body: { work_overrides: workOverridesBody(new_overrides) }
    }).then(orThrow);
  } catch {
    notifyError("Unable to save your work location.");
    return user.work_overrides;
  }
  reloadUserData();
  return new_overrides;
}
var WorkLocationTooltipComponent = class _WorkLocationTooltipComponent {
  constructor() {
    this._dialog = inject(Dialog);
    this._user = userSignal();
    this.locations = signal(
      [],
      ...ngDevMode ? [{ debugName: "locations" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.overrides = signal(
      {},
      ...ngDevMode ? [{ debugName: "overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  get active_preference() {
    const date = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
    if (this.overrides()[date])
      return this.overrides()[date];
    return this.settings()?.find((pref) => pref.day_of_week === (/* @__PURE__ */ new Date()).getDay());
  }
  get now() {
    return startOfMinute(Date.now()).getTime();
  }
  ngOnInit() {
    const user = currentUser();
    this.settings.set(user.work_preferences);
    this.overrides.set(user.work_overrides);
    this.locations.set([
      { id: "wfo", name: i18n("COMMON.WORK_OFFICE"), icon: "business" },
      { id: "wfh", name: i18n("COMMON.WORK_HOME"), icon: "home" },
      { id: "aol", name: i18n("COMMON.WORK_LEAVE"), icon: "event_busy" },
      { id: "sick", name: i18n("COMMON.WORK_SICK"), icon: "sick" }
    ]);
  }
  location_icon(time) {
    return this._user().location_icon(time + 1 * 60 * 1e3);
  }
  location(time) {
    return this._user().location_name_time(time + 1 * 60 * 1e3);
  }
  timeFrom(hours) {
    return startOfMinute(set(/* @__PURE__ */ new Date(), {
      hours: Math.floor(hours),
      minutes: hours * 60 % 60,
      seconds: 0,
      milliseconds: 0
    })).getTime();
  }
  editSettings() {
    this._dialog.open(WFHSettingsModalComponent);
  }
  async setLocation(index, location2) {
    this.overrides.set(await saveTodayWorkLocation(this.active_preference, index, location2));
  }
  static {
    this.\u0275fac = function WorkLocationTooltipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WorkLocationTooltipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WorkLocationTooltipComponent, selectors: [["work-location-tooltip"]], decls: 15, vars: 14, consts: [["work_menu", ""], [1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "w-74", "flex-col", "overflow-hidden", "rounded-sm", "shadow-sm"], [1, "flex", "items-center", "justify-between", "px-2"], [1, "px-2", "py-4", "font-medium"], ["icon", "", "ripple", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], [1, "px-4", "text-sm", "font-medium"], [1, "pb-2"], [1, "flex", "w-full", "flex-col", "items-center", "justify-center", "space-y-2", "p-8", "opacity-30"], [1, "relative", "flex", "items-center", "px-4", "py-2", 3, "opacity-30"], [1, "relative", "flex", "items-center", "px-4", "py-2"], [1, "bg-base-200", "z-20", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full"], [1, "text-2xl"], [1, "ml-2", "flex-1"], ["ripple", "", 1, "hover:bg-base-200", "flex", "items-center", "space-x-2", "rounded-sm", "px-2", "py-1", "font-medium", 3, "cdkMenuTriggerFor"], [1, "px-2", "text-xs", "opacity-60"], [1, "border-base-200", "absolute", "-top-2", "left-7", "h-4", "w-0", "-translate-x-px", "border-l-2", "border-dashed"], ["cdkMenu", ""], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "pr-8"], [1, "text-6xl"], [1, "text-center", "text-sm"]], template: function WorkLocationTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h3", 3);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 4);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275listener("click", function WorkLocationTooltipComponent_Template_button_click_5_listener() {
          return ctx.editSettings();
        });
        \u0275\u0275elementStart(8, "icon");
        \u0275\u0275text(9, "edit_note");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "h3", 5);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(13, WorkLocationTooltipComponent_Conditional_13_Template, 3, 0, "div", 6)(14, WorkLocationTooltipComponent_Conditional_14_Template, 9, 6, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "COMMON.WORK_LOCATION"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 7, "COMMON.WORK_LOCATION_EDIT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 9, "COMMON.WORK_LOCATION_EDIT"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 11, ctx.now, "fullDate"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.active_preference?.blocks?.length ? 13 : 14);
      }
    }, dependencies: [
      CommonModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      IconComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkLocationTooltipComponent, [{
    type: Component,
    args: [{ selector: "work-location-tooltip", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex w-74 flex-col overflow-hidden rounded-sm shadow-sm"
        >
            <div class="flex items-center justify-between px-2">
                <h3 class="px-2 py-4 font-medium">
                    {{ 'COMMON.WORK_LOCATION' | translate }}
                </h3>
                <button
                    [attr.aria-label]="'COMMON.WORK_LOCATION_EDIT' | translate"
                    icon
                    ripple
                    [appTooltip]="'COMMON.WORK_LOCATION_EDIT' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="editSettings()"
                >
                    <icon>edit_note</icon>
                </button>
            </div>
            <h3 class="px-4 text-sm font-medium">
                {{ now | date: 'fullDate' }}
            </h3>
            @if (active_preference?.blocks?.length) {
                <div class="pb-2">
                    @for (
                        block of active_preference?.blocks;
                        track block;
                        let i = $index
                    ) {
                        <div
                            class="relative flex items-center px-4 py-2"
                            [class.opacity-30]="now > timeFrom(block.end_time)"
                        >
                            <div
                                class="bg-base-200 z-20 flex h-10 w-10 items-center justify-center rounded-full"
                                [class.bg-base-200]="
                                    now < timeFrom(block.start_time) ||
                                    now > timeFrom(block.end_time)
                                "
                                [class.bg-info]="
                                    now >= timeFrom(block.start_time) &&
                                    now <= timeFrom(block.end_time)
                                "
                                [class.text-info-content]="
                                    now >= timeFrom(block.start_time) &&
                                    now <= timeFrom(block.end_time)
                                "
                            >
                                <icon class="text-2xl">{{
                                    location_icon(timeFrom(block.start_time))
                                }}</icon>
                            </div>
                            <div class="ml-2 flex-1">
                                <button
                                    ripple
                                    class="hover:bg-base-200 flex items-center space-x-2 rounded-sm px-2 py-1 font-medium"
                                    [cdkMenuTriggerFor]="work_menu"
                                >
                                    <div>
                                        {{
                                            location(timeFrom(block.start_time))
                                        }}
                                    </div>
                                    <icon>expand_more</icon>
                                </button>
                                <ng-template #work_menu
                                    ><div cdkMenu>
                                        @for (loc of locations(); track loc) {
                                            <button
                                                cdkMenuItem
                                                (click)="setLocation(i, loc.id)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl">{{
                                                        loc.icon
                                                    }}</icon>
                                                    <div class="pr-8">
                                                        {{
                                                            loc.name | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                        }
                                    </div></ng-template
                                >
                                <div class="px-2 text-xs opacity-60">
                                    {{
                                        timeFrom(block.start_time)
                                            | date: 'shortTime'
                                    }}
                                    &ndash;
                                    {{
                                        timeFrom(block.end_time)
                                            | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                            @if (i > 0) {
                                <div
                                    class="border-base-200 absolute -top-2 left-7 h-4 w-0 -translate-x-px border-l-2 border-dashed"
                                ></div>
                            }
                        </div>
                    }
                </div>
            } @else {
                <div
                    class="flex w-full flex-col items-center justify-center space-y-2 p-8 opacity-30"
                >
                    <icon class="text-6xl">event_busy</icon>
                    <p class="text-center text-sm">
                        {{ 'COMMON.WORK_LOCATION_EMPTY' | translate }}
                    </p>
                    <p class="text-center text-sm">
                        {{ 'COMMON.WORK_LOCATION_EDIT_INFO' | translate }}
                    </p>
                </div>
            }
        </div>
    `, imports: [
      CommonModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      TranslatePipe,
      IconComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WorkLocationTooltipComponent, { className: "WorkLocationTooltipComponent", filePath: "libs/components/src/lib/work-location-tooltip.component.ts", lineNumber: 231 });
})();

// libs/components/src/lib/user-controls.component.ts
function UserControlsComponent_Conditional_7_ng_template_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_7_ng_template_14_For_2_Template_button_click_0_listener() {
      const loc_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setLocation(loc_r2.id));
    });
    \u0275\u0275elementStart(1, "div", 31)(2, "icon", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 32);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const loc_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(loc_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, loc_r2.name), " ");
  }
}
function UserControlsComponent_Conditional_7_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275repeaterCreate(1, UserControlsComponent_Conditional_7_ng_template_14_For_2_Template, 7, 4, "button", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.pref_locations());
  }
}
function UserControlsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "h3", 20);
    \u0275\u0275text(2, " Today's Work Location ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21)(4, "div", 22)(5, "div", 23)(6, "icon", 24);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 25)(9, "button", 26)(10, "div");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "icon");
    \u0275\u0275text(13, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, UserControlsComponent_Conditional_7_ng_template_14_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(16, "div", 27);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const work_menu_r4 = \u0275\u0275reference(15);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.location_icon(ctx_r2.timeFrom(ctx_r2.active_block().start_time)));
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", work_menu_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.location(ctx_r2.timeFrom(ctx_r2.active_block().start_time)), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(18, 5, ctx_r2.timeFrom(ctx_r2.active_block().start_time), "shortTime"), " \u2013 ", \u0275\u0275pipeBind2(19, 8, ctx_r2.timeFrom(ctx_r2.active_block().end_time), "shortTime"), " ");
  }
}
function UserControlsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "layers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon", 36);
    \u0275\u0275text(9, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.building_select);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r2.region()?.display_name || ctx_r2.region()?.name, " ");
  }
}
function UserControlsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "business");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon", 36);
    \u0275\u0275text(9, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.building_select);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r2.building()?.display_name || ctx_r2.building()?.name, " ");
  }
}
function UserControlsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "help");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.help_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 2, "COMMON.CONTROLS_HELP"), " ");
  }
}
function UserControlsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "share_location");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.work_location_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 2, "COMMON.WORK_LOCATION"), " ");
  }
}
function UserControlsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "mode_night");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-b!", !ctx_r2.locales().length || !ctx_r2.desk_height());
    \u0275\u0275property("content", ctx_r2.accessibility_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.CONTROLS_ACCESSIBILITY"), " ");
  }
}
function UserControlsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "desk");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const desk_height_tooltip_r5 = \u0275\u0275reference(15);
    \u0275\u0275classProp("border-b!", !ctx_r2.locales().length);
    \u0275\u0275property("content", desk_height_tooltip_r5);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.CONTROLS_DESKS"), " ");
  }
}
function UserControlsComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "desk-height-presets");
  }
}
function UserControlsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "parking_sign");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-b!", !ctx_r2.locales().length);
    \u0275\u0275property("content", ctx_r2.parking_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.CONTROLS_PARKING"), " ");
  }
}
function UserControlsComponent_Conditional_17_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Language ");
    \u0275\u0275elementEnd();
  }
}
function UserControlsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "language");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 38)(7, "div")(8, "div");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, UserControlsComponent_Conditional_17_Conditional_11_Template, 2, 0, "div", 39);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 40);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "icon", 36);
    \u0275\u0275text(18, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.language_tooltip);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 5, "COMMON.LANGUAGE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275\u0275pipeBind1(12, 7, "COMMON.LANGUAGE") !== "Language" ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(14, 9, ctx_r2.active_locale));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 11, ctx_r2.active_locale), " ");
  }
}
function UserControlsComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.newSupportTicket());
    });
    \u0275\u0275elementStart(1, "div", 33)(2, "div", 34)(3, "icon");
    \u0275\u0275text(4, "support_agent");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 37);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 1, "COMMON.CONTROLS_SUPPORT"), " ");
  }
}
function UserControlsComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reloadPage());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.CONTROLS_NEW_VERSION"), " ");
  }
}
function UserControlsComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewChangelog());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r2.changelog_available());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.version.hash, " ");
  }
}
function UserControlsComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.version.hash);
  }
}
var UserControlsComponent = class _UserControlsComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._changelog = inject(ChangelogService);
    this._locale = inject(LocaleService);
    this._user = userSignal();
    this.building = this._org.active_building;
    this.region = this._org.active_region;
    this.regions = this._org.region_list;
    this.sidebar = input(
      false,
      ...ngDevMode ? [{ debugName: "sidebar" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.accessibility = settingSignal("allow_accessibility_changes", true);
    this.show_changelog = settingSignal("show_changelog", true);
    this.changelog_available = this._changelog.available;
    this.viewChangelog = () => this._changelog.view();
    this.building_select = BuildingSelectComponent;
    this.help_tooltip = HelpTooltipComponent;
    this.accessibility_tooltip = AccessibilityTooltipComponent;
    this.language_tooltip = LanguageSelectComponent;
    this.work_location_tooltip = WorkLocationTooltipComponent;
    this.parking_tooltip = UserParkingTooltipComponent;
    this.features = settingSignal("features", []);
    this._locales = this._settings.signal("locales", []);
    this._desk_height = this._settings.signal("desks.height_enabled", false);
    this._use_region = this._settings.signal("use_region", false);
    this._disable_building_select = this._settings.signal("disable_building_select", false);
    this.pref_locations = signal(
      [],
      ...ngDevMode ? [{ debugName: "pref_locations" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.work_prefs = signal(
      [],
      ...ngDevMode ? [{ debugName: "work_prefs" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.overrides = signal(
      {},
      ...ngDevMode ? [{ debugName: "overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._active_preference = computed(
      () => {
        const date = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
        const day = (/* @__PURE__ */ new Date()).getDay();
        return this.overrides()[date] || this.work_prefs().find((pref) => pref.day_of_week === day);
      },
      ...ngDevMode ? [{ debugName: "_active_preference" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_index = computed(
      () => this._active_preference()?.blocks?.findIndex((_) => this.now >= this.timeFrom(_.start_time) && this.now < this.timeFrom(_.end_time)),
      ...ngDevMode ? [{ debugName: "active_index" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_block = computed(
      () => this._active_preference()?.blocks?.[this.active_index()],
      ...ngDevMode ? [{ debugName: "active_block" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.locales = this._locales;
    this.desk_height = this._desk_height;
    this.use_region = this._use_region;
    this.disable_building_select = this._disable_building_select;
  }
  location_icon(time) {
    return this.user.location_icon(time + 1 * 60 * 1e3);
  }
  location(time) {
    return this.user.location_name_time(time + 1 * 60 * 1e3);
  }
  timeFrom(hours) {
    return startOfMinute(set(/* @__PURE__ */ new Date(), {
      hours: Math.floor(hours),
      minutes: hours * 60 % 60,
      seconds: 0,
      milliseconds: 0
    })).getTime();
  }
  get user() {
    return this._user();
  }
  get groups() {
    return this.user?.groups?.join("\n") || "";
  }
  get version() {
    return VERSION;
  }
  get active_locale() {
    const locale_list = this.locales();
    const locale = this._locale.locale;
    for (const item of locale_list) {
      if (item.id === locale)
        return item.name;
    }
    return "LANGUAGE.ENGLISH";
  }
  get now() {
    return startOfMinute(Date.now()).getTime();
  }
  get has_new_version() {
    return hasNewVersion();
  }
  ngOnInit() {
    const user = currentUser();
    this.work_prefs.set(user?.work_preferences || []);
    this.overrides.set(user?.work_overrides || {});
    this.pref_locations.set([
      { id: "wfo", name: i18n("COMMON.WORK_OFFICE"), icon: "business" },
      { id: "wfh", name: i18n("COMMON.WORK_HOME"), icon: "home" },
      { id: "aol", name: i18n("COMMON.WORK_LEAVE"), icon: "event_busy" },
      { id: "sick", name: i18n("COMMON.WORK_SICK"), icon: "sick" }
    ]);
  }
  logout() {
    logout();
  }
  reloadPage() {
    location.reload();
  }
  newSupportTicket() {
    if (this._settings.get("app.external_support_url")) {
      window.open(this._settings.get("app.external_support_url"), "_blank", "noopener,noreferrer");
    } else {
      this._dialog.open(SupportTicketModalComponent);
    }
  }
  openWfhModal() {
    this._dialog.open(WFHSettingsModalComponent);
  }
  /** Set the location of the current time block for today */
  async setLocation(location2) {
    this.overrides.set(await saveTodayWorkLocation(this._active_preference(), this.active_index(), location2));
  }
  formatLabel(value) {
    return `${value.toFixed(1)}cm`;
  }
  static {
    this.\u0275fac = function UserControlsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserControlsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserControlsComponent, selectors: [["user-controls"]], inputs: { sidebar: [1, "sidebar"] }, decls: 35, vars: 32, consts: [["desk_height_tooltip", ""], ["work_menu", ""], [1, "divide-base-200", "border-base-300", "bg-base-100", "relative", "mt-1", "flex", "flex-col", "divide-y", "overflow-auto", "rounded-sm", "border", "shadow-sm"], ["avatar", "", 1, "flex", "w-full", "min-w-72", "flex-col", "items-center", "p-2"], [1, "text-2xl", 3, "user", "appTooltip"], [1, ""], [1, "truncate", "text-xs", "opacity-60"], [1, "border-base-200", "w-full", "rounded-sm", "border-y", "py-2"], ["customTooltip", "", "data", "region", 1, "relative", 3, "content"], ["customTooltip", "", 1, "relative", 3, "content"], ["customTooltip", "", 3, "content"], ["customTooltip", "", 3, "content", "border-b!"], ["customTooltip", "", 1, "border-b!", 3, "content"], ["btn", "", "ripple", "", 1, "clear", "h-14", "w-full", "text-left"], [1, "flex", "flex-col", "items-center", "p-4"], [1, "mb-4", "flex", "items-center", "justify-center", "space-x-2"], ["btn", "", "ripple", "", 1, "inverse", 3, "click"], ["btn", "", "ripple", ""], [1, "w-full", "text-xs", "opacity-60"], [1, "m-0", "border-none", "bg-none", "p-0", "text-xs", "underline", 3, "disabled"], [1, "w-full", "px-4", "pb-2", "text-sm", "font-medium"], [1, "w-full"], [1, "relative", "flex", "items-center", "px-4", "py-2"], [1, "bg-info", "text-info-content", "z-20", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full"], [1, "text-2xl"], [1, "ml-2", "flex-1"], ["ripple", "", 1, "hover:bg-base-200", "flex", "items-center", "space-x-2", "rounded-sm", "px-2", "py-1", "font-medium", 3, "cdkMenuTriggerFor"], [1, "px-2", "text-xs", "opacity-60"], ["cdkMenu", ""], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "pr-8"], [1, "flex", "w-full", "items-center", "space-x-2"], [1, "bg-base-200", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full"], [1, "w-px", "flex-1", "truncate"], [1, "text-2xl", "opacity-60"], [1, "flex-1"], [1, "flex", "flex-1", "items-center", "justify-between", "space-x-4"], [1, "text-xs", "opacity-30"], [1, "bg-base-200", "max-w-24", "truncate", "rounded-sm", "px-2", "py-1", "text-sm", 3, "appTooltip"], ["btn", "", "ripple", "", 1, "clear", "h-14", "w-full", "text-left", 3, "click"], ["btn", "", "ripple", "", 3, "click"], [1, "m-0", "border-none", "bg-none", "p-0", "text-xs", "underline", 3, "click", "disabled"]], template: function UserControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
        \u0275\u0275element(2, "a-user-avatar", 4);
        \u0275\u0275elementStart(3, "div", 5);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 6);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, UserControlsComponent_Conditional_7_Template, 20, 11, "div", 7);
        \u0275\u0275conditionalCreate(8, UserControlsComponent_Conditional_8_Template, 10, 2, "div", 8);
        \u0275\u0275conditionalCreate(9, UserControlsComponent_Conditional_9_Template, 10, 2, "div", 9);
        \u0275\u0275conditionalCreate(10, UserControlsComponent_Conditional_10_Template, 11, 4, "div", 10);
        \u0275\u0275conditionalCreate(11, UserControlsComponent_Conditional_11_Template, 11, 4, "div", 10);
        \u0275\u0275conditionalCreate(12, UserControlsComponent_Conditional_12_Template, 11, 6, "div", 11);
        \u0275\u0275conditionalCreate(13, UserControlsComponent_Conditional_13_Template, 11, 6, "div", 11);
        \u0275\u0275template(14, UserControlsComponent_ng_template_14_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275conditionalCreate(16, UserControlsComponent_Conditional_16_Template, 11, 6, "div", 11);
        \u0275\u0275conditionalCreate(17, UserControlsComponent_Conditional_17_Template, 19, 13, "div", 12);
        \u0275\u0275conditionalCreate(18, UserControlsComponent_Conditional_18_Template, 8, 3, "button", 13);
        \u0275\u0275elementStart(19, "div", 14)(20, "div", 15)(21, "button", 16);
        \u0275\u0275listener("click", function UserControlsComponent_Template_button_click_21_listener() {
          return ctx.logout();
        });
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(24, UserControlsComponent_Conditional_24_Template, 3, 3, "button", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 18);
        \u0275\u0275elementContainerStart(26);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275elementContainerEnd();
        \u0275\u0275conditionalCreate(29, UserControlsComponent_Conditional_29_Template, 2, 2, "button", 19)(30, UserControlsComponent_Conditional_30_Template, 2, 1, "span");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 18);
        \u0275\u0275text(32);
        \u0275\u0275pipe(33, "date");
        \u0275\u0275pipe(34, "date");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("border", !ctx.sidebar());
        \u0275\u0275advance(2);
        \u0275\u0275property("user", ctx.user)("appTooltip", ctx.groups);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.user?.name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.user?.email, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("wfh") && ctx.active_block() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.regions()?.length ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.disable_building_select() && !ctx.use_region() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("help") ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("wfh") ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.accessibility() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.desk_height() ? 13 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.features().includes("parking-controls") ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.locales().length > 1 ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("support-ticket") ? 18 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 22, "COMMON.CONTROLS_SIGN_OUT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.has_new_version ? 24 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 24, "COMMON.CONTROLS_VERSION"), ": ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.show_changelog() ? 29 : 30);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(33, 26, ctx.version.time, "longDate"), " (", \u0275\u0275pipeBind2(34, 29, ctx.version.time, "shortTime"), ") ");
      }
    }, dependencies: [
      CommonModule,
      IconComponent,
      CustomTooltipComponent,
      TooltipDirective,
      UserAvatarComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DeskHeightPresetsComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserControlsComponent, [{
    type: Component,
    args: [{ selector: "user-controls", template: `
        <div
            class="divide-base-200 border-base-300 bg-base-100 relative mt-1 flex flex-col divide-y overflow-auto rounded-sm border shadow-sm"
            [class.border]="!sidebar()"
        >
            <div avatar class="flex w-full min-w-72 flex-col items-center p-2">
                <a-user-avatar
                    class="text-2xl"
                    [user]="user"
                    [appTooltip]="groups"
                ></a-user-avatar>
                <div class="">{{ user?.name }}</div>
                <div class="truncate text-xs opacity-60">
                    {{ user?.email }}
                </div>
            </div>
            @if (features().includes('wfh') && active_block()) {
                <div class="border-base-200 w-full rounded-sm border-y py-2">
                    <h3 class="w-full px-4 pb-2 text-sm font-medium">
                        Today's Work Location
                    </h3>
                    <div class="w-full">
                        <div class="relative flex items-center px-4 py-2">
                            <div
                                class="bg-info text-info-content z-20 flex h-10 w-10 items-center justify-center rounded-full"
                            >
                                <icon class="text-2xl">{{
                                    location_icon(
                                        timeFrom(active_block().start_time)
                                    )
                                }}</icon>
                            </div>
                            <div class="ml-2 flex-1">
                                <button
                                    ripple
                                    class="hover:bg-base-200 flex items-center space-x-2 rounded-sm px-2 py-1 font-medium"
                                    [cdkMenuTriggerFor]="work_menu"
                                >
                                    <div>
                                        {{
                                            location(
                                                timeFrom(
                                                    active_block().start_time
                                                )
                                            )
                                        }}
                                    </div>
                                    <icon>expand_more</icon>
                                </button>
                                <ng-template #work_menu
                                    ><div cdkMenu>
                                        @for (
                                            loc of pref_locations();
                                            track loc
                                        ) {
                                            <button
                                                cdkMenuItem
                                                (click)="setLocation(loc.id)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl">{{
                                                        loc.icon
                                                    }}</icon>
                                                    <div class="pr-8">
                                                        {{
                                                            loc.name | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                        }
                                    </div></ng-template
                                >
                                <div class="px-2 text-xs opacity-60">
                                    {{
                                        timeFrom(active_block().start_time)
                                            | date: 'shortTime'
                                    }}
                                    &ndash;
                                    {{
                                        timeFrom(active_block().end_time)
                                            | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }
            @if (regions()?.length) {
                <div
                    customTooltip
                    [content]="building_select"
                    data="region"
                    class="relative"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>layers</icon>
                            </div>
                            <div class="w-px flex-1 truncate">
                                {{ region()?.display_name || region()?.name }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (!disable_building_select() && !use_region()) {
                <div customTooltip [content]="building_select" class="relative">
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>business</icon>
                            </div>
                            <div class="w-px flex-1 truncate">
                                {{
                                    building()?.display_name || building()?.name
                                }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (features().includes('help')) {
                <div customTooltip [content]="help_tooltip">
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>help</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.CONTROLS_HELP' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (features().includes('wfh')) {
                <div customTooltip [content]="work_location_tooltip">
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>share_location</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.WORK_LOCATION' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60"
                                >chevron_right</icon
                            >
                        </div>
                    </button>
                </div>
            }
            @if (accessibility()) {
                <div
                    customTooltip
                    [content]="accessibility_tooltip"
                    [class.border-b!]="!locales().length || !desk_height()"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>mode_night</icon>
                            </div>
                            <div class="flex-1">
                                {{
                                    'COMMON.CONTROLS_ACCESSIBILITY' | translate
                                }}
                            </div>
                            <icon class="text-2xl opacity-60"
                                >chevron_right</icon
                            >
                        </div>
                    </button>
                </div>
            }
            @if (desk_height()) {
                <div
                    customTooltip
                    [content]="desk_height_tooltip"
                    [class.border-b!]="!locales().length"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>desk</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.CONTROLS_DESKS' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            <ng-template #desk_height_tooltip>
                <desk-height-presets></desk-height-presets>
            </ng-template>

            @if (features().includes('parking-controls')) {
                <div
                    customTooltip
                    [content]="parking_tooltip"
                    [class.border-b!]="!locales().length"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>parking_sign</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.CONTROLS_PARKING' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (locales().length > 1) {
                <div
                    customTooltip
                    [content]="language_tooltip"
                    class="border-b!"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>language</icon>
                            </div>
                            <div
                                class="flex flex-1 items-center justify-between space-x-4"
                            >
                                <div>
                                    <div>
                                        {{ 'COMMON.LANGUAGE' | translate }}
                                    </div>
                                    @if (
                                        ('COMMON.LANGUAGE' | translate) !==
                                        'Language'
                                    ) {
                                        <div class="text-xs opacity-30">
                                            Language
                                        </div>
                                    }
                                </div>
                                <div
                                    class="bg-base-200 max-w-24 truncate rounded-sm px-2 py-1 text-sm"
                                    [appTooltip]="active_locale | translate"
                                >
                                    {{ active_locale | translate }}
                                </div>
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }

            @if (features().includes('support-ticket')) {
                <button
                    btn
                    ripple
                    class="clear h-14 w-full text-left"
                    (click)="newSupportTicket()"
                >
                    <div class="flex w-full items-center space-x-2">
                        <div
                            class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                        >
                            <icon>support_agent</icon>
                        </div>
                        <div class="flex-1">
                            {{ 'COMMON.CONTROLS_SUPPORT' | translate }}
                        </div>
                    </div>
                </button>
            }
            <div class="flex flex-col items-center p-4">
                <div class="mb-4 flex items-center justify-center space-x-2">
                    <button btn ripple class="inverse" (click)="logout()">
                        {{ 'COMMON.CONTROLS_SIGN_OUT' | translate }}
                    </button>
                    @if (has_new_version) {
                        <button btn ripple (click)="reloadPage()">
                            {{ 'COMMON.CONTROLS_NEW_VERSION' | translate }}
                        </button>
                    }
                </div>
                <div class="w-full text-xs opacity-60">
                    <ng-container>
                        {{ 'COMMON.CONTROLS_VERSION' | translate }}:
                    </ng-container>
                    @if (show_changelog()) {
                        <button
                            class="m-0 border-none bg-none p-0 text-xs underline"
                            [disabled]="!changelog_available()"
                            (click)="viewChangelog()"
                        >
                            {{ version.hash }}
                        </button>
                    } @else {
                        <span>{{ version.hash }}</span>
                    }
                </div>
                <div class="w-full text-xs opacity-60">
                    {{ version.time | date: 'longDate' }}
                    ({{ version.time | date: 'shortTime' }})
                </div>
            </div>
        </div>
    `, imports: [
      CommonModule,
      TranslatePipe,
      IconComponent,
      CustomTooltipComponent,
      TooltipDirective,
      UserAvatarComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DeskHeightPresetsComponent
    ] }]
  }], null, { sidebar: [{ type: Input, args: [{ isSignal: true, alias: "sidebar", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserControlsComponent, { className: "UserControlsComponent", filePath: "libs/components/src/lib/user-controls.component.ts", lineNumber: 414 });
})();

// libs/components/src/lib/user-controls-sidebar.component.ts
var _c03 = ["panel"];
var _c12 = ["layer"];
var _c2 = ["*"];
function UserControlsSidebarComponent_ProjectionFallback_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 4);
    \u0275\u0275text(1, "person");
    \u0275\u0275elementEnd();
  }
}
function UserControlsSidebarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3, 0)(2, "button", 5);
    \u0275\u0275listener("click", function UserControlsSidebarComponent_Conditional_4_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7, 1);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275element(7, "user-controls", 8);
    \u0275\u0275elementStart(8, "button", 9);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275listener("click", function UserControlsSidebarComponent_Conditional_4_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(10, "icon", 4);
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-50", ctx_r1.is_open())("opacity-0", !ctx_r1.is_open());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("translate-x-0", ctx_r1.is_open())("translate-x-full", !ctx_r1.is_open());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 11, "COMMON.USER_CONTROLS"));
    \u0275\u0275advance(3);
    \u0275\u0275property("sidebar", true);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(9, 13, "COMMON.CLOSE"));
  }
}
var UserControlsSidebarComponent = class _UserControlsSidebarComponent {
  constructor() {
    this._overlay_container = inject(OverlayContainer);
    this._close_timeout = null;
    this._return_focus = null;
    this._panel = viewChild(
      "panel",
      ...ngDevMode ? [{ debugName: "_panel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._layer = viewChild(
      "layer",
      ...ngDevMode ? [{ debugName: "_layer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_open = signal(
      false,
      ...ngDevMode ? [{ debugName: "is_open" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_rendered = signal(
      false,
      ...ngDevMode ? [{ debugName: "is_rendered" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Show the sidebar and move keyboard focus into it */
  open() {
    if (this.is_open())
      return;
    if (this._close_timeout) {
      clearTimeout(this._close_timeout);
      this._close_timeout = null;
    }
    this._return_focus = document.activeElement;
    this.is_rendered.set(true);
    requestAnimationFrame(() => {
      this._layer()?.nativeElement.togglePopover?.(true);
      this.is_open.set(true);
      this._panel()?.nativeElement.focus({ preventScroll: true });
    });
  }
  /** Hide the sidebar and give focus back to the element that opened it */
  close() {
    this.is_open.set(false);
    this._return_focus?.focus();
    this._return_focus = null;
    this._close_timeout = setTimeout(() => {
      this.is_rendered.set(false);
      this._close_timeout = null;
    }, 200);
  }
  /**
   * Escape closes only the top layer. Menus, dialogs and tooltips over the
   * sidebar handle the key first, so leave it to them.
   */
  onEscape(event) {
    if (!this.is_open() || event.defaultPrevented)
      return;
    const overlays = this._overlay_container.getContainerElement();
    if (overlays.contains(event.target))
      return;
    this.close();
  }
  static {
    this.\u0275fac = function UserControlsSidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserControlsSidebarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserControlsSidebarComponent, selectors: [["user-controls-sidebar"]], viewQuery: function UserControlsSidebarComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._panel, _c03, 5)(ctx._layer, _c12, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, hostBindings: function UserControlsSidebarComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function UserControlsSidebarComponent_keydown_escape_HostBindingHandler($event) {
          return ctx.onEscape($event);
        }, \u0275\u0275resolveDocument);
      }
    }, ngContentSelectors: _c2, decls: 5, vars: 5, consts: [["layer", ""], ["panel", ""], ["icon", "", "ripple", "", "avatar", "", "type", "button", "name", "user-controls", "aria-haspopup", "dialog", 1, "bg-base-200", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", 3, "click"], ["popover", "manual", 1, "fixed", "inset-0", "m-0", "h-full", "max-h-none", "w-full", "max-w-none", "overflow-hidden", "border-0", "bg-transparent", "p-0", "text-inherit"], [1, "text-2xl"], ["type", "button", "aria-label", "Close user controls", 1, "absolute", "inset-0", "bg-black", "transition-opacity", "duration-200", "starting:opacity-0", 3, "click"], [1, "absolute", "inset-y-0", "right-0", "flex", "max-w-full"], ["role", "dialog", "aria-modal", "true", "tabindex", "-1", "cdkTrapFocus", "", 1, "bg-base-100", "relative", "h-full", "w-80", "max-w-[100vw]", "overflow-auto", "pt-[calc(env(safe-area-inset-top)+1rem)]", "pr-[env(safe-area-inset-right)]", "pb-[env(safe-area-inset-bottom)]", "shadow-xl", "transition-transform", "duration-200", "ease-out", "focus:outline-hidden", "starting:translate-x-full"], [3, "sidebar"], ["icon", "", "default", "", "ripple", "", "type", "button", 1, "absolute", "top-[calc(env(safe-area-inset-top)+0.5rem)]", "right-[calc(env(safe-area-inset-right)+0.5rem)]", 3, "click"]], template: function UserControlsSidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "button", 2);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275listener("click", function UserControlsSidebarComponent_Template_button_click_0_listener() {
          return ctx.open();
        });
        \u0275\u0275projection(2, 0, null, UserControlsSidebarComponent_ProjectionFallback_2_Template, 2, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, UserControlsSidebarComponent_Conditional_4_Template, 12, 15, "div", 3);
      }
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 3, "COMMON.USER_CONTROLS"))("aria-expanded", ctx.is_open());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.is_rendered() ? 4 : -1);
      }
    }, dependencies: [
      CdkTrapFocus,
      IconComponent,
      UserControlsComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserControlsSidebarComponent, [{
    type: Component,
    args: [{
      selector: "user-controls-sidebar",
      template: `
        <button
            icon
            ripple
            avatar
            type="button"
            name="user-controls"
            aria-haspopup="dialog"
            class="bg-base-200 flex h-10 w-10 items-center justify-center rounded-full"
            [attr.aria-label]="'COMMON.USER_CONTROLS' | translate"
            [attr.aria-expanded]="is_open()"
            (click)="open()"
        >
            <ng-content>
                <icon class="text-2xl">person</icon>
            </ng-content>
        </button>
        @if (is_rendered()) {
            <!--
                A popover shows in the top layer, so stacking contexts of
                the host page (such as a view-transition-name) cannot hide
                it. Overlays that open from the panel show above it. The
                starting: classes animate the panel in when the popover shows.
            -->
            <div
                #layer
                popover="manual"
                class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-inherit"
            >
                <button
                    type="button"
                    aria-label="Close user controls"
                    class="absolute inset-0 bg-black transition-opacity duration-200 starting:opacity-0"
                    [class.opacity-50]="is_open()"
                    [class.opacity-0]="!is_open()"
                    (click)="close()"
                ></button>
                <div class="absolute inset-y-0 right-0 flex max-w-full">
                    <div
                        #panel
                        role="dialog"
                        aria-modal="true"
                        tabindex="-1"
                        cdkTrapFocus
                        class="bg-base-100 relative h-full w-80 max-w-[100vw] overflow-auto pt-[calc(env(safe-area-inset-top)+1rem)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] shadow-xl transition-transform duration-200 ease-out focus:outline-hidden starting:translate-x-full"
                        [attr.aria-label]="'COMMON.USER_CONTROLS' | translate"
                        [class.translate-x-0]="is_open()"
                        [class.translate-x-full]="!is_open()"
                    >
                        <user-controls [sidebar]="true"></user-controls>
                        <button
                            icon
                            default
                            ripple
                            type="button"
                            class="absolute top-[calc(env(safe-area-inset-top)+0.5rem)] right-[calc(env(safe-area-inset-right)+0.5rem)]"
                            [attr.aria-label]="'COMMON.CLOSE' | translate"
                            (click)="close()"
                        >
                            <icon class="text-2xl">close</icon>
                        </button>
                    </div>
                </div>
            </div>
        }
    `,
      imports: [
        CdkTrapFocus,
        IconComponent,
        TranslatePipe,
        UserControlsComponent
      ]
    }]
  }], null, { _panel: [{ type: ViewChild, args: ["panel", { isSignal: true }] }], _layer: [{ type: ViewChild, args: ["layer", { isSignal: true }] }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserControlsSidebarComponent, { className: "UserControlsSidebarComponent", filePath: "libs/components/src/lib/user-controls-sidebar.component.ts", lineNumber: 90 });
})();

// apps/workplace/src/app/components/nav-layout.service.ts
var TOPBAR_REMOVE_DELAY = 200;
var NavLayoutService = class _NavLayoutService {
  constructor() {
    this._topbar_count = signal(
      0,
      ...ngDevMode ? [{ debugName: "_topbar_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sidebar_enabled = settingSignal("sidebar_nav", false);
    this.show_sidebar = computed(
      () => !!this.sidebar_enabled() && this._topbar_count() > 0,
      ...ngDevMode ? [{ debugName: "show_sidebar" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /**
   * Record a topbar on the page. Call the returned function to remove it.
   * The removal applies after `TOPBAR_REMOVE_DELAY`.
   */
  addTopbar() {
    this._topbar_count.update((count) => count + 1);
    let removed = false;
    return () => {
      if (removed)
        return;
      removed = true;
      setTimeout(() => this._topbar_count.update((count) => Math.max(0, count - 1)), TOPBAR_REMOVE_DELAY);
    };
  }
  static {
    this.\u0275fac = function NavLayoutService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NavLayoutService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NavLayoutService, factory: _NavLayoutService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavLayoutService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// apps/workplace/src/app/components/menu-items.ts
var FEATURE_MENU_ITEMS = [
  {
    id: "desks",
    route: "/book/desk",
    icon: "desk",
    name: "APP.WORKPLACE.MENU_DESKS"
  },
  {
    id: "spaces",
    route: "/book/meeting",
    icon: "meeting_room",
    name: "APP.WORKPLACE.MENU_ROOMS"
  },
  {
    id: "lockers",
    route: "/book/locker",
    icon: "lock",
    name: "APP.WORKPLACE.MENU_LOCKERS"
  },
  {
    id: "parking",
    route: "/book/parking",
    icon: "directions_car",
    name: "APP.WORKPLACE.MENU_PARKING"
  },
  {
    id: "parking-requests",
    route: "/book/parking-request",
    icon: "local_parking",
    name: "APP.WORKPLACE.MENU_PARKING_REQUESTS"
  },
  {
    id: "visitor-invite",
    route: "/book/visitor",
    icon: "person",
    footer_icon: "person_add",
    name: "APP.WORKPLACE.MENU_VISITORS"
  },
  {
    id: "explore",
    route: "/explore",
    icon: "place",
    name: "APP.WORKPLACE.MENU_EXPLORE"
  },
  {
    id: "schedule",
    route: "/your-bookings",
    icon: "event",
    footer_icon: "today",
    name: "APP.WORKPLACE.MENU_SCHEDULE"
  },
  {
    id: "control",
    route: "/control",
    icon: "remote_gen",
    name: "APP.WORKPLACE.MENU_CONTROL"
  },
  {
    id: "group-events",
    route: "/group-events",
    icon: "local_activity",
    name: "APP.WORKPLACE.MENU_EVENTS"
  },
  {
    id: "deals-n-offers",
    route: "/deals-n-offers",
    icon: "confirmation_number",
    name: "APP.WORKPLACE.MENU_DEALS"
  },
  {
    id: "payments",
    route: "/payments",
    icon: "payments",
    name: "APP.WORKPLACE.MENU_PAYMENTS"
  },
  {
    id: "team-schedule",
    route: "/team-schedule",
    icon: "groups",
    name: "APP.WORKPLACE.MENU_TEAM_SCHEDULE"
  }
];

// apps/workplace/src/app/schedule/schedule-state.service.ts
var AWAY_LOCATIONS = ["wfh", "aol", "sick"];
function isBookingForOtherUser(item, current_email = currentUser()?.email) {
  if (!(item instanceof Booking))
    return false;
  const current_user_email = current_email?.toLowerCase();
  const booked_by_email = item.booked_by_email?.toLowerCase();
  const user_email = item.user_email?.toLowerCase();
  return !!current_user_email && booked_by_email === current_user_email && !!user_email && user_email !== current_user_email;
}
var SCHEDULE_FILTER_TYPES = [
  { type: "desk", feat: ["desks"], icon: "desk", name: "RESOURCE.DESKS" },
  {
    type: "event",
    feat: ["spaces"],
    icon: "meeting_room",
    name: "RESOURCE.MEETINGS"
  },
  {
    type: "parking",
    feat: ["parking", "parking-requests"],
    icon: "drive_eta",
    name: "RESOURCE.PARKING"
  },
  {
    type: "visitor",
    feat: ["visitor-invite"],
    icon: "people",
    name: "RESOURCE.VISITORS"
  },
  {
    type: "locker",
    feat: ["lockers"],
    icon: "lock",
    name: "RESOURCE.LOCKERS"
  },
  {
    type: "group-event",
    feat: ["group-events"],
    icon: "event_available",
    name: "RESOURCE.EVENTS"
  }
];
function bookingTypeCounts(bookings) {
  const mapping = {};
  for (const bkn of bookings || []) {
    if (bkn instanceof CalendarEvent) {
      const type = bkn.extension_data?.shared_event ? "group-event" : "event";
      mapping[type] = (mapping[type] || 0) + 1;
    } else {
      const type = bkn.booking_type;
      mapping[type] = (mapping[type] || 0) + 1;
      if (isBookingForOtherUser(bkn)) {
        mapping["bookings-for-others"] = (mapping["bookings-for-others"] || 0) + 1;
      }
    }
  }
  return mapping;
}
var SCHEDULE_STATUS_LABELS = {
  approved: "COMMON.APPROVED",
  tentative: "COMMON.STATUS_PENDING",
  declined: "COMMON.DECLINED",
  waitlisted: "APP.WORKPLACE.SCHEDULE_STATUS_WAITLISTED"
};
function bookedForLabel(item) {
  if (!(item instanceof Booking))
    return "";
  return `${item.user_name || ""}`.trim() || `${item.user_email || ""}`.trim();
}
function itemEnd(item) {
  return item.date + item.duration * 60 * 1e3;
}
function overlapsDay(item, date) {
  const item_end = Math.max(itemEnd(item), item.date + 1);
  return item.date <= endOfDay(date).valueOf() && item_end > startOfDay(date).valueOf();
}
function deletedKey(item) {
  const instance = item instanceof Booking ? item.instance : void 0;
  return instance ? `${item.id}|${instance}` : item.id;
}
function deduplicateEventsByIcalUid(events_by_source) {
  const seen_ical_uids = /* @__PURE__ */ new Set();
  const result = [];
  for (const events of events_by_source) {
    for (const event of events) {
      const uid = event.ical_uid;
      if (!uid || !seen_ical_uids.has(uid)) {
        if (uid)
          seen_ical_uids.add(uid);
        result.push(event);
      }
    }
  }
  return result;
}
var ScheduleStateService = class _ScheduleStateService extends AsyncHandler {
  get offset_weekday() {
    return this._settings.get("app.week_start") || 0;
  }
  get dateValue() {
    return this._date();
  }
  constructor() {
    super();
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._event_form = inject(EventFormService);
    this._booking_form = inject(BookingFormService);
    this._router = inject(Router);
    this._spaces = inject(SpacesService);
    this._injector = inject(Injector);
    this._poll = signal(
      0,
      ...ngDevMode ? [{ debugName: "_poll" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._event_sources = signal(
      ["api"],
      ...ngDevMode ? [{ debugName: "_event_sources" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._pending = signal(
      0,
      ...ngDevMode ? [{ debugName: "_pending" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._failed_sources = signal(
      [],
      ...ngDevMode ? [{ debugName: "_failed_sources" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      { period: "day" },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._filters = signal(
      {
        shown_types: [
          "event",
          "desk",
          "parking",
          "visitor",
          "locker",
          "group-event"
        ],
        show_bookings_for_others: true
      },
      ...ngDevMode ? [{ debugName: "_filters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._date = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "_date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._end_date = signal(
      null,
      ...ngDevMode ? [{ debugName: "_end_date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._deleted = signal(
      [],
      ...ngDevMode ? [{ debugName: "_deleted" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._type_defaults_building = "";
    this._ignore_cancel = [];
    this._network_requested = false;
    this._network_started = false;
    this._booking_query_requests = /* @__PURE__ */ new Map();
    this._event_query_requests = /* @__PURE__ */ new Map();
    this._space_bookings = signal(
      [],
      ...ngDevMode ? [{ debugName: "_space_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._user_bookings = signal(
      [],
      ...ngDevMode ? [{ debugName: "_user_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._api_events = signal(
      [],
      ...ngDevMode ? [{ debugName: "_api_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._visitors = signal(
      [],
      ...ngDevMode ? [{ debugName: "_visitors" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._desks = signal(
      [],
      ...ngDevMode ? [{ debugName: "_desks" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._parking_bookings = signal(
      [],
      ...ngDevMode ? [{ debugName: "_parking_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._locker_bookings = signal(
      [],
      ...ngDevMode ? [{ debugName: "_locker_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._lockers = signal(
      [],
      ...ngDevMode ? [{ debugName: "_lockers" }] : (
        /* istanbul ignore next */
        []
      )
    );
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
    this.options = this._options.asReadonly();
    this.filters = this._filters.asReadonly();
    this.date = this._date.asReadonly();
    this.end_date = computed(
      () => {
        const end = this._end_date();
        if (end === null)
          return null;
        return end >= startOfDay(this._date()).valueOf() ? end : null;
      },
      ...ngDevMode ? [{ debugName: "end_date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._pending() > 0,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.failed = computed(
      () => this._failed_sources().length > 0,
      ...ngDevMode ? [{ debugName: "failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.event_sources = this._event_sources.asReadonly();
    this._query_params = computed(
      () => {
        this._poll();
        if (!this._requests_ready())
          return void 0;
        return {
          date: this._date(),
          end_date: this.end_date(),
          period: this._options().period
        };
      },
      ...ngDevMode ? [{ debugName: "_query_params" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._query_params_debounced = debounced(this._query_params, 300);
    this.week_date = computed(
      () => startOfWeek(this._date(), {
        weekStartsOn: this.offset_weekday
      }).valueOf(),
      ...ngDevMode ? [{ debugName: "week_date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.week_options = computed(
      () => {
        if (!this._org.active_building())
          return [];
        const options = [];
        const date = startOfDay(Date.now());
        for (let i = -4; i < 48; i++) {
          const day = addWeeks(date, i);
          const week_s_date = startOfWeek(day, {
            weekStartsOn: this.offset_weekday
          });
          const week_e_date = endOfWeek(day, {
            weekStartsOn: this.offset_weekday
          });
          const this_week = isAfter(Date.now(), week_s_date) && isBefore(Date.now(), week_e_date);
          options.push({
            id: week_s_date.valueOf(),
            name: `${format(week_s_date, "dd MMM")} - ${format(week_e_date, "dd MMM")}`,
            this_week
          });
        }
        return options;
      },
      ...ngDevMode ? [{ debugName: "week_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.driver_events = computed(
      () => {
        if (!this.hasFeature("spaces"))
          return [];
        this._requestNetwork();
        return this._filterUserEvents(this._user_bookings());
      },
      ...ngDevMode ? [{ debugName: "driver_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ws_events = computed(
      () => {
        if (!this.hasFeature("spaces"))
          return [];
        this._requestNetwork();
        return this._filterUserEvents(this._space_bookings());
      },
      ...ngDevMode ? [{ debugName: "ws_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.api_events = computed(
      () => {
        if (!this._canLoadEvents())
          return [];
        this._requestNetwork();
        return this._api_events();
      },
      ...ngDevMode ? [{ debugName: "api_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.raw_events = computed(
      () => {
        const sources = this._event_sources();
        if (!sources?.length)
          return [];
        const events_by_source = sources.map((source) => {
          switch (source) {
            case "driver":
              return this.driver_events();
            case "ws":
              return this.ws_events();
            case "api":
            default:
              return this.api_events();
          }
        });
        return deduplicateEventsByIcalUid(events_by_source);
      },
      ...ngDevMode ? [{ debugName: "raw_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.events = computed(
      () => this.raw_events().filter((_) => !_.extension_data?.shared_event),
      ...ngDevMode ? [{ debugName: "events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visitors = computed(
      () => {
        if (!this._canLoadBookingType("visitor"))
          return [];
        this._requestNetwork();
        return this._visitors();
      },
      ...ngDevMode ? [{ debugName: "visitors" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.desks = computed(
      () => {
        if (!this._canLoadBookingType("desk"))
          return [];
        this._requestNetwork();
        return this._desks();
      },
      ...ngDevMode ? [{ debugName: "desks" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.parking = computed(
      () => {
        if (!this._canLoadBookingType("parking"))
          return [];
        this._requestNetwork();
        return this._parking_bookings();
      },
      ...ngDevMode ? [{ debugName: "parking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.group_events = computed(
      () => this.hasFeature("group-events") ? this.raw_events().filter((_) => _.extension_data?.shared_event) : [],
      ...ngDevMode ? [{ debugName: "group_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.locker_bookings = computed(
      () => {
        if (!this._canLoadBookingType("locker"))
          return [];
        this._requestNetwork();
        return this._locker_bookings();
      },
      ...ngDevMode ? [{ debugName: "locker_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lockers = computed(
      () => {
        if (!this._canLoadBookingType("locker"))
          return [];
        this._requestNetwork();
        return this._lockers();
      },
      ...ngDevMode ? [{ debugName: "lockers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bookings = computed(
      () => {
        const events = this.events();
        const visitors = this.visitors();
        const desks = this.desks();
        const parking = this.parking();
        const lockers = this.lockers();
        const locker_bookings = this.locker_bookings();
        const group_events = this.group_events();
        const filtered_events = events.filter((ev) => !desks.find((bkn) => `${ev.meeting_id}` === `${bkn.id}`) && ev.linked_bookings[0]?.booking_type !== "group-event");
        return [
          ...filtered_events,
          ...visitors,
          ...desks,
          ...parking,
          ...lockers,
          ...locker_bookings,
          ...group_events
        ].sort((a, b) => a.date - b.date);
      },
      ...ngDevMode ? [{ debugName: "bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filtered_bookings = computed(
      () => this.bookings().filter((_) => {
        const filters = this._filters();
        if (this._deleted().includes(deletedKey(_)))
          return false;
        if (this.isBookingForOtherUser(_) && !filters?.show_bookings_for_others) {
          return false;
        }
        if (_.extension_data?.shared_event && !filters?.shown_types?.includes("group-event")) {
          return false;
        }
        if (_ instanceof CalendarEvent && !_.extension_data?.shared_event && !filters?.shown_types?.includes("event")) {
          return false;
        }
        if (_ instanceof CalendarEvent)
          return true;
        return filters?.shown_types?.includes(_.booking_type);
      }),
      ...ngDevMode ? [{ debugName: "filtered_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._deleted.set(JSON.parse(sessionStorage.getItem("PLACEOS.events.deleted") || "[]"));
    effect(() => {
      this._org.active_building();
      this._setConfiguredEventSources();
    });
    effect(() => {
      this._settings.listen("CHAT:task_complete")();
      this.triggerPoll();
    });
  }
  _requestNetwork() {
    if (this._network_requested || this._network_started)
      return;
    this._network_requested = true;
    queueMicrotask(() => this._startNetwork());
  }
  _startNetwork() {
    if (this._network_started)
      return;
    this._network_started = true;
    this._loadSpaceBookings();
    this._loadUserBookings();
    this._loadApiEvents();
    this._loadBookingType("visitor", this._visitors, (list) => list.filter((_) => !_.linked_event));
    this._loadBookingType("desk", this._desks);
    this._loadBookingType("parking", this._parking_bookings, (list) => this._resolveParkingNames(list));
    this._loadBookingType("locker", this._locker_bookings);
    this._loadLockers();
    this.interval("wfh_checks", () => this._checkCancel(), 60 * 1e3);
    this._checkCancel();
  }
  /** True when `app.features` has the feature, or any feature in a list */
  hasFeature(feature) {
    const features = this._settings.get("app.features") || [];
    return Array.isArray(feature) ? feature.some((f) => features.includes(f)) : features.includes(feature);
  }
  /** Whether the selected event sources include `source` */
  _usesSource(source) {
    return this._event_sources().includes(source);
  }
  _canLoadEvents() {
    return this.hasFeature("spaces") || this.hasFeature("group-events");
  }
  _canLoadBookingType(type) {
    switch (type) {
      case "desk":
        return this.hasFeature("desks");
      case "parking":
        return this.hasFeature("parking") || this.hasFeature("parking-requests");
      case "visitor":
        return this.hasFeature("visitor-invite");
      case "locker":
        return this.hasFeature("lockers");
      default:
        return true;
    }
  }
  setOptions(options) {
    this._options.set(options);
  }
  getOptions() {
    return this._options();
  }
  setEventSources(sources) {
    if (sources?.length)
      this._event_sources.set(sources);
  }
  getEventSources() {
    return this._event_sources();
  }
  /** Reload bookings. Drops in-flight requests so a change made just now is not masked by a stale response. */
  triggerPoll() {
    this._booking_query_requests.clear();
    this._event_query_requests.clear();
    this._poll.set(Date.now());
  }
  startPolling(delay = 3 * MINUTES) {
    this._startNetwork();
    this.interval("poll", () => this._poll.set(Date.now()), delay);
    return () => this.stopPolling();
  }
  stopPolling() {
    this.clearInterval("poll");
  }
  setDate(date) {
    this._date.set(date);
  }
  setEndDate(date) {
    this._end_date.set(date);
  }
  setDateRange(start, end) {
    this._date.set(start);
    this._end_date.set(end);
  }
  removeItem(item) {
    this._startNetwork();
    this.setAsDeleted(deletedKey(item));
    this._poll.set(Date.now());
  }
  setAsDeleted(id) {
    this._deleted.update((list) => [...list, id]);
    sessionStorage.setItem("PLACEOS.events.deleted", JSON.stringify(this._deleted()));
  }
  setType(name, state) {
    const filters = this._filters();
    const { shown_types } = filters;
    if (shown_types.includes(name) === state)
      return;
    const new_types = state ? unique([...shown_types, name]) : shown_types.filter((_) => _ !== name);
    this._filters.set(__spreadProps(__spreadValues({}, filters), { shown_types: new_types }));
  }
  /**
   * Show or hide each booking type from the building features. Only the
   * first call for a building changes the filters, so the choices of the
   * user are kept.
   */
  setTypeDefaults(building_id, types) {
    if (this._type_defaults_building === building_id)
      return;
    this._type_defaults_building = building_id;
    for (const [name, state] of Object.entries(types)) {
      this.setType(name, state);
    }
  }
  setBookingsForOthers(state) {
    const filters = this._filters();
    if (filters.show_bookings_for_others === state)
      return;
    this._filters.set(__spreadProps(__spreadValues({}, filters), { show_bookings_for_others: state }));
  }
  isBookingForOtherUser(item) {
    return isBookingForOtherUser(item);
  }
  toggleBookingsForOthers() {
    this.setBookingsForOthers(!this._filters().show_bookings_for_others);
  }
  async toggleType(name, clear = false) {
    const filters = this._filters();
    const { shown_types } = filters;
    if (shown_types && (shown_types.includes(name) || clear)) {
      this._filters.set(__spreadProps(__spreadValues({}, filters), {
        shown_types: shown_types.filter((_) => _ !== name)
      }));
    } else {
      this._filters.set(__spreadProps(__spreadValues({}, filters), {
        shown_types: [...shown_types, name]
      }));
    }
  }
  _loadSpaceBookings() {
    effect(async (onCleanup) => {
      const bld = this._org.active_building();
      if (!this._usesSource("ws") || !this.hasFeature("spaces") || !this._requests_ready() || !bld?.id) {
        this._space_bookings.set([]);
        return;
      }
      let active = true;
      const cleanups = [];
      onCleanup(() => {
        active = false;
        for (const cleanup of cleanups)
          cleanup();
      });
      const spaces = await this._track(requestSpacesForZone(bld.id).toPromise()).catch(() => []);
      if (!active)
        return;
      const events_by_space = [];
      for (const [idx, space] of (spaces || []).entries()) {
        const binding = getModule(space.id, "Bookings").variable("bookings");
        cleanups.push(binding.subscribe((event_list) => {
          events_by_space[idx] = (event_list || []).map((i) => (
            // Without `resources`, the event takes
            // the attendees that are resources or
            // have the email of the space
            new CalendarEvent(__spreadProps(__spreadValues({}, i), {
              resources: void 0,
              system: space
            }))
          ));
          if (active) {
            this._space_bookings.set(flatten(events_by_space));
          }
        }));
      }
    }, { injector: this._injector });
  }
  _loadUserBookings() {
    effect(async () => {
      const bld = this._org.active_building();
      const query = this._query_params_debounced.value();
      if (!this._usesSource("driver") || !this.hasFeature("spaces") || !query || !bld?.id) {
        this._user_bookings.set([]);
        this._setFailed("driver", false);
        return;
      }
      const mod = this._org.module("location_services", "LocationServices");
      let failed = false;
      const list = mod ? await this._track(mod.execute("my_bookings")).catch(() => {
        failed = true;
        return [];
      }) : [];
      this._user_bookings.set((list || []).map((_) => new CalendarEvent(_)));
      this._setFailed("driver", failed);
    }, { injector: this._injector });
  }
  _loadApiEvents() {
    effect(async () => {
      const query_params = this._query_params_debounced.value();
      if (!this._usesSource("api") || !this._canLoadEvents() || !query_params) {
        this._api_events.set([]);
        this._setFailed("api", false);
        return;
      }
      const { date, end_date, period } = query_params;
      const query = this._periodQuery(period, date, end_date);
      let failed = false;
      const list = await this._track(this._eventQuery(query, !!this._settings.get("app.events.use_bookings"))).catch(() => {
        failed = true;
        return [];
      });
      this._api_events.set(list);
      this._setFailed("api", failed);
    }, { injector: this._injector });
  }
  _loadBookingType(type, target, map_list = (list) => list) {
    effect(async () => {
      const query_params = this._query_params_debounced.value();
      if (!this._canLoadBookingType(type) || !query_params) {
        target.set([]);
        return;
      }
      const { date, end_date, period } = query_params;
      const list = await this._track(this._bookingQuery(type, period, date, end_date));
      target.set(map_list(list));
    }, { injector: this._injector });
  }
  /**
   * Replace the asset name of parking bookings with the human readable
   * parking space name/identifier. Without this the booking falls back to
   * showing the raw `asset_id` of the space.
   */
  _resolveParkingNames(list) {
    const spaces = this._injector.get(ParkingService).spaces();
    return list.map((booking) => {
      if (booking.asset_name && booking.asset_name !== booking.asset_id) {
        return booking;
      }
      const space = spaces.find((_) => _.id === booking.asset_id);
      const name = space?.name || space?.identifier;
      if (!name)
        return booking;
      return new Booking(__spreadProps(__spreadValues({}, booking.toJSON()), { asset_name: name }));
    });
  }
  _loadLockers() {
    effect(async () => {
      const bld = this._org.active_building();
      const region = this._org.active_region();
      if (!this._canLoadBookingType("locker") || !this._requests_ready()) {
        this._lockers.set([]);
        return;
      }
      const scope_id = this._settings.get("app.use_region") ? region?.id || this._org.region?.id : bld?.id;
      if (!scope_id) {
        this._lockers.set([]);
        return;
      }
      const lockers = await loadLockerResources(this._org, scope_id);
      const mod = this._org.module("lockers", "LockerLocations");
      const my_lockers = mod ? await mod.execute("lockers_allocated_to_me").catch(() => []) : [];
      this._lockers.set(my_lockers.map((i) => {
        const locker = lockers.find((lkr) => lkr.id === i.locker_id);
        if (!locker && (!i.level || !i.building)) {
          return null;
        }
        return new Booking({
          date: startOfDay(Date.now()).valueOf(),
          duration: 24 * 60 - 1,
          title: "Locker Booking",
          description: i.locker_name,
          booking_type: "locker",
          all_day: true,
          asset_id: locker.map_id,
          asset_name: i.locker_name,
          zones: [...locker.bank?.zones || []],
          extension_data: {}
        });
      }).filter((item) => item));
    }, { injector: this._injector });
  }
  /** Count `request` as in progress until it settles */
  async _track(request) {
    this._pending.update((count) => count + 1);
    try {
      return await request;
    } finally {
      this._pending.update((count) => Math.max(0, count - 1));
    }
  }
  /** `update` does not track the signal, so effects can call this */
  _setFailed(source, failed) {
    this._failed_sources.update((list) => list.includes(source) === failed ? list : failed ? [...list, source] : list.filter((_) => _ !== source));
  }
  _filterUserEvents(list) {
    const user = currentUser();
    const date = this._date();
    return list.filter((_) => isSameDay(_.date, date) && (_.host.toLowerCase() === user.email.toLowerCase() || _.attendees.find((a) => a.email.toLowerCase() === user.email.toLowerCase())) && !_.linked_bookings?.find((b) => b.booking_type === "group-event"));
  }
  _setConfiguredEventSources() {
    const sources_setting = this._settings.get("app.schedule.event_sources");
    if (sources_setting?.length) {
      this._event_sources.set(sources_setting);
    } else {
      const legacy_source = this._settings.get("app.schedule.use_driver") ? "driver" : this._settings.get("app.schedule.use_websocket") ? "ws" : "api";
      this._event_sources.set([legacy_source]);
    }
  }
  _periodQuery(period, date, end_date) {
    return {
      period_start: getUnixTime(period === "range" || period === "day" ? startOfDay(date) : startOfWeek(date, {
        weekStartsOn: this.offset_weekday
      })),
      period_end: getUnixTime(period === "range" ? endOfDay(end_date || date) : period === "day" ? endOfDay(date) : endOfWeek(date, {
        weekStartsOn: this.offset_weekday
      }))
    };
  }
  /**
   * Events for the period, from the calendar API, or from room bookings
   * when `use_bookings` is set. Identical requests in flight share one
   * response. Rejects only when the calendar API request fails.
   */
  _eventQuery(query, use_bookings) {
    const key = JSON.stringify(__spreadProps(__spreadValues({}, query), { use_bookings }));
    const existing = this._event_query_requests.get(key);
    if (existing)
      return existing;
    const request = (use_bookings ? queryAllBookings(__spreadProps(__spreadValues({}, query), { type: "room" })).then((list) => list.map((i) => newCalendarEventFromBooking(i))).catch(() => []) : queryEventsOrThrow(__spreadValues({}, query))).finally(() => this._event_query_requests.delete(key));
    this._event_query_requests.set(key, request);
    return request;
  }
  _bookingQuery(type, period, date, end_date) {
    const query = __spreadProps(__spreadValues({}, this._periodQuery(period, date, end_date)), {
      type,
      include_checked_out: true,
      include_booked_by: true,
      include_deleted: true,
      // Recurring series only expand cancelled instances when the
      // `deleted` flag is also set. Without it a cancelled day of a
      // multi-day parking booking is dropped from the response.
      deleted: true
    });
    const key = JSON.stringify(query);
    const existing = this._booking_query_requests.get(key);
    if (existing)
      return existing;
    const request = queryAllBookings(query).then((list) => type === "visitor" ? list.filter((booking) => booking.status !== "cancelled" || !booking.extension_data?.removed_from_group) : list).catch(() => []).finally(() => this._booking_query_requests.delete(key));
    this._booking_query_requests.set(key, request);
    return request;
  }
  async _checkCancel() {
    const user = currentUser();
    if (!user?.id)
      return;
    const is_home = AWAY_LOCATIONS.includes(user.location);
    const auto_release = this._settings.get("app.auto_release");
    if (!auto_release || !is_home || !(auto_release.time_after || auto_release.time_before) || !auto_release.resources?.length) {
      return;
    }
    for (const type of auto_release.resources) {
      if (!this._canLoadBookingType(type))
        continue;
      const time_after = auto_release[`${type}_time_after`] || auto_release.time_after;
      const time_before = Math.min(60, auto_release[`${type}_time_before`] || auto_release.time_before || 0);
      const bookings = await queryBookings({
        period_start: getUnixTime(startOfMinute(Date.now())),
        period_end: getUnixTime(addMinutes(Date.now(), (time_after || 5) + time_before)),
        type
      });
      const check_block = (time_after || 0) + time_before;
      for (const booking of bookings) {
        if (this._ignore_cancel.includes(booking.id) || booking.checked_in || booking.rejected) {
          continue;
        }
        const start_time = booking.is_all_day ? setHours(booking.date, auto_release.all_day_start) : booking.date;
        const diff = differenceInMinutes(addMinutes(start_time, time_after || 0), Date.now());
        if (diff > check_block || diff < 0)
          continue;
        const time = addMinutes(start_time, time_after || 0);
        const close_after = differenceInMilliseconds(time.getTime() + 60 * 1e3, Date.now());
        const is_parking = type === "parking";
        this._dialog.closeAll();
        const result = await openConfirmModal({
          title: is_parking ? i18n("APP.WORKPLACE.AUTO_RELEASE_PARKING_TITLE") : i18n("APP.WORKPLACE.AUTO_RELEASE_TITLE", {
            type
          }),
          content: i18n(is_parking ? "APP.WORKPLACE.AUTO_RELEASE_PARKING_MSG" : "APP.WORKPLACE.AUTO_RELEASE_MSG", {
            name: booking.asset_name || booking.title,
            start: format(booking.date, this._settings.time_format),
            end: format(time, this._settings.time_format)
          }),
          icon: { content: "event_busy" },
          confirm_text: i18n("APP.WORKPLACE.AUTO_RELEASE_KEEP"),
          close_delay: close_after
        }, this._dialog);
        if (result.reason !== "done") {
          this._ignore_cancel.push(booking.id);
          continue;
        }
        result.loading(i18n("APP.WORKPLACE.CODE_CHECKING_IN"));
        await setBookingCheckedIn(booking, true).catch(() => notifyError(i18n("BOOKINGS.CHECK_IN_ERROR")));
        result.close();
      }
    }
  }
  ///////////////////////////////////////////////////////////////
  async edit(event) {
    this._router.navigate(["/book", "meeting", "form"]);
    if (event.creator !== event.mailbox) {
      event = (await queryEvents({
        period_start: event.event_start,
        period_end: event.event_end,
        ical_uid: event.ical_uid
      })).find((_) => _.ical_uid === event.ical_uid) || event;
    }
    const resources = event.resources?.length ? event.resources : event.system ? [event.system] : [];
    if (resources.length) {
      const full_resources = await Promise.all(resources.map(async (resource2) => {
        const lookup_key = resource2.email || resource2.id;
        if (!lookup_key)
          return resource2;
        let space = this._spaces.find(lookup_key);
        if (!space) {
          try {
            await this._spaces.loadSpace(lookup_key);
            space = this._spaces.find(lookup_key);
          } catch (err) {
            console.warn(`Failed to load space ${lookup_key}:`, err);
          }
        }
        return space || resource2;
      }));
      event = new CalendarEvent(__spreadProps(__spreadValues({}, event.toJSON()), {
        resources: full_resources
      }));
    }
    setTimeout(() => this._event_form.newForm(event), 300);
  }
  editBooking(event) {
    const booking_type = `${event.booking_type || ""}`.trim() || event.type;
    this._router.navigate(["/book", `${event.type}`]);
    this._booking_form.newForm(booking_type, event);
    if (booking_type === "visitor")
      return;
    setTimeout(() => {
      this._booking_form.model.update((m) => __spreadProps(__spreadValues({}, m), {
        resources: [
          {
            id: event.asset_id,
            name: event.asset_name || event.description
          }
        ],
        asset_id: event.asset_id
      }));
    }, 100);
  }
  async remove(item, remove_series = false) {
    const time = format(item.date, `dd MMM yyyy ${this._settings.time_format}`);
    const resource_name = item instanceof CalendarEvent ? item.title || item.space?.display_name : item.title || item.asset_name || item.asset_id;
    const resp = await openConfirmModal({
      title: i18n(remove_series ? "BOOKINGS.REMOVE_SERIES_TITLE" : "BOOKINGS.ACTION_DELETE", { name: resource_name, time }),
      content: i18n(remove_series ? "APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_MSG" : "APP.WORKPLACE.SCHEDULE_REMOVE_MSG", { name: resource_name, time }),
      icon: { content: "delete" }
    }, this._dialog);
    if (resp.reason !== "done")
      return;
    if (item instanceof CalendarEvent && !item.from_bookings && item.creator !== item.mailbox) {
      item = (await queryEvents({
        period_start: item.event_start,
        period_end: item.event_end,
        ical_uid: item.ical_uid
      })).find((_) => _.ical_uid === item.ical_uid) || item;
    }
    resp.loading(i18n(remove_series ? "APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_LOADING" : "BOOKINGS.REMOVE_LOADING"));
    const event = item instanceof CalendarEvent ? item : void 0;
    const instance = item instanceof Booking ? item.instance : void 0;
    const options = {
      calendar: this._settings.get("app.events.use_bookings") ? null : event?.calendar || currentUser()?.email,
      system_id: event?.system?.id,
      instance: remove_series ? void 0 : !!instance,
      start_time: instance || void 0
    };
    await (event && !event.from_bookings ? removeEvent : removeBooking)(remove_series ? event?.recurring_event_id || item.id : item.id, options).catch(async (e) => {
      notifyError(i18n(remove_series ? "APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_ERROR" : "BOOKINGS.REMOVE_ERROR", { error: await responseErrorMessage(e) }));
      resp.close();
      throw e;
    });
    notifySuccess(i18n(remove_series ? "APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_SUCCESS" : "BOOKINGS.REMOVE_SUCCESS"));
    if (item instanceof CalendarEvent)
      this.removeItem(item);
    else
      this.triggerPoll();
    this._dialog.closeAll();
  }
  async end(item) {
    const now = Date.now();
    const resource_name = item.asset_name || item.asset_id;
    if (isAfter(now, item.date_end)) {
      notifyError(i18n("APP.WORKPLACE.SCHEDULE_END_ALREADY_ENDED_ERROR"));
      return;
    }
    if (isBefore(now, item.date)) {
      return this.remove(item);
    }
    const time = format(item.date, `dd MMM yyyy ${this._settings.time_format}`);
    const resp = await openConfirmModal({
      title: i18n("BOOKINGS.ACTION_END"),
      content: i18n("APP.WORKPLACE.SCHEDULE_END_MSG", {
        name: resource_name,
        time
      }),
      icon: { content: "event_busy" }
    }, this._dialog);
    if (resp.reason !== "done")
      return;
    resp.loading(i18n("APP.WORKPLACE.SCHEDULE_END_LOADING"));
    const promise = setBookingCheckedIn(item, false).catch(async (e) => {
      notifyError(i18n("APP.WORKPLACE.SCHEDULE_END_ERROR", {
        error: await responseErrorMessage(e)
      }));
      resp.close();
      throw e;
    });
    await promise;
    notifySuccess(i18n("BOOKINGS.CHECK_OUT_SUCCESS"));
    this.triggerPoll();
    this._dialog.closeAll();
  }
  static {
    this.\u0275fac = function ScheduleStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScheduleStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ScheduleStateService, factory: _ScheduleStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScheduleStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// apps/workplace/src/app/components/nav-routes.ts
function navRoutes() {
  const payments = inject(PaymentsService);
  const user = userSignal();
  const feature_list = settingSignal("features", []);
  const feature_groups = settingSignal("feature_groups", {});
  const default_page = settingSignal("default_route", "/landing");
  const menu_embeds = settingSignal("menu_embeds", []);
  const features = computed(
    () => {
      const groups = user().groups;
      const limits = feature_groups();
      return feature_list().filter((name) => (!limits[name]?.length || limits[name].find((_) => groups.includes(_))) && (name !== "payments" || payments.is_enabled()));
    },
    ...ngDevMode ? [{ debugName: "features" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const routes = computed(
    () => [
      {
        id: "home",
        route: default_page(),
        icon: "home",
        name: i18n("APP.WORKPLACE.MENU_HOME")
      },
      ...FEATURE_MENU_ITEMS.map((item) => ({
        id: item.id,
        route: item.route,
        icon: item.icon,
        name: i18n(item.name)
      })),
      ...menu_embeds().filter((item) => item?.id && item?.name && item?.url).map((item) => ({
        id: `embed-${item.id}`,
        route: item.external ? item.url : `/embedded/${encodeURIComponent(item.id)}`,
        url: item.external ? item.url : void 0,
        icon: item.icon || "open_in_browser",
        name: item.name,
        embed: true,
        external: !!item.external
      }))
    ],
    ...ngDevMode ? [{ debugName: "routes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const visible_routes = computed(
    () => {
      const active = features();
      return routes().filter((route) => route.embed || route.id === "home" || active.includes(route.id));
    },
    ...ngDevMode ? [{ debugName: "visible_routes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  return { default_page, features, routes, visible_routes };
}

// libs/explore/src/lib/explore-search.service.ts
var EMERGENCY_CONTACTS_CATEGORY_NAME = "_EMERGENCY_CONTACTS_";
var ASCENDING_NAME_SORTER = new Intl.Collator(void 0, {
  numeric: true,
  sensitivity: "base"
});
function queryAssetCategoriesLocal(query = {}) {
  return asset_categories_exports.query(query).then(orThrow).then((_) => [..._]);
}
function queryAssetTypesLocal(query = {}) {
  return asset_types_exports.query(query).then(orThrow).then((_) => [..._]);
}
function queryAssetsLocal(query = {}) {
  return assets_exports.query(query).then(orThrow).then((_) => [..._]);
}
var TYPES = ["space", "feature", "contact", "user"];
function typeIndex(item) {
  return TYPES.indexOf(item.is_role ? "contact" : item.type);
}
function deskSearchResult(desk) {
  const map_id = desk.map_id || desk.id;
  return {
    id: map_id,
    type: "feature",
    email: desk.assigned_to,
    description: map_id,
    name: desk.name || map_id,
    zone: desk.zone?.id || ""
  };
}
function compareSearchResultsAscending(item_a, item_b) {
  return ASCENDING_NAME_SORTER.compare(item_a.name || "", item_b.name || "") || ASCENDING_NAME_SORTER.compare(item_a.description || "", item_b.description || "") || typeIndex(item_a) - typeIndex(item_b);
}
function sortGlobalSearchResults(results, local_zones) {
  const local_zone_set = new Set(local_zones.filter((_) => !!_));
  const local_contacts = results.filter((_) => _.is_role && !!_.zone && local_zone_set.has(_.zone || "")).sort(compareSearchResultsAscending);
  const remaining_results = results.filter((_) => !(_.is_role && !!_.zone && local_zone_set.has(_.zone || ""))).sort(compareSearchResultsAscending);
  return [...local_contacts, ...remaining_results];
}
var ExploreSearchService = class _ExploreSearchService {
  /** Extract zones from in-progress bookings */
  _getInProgressZones(bookings) {
    if (!bookings?.length)
      return [];
    const zones = [];
    for (const booking of bookings) {
      if (booking instanceof CalendarEvent) {
        if (booking.system?.zones?.length) {
          zones.push(...booking.system.zones);
        }
        booking.resources?.forEach((r) => {
          if (r.zones?.length) {
            zones.push(...r.zones);
          }
        });
      } else if (booking instanceof Booking) {
        if (booking.zones?.length) {
          zones.push(...booking.zones);
        }
      }
    }
    return zones.filter((z) => this._org.levelWithID([z]));
  }
  _getPriorityZones(bookings, current_level_id) {
    return Array.from(/* @__PURE__ */ new Set([
      ...current_level_id ? [current_level_id] : [],
      ...this._getInProgressZones(bookings)
    ]));
  }
  hideItem(name) {
    const hide_items = this._settings.get("app.hide_global_search_items") || [];
    return hide_items.includes(name);
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._maps_people = inject(MapsPeopleService);
    this._state = inject(ExploreStateService);
    this._injector = inject(Injector);
    this._initialised = this._org.initialised;
    this._building = this._org.active_building;
    this._maps_people_available = this._maps_people.available;
    this._in_progress_bookings = signal(
      [],
      ...ngDevMode ? [{ debugName: "_in_progress_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._emergency_contacts = signal(
      [],
      ...ngDevMode ? [{ debugName: "_emergency_contacts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "_filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._debounced_filter = debounced(this._filter, 400);
    this._slow_debounced_filter = debounced(this._filter, 1e3);
    this.emergency_contacts = this._emergency_contacts.asReadonly();
    this._asset_based_contacts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_asset_based_contacts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building() || void 0,
      loader: async ({ params: bld }) => {
        const categories = await queryAssetCategoriesLocal().catch(() => []);
        const category = categories.find((c) => c.name === EMERGENCY_CONTACTS_CATEGORY_NAME) || null;
        if (!category)
          return [];
        const groups = await queryAssetTypesLocal({
          zone_id: bld.id,
          q: `"${category.name}"`
        }).catch(() => []);
        const asset_type = groups.find((g) => g.name === EMERGENCY_CONTACTS_CATEGORY_NAME && g.category_id === category.id) || null;
        if (!asset_type)
          return [];
        const assets = await queryAssetsLocal({
          zone_id: bld.id,
          type_id: asset_type.id,
          limit: 200
        }).catch(() => []);
        return assets.filter((a) => a.asset_type_id === asset_type.id).map((a) => {
          const zones = [...a.zones || []];
          const zone = this._org.levelWithID(zones) || this._org.buildings.find((_) => zones.includes(_.id));
          const other_data = jsonRecord(a.other_data);
          return {
            id: a.id,
            name: a.identifier || "",
            email: jsonText(other_data["email"]),
            phone: jsonText(other_data["phone"]),
            roles: jsonStrings(other_data["roles"]),
            zone: zone?.id,
            zone_name: zone?.display_name || zone?.name
          };
        });
      }
    }));
    this._legacy_metadata_contacts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_legacy_metadata_contacts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building() || void 0,
      loader: async ({ params: bld }) => {
        const { details } = await metadata_exports.show({ id: bld.id, name: "emergency_contacts" }).then(orThrow).then((data2) => data2["emergency_contacts"] ?? { details: {} }).catch(() => ({
          details: { contacts: [], migrated: false }
        }));
        const data = details;
        if (data?.migrated)
          return [];
        return data?.contacts || [];
      }
    }));
    this._role_assigned_contacts = computed(
      () => {
        const asset_contacts = this._asset_based_contacts.value() ?? [];
        if (asset_contacts.length > 0)
          return asset_contacts;
        return this._legacy_metadata_contacts.value() ?? [];
      },
      ...ngDevMode ? [{ debugName: "_role_assigned_contacts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._user_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ q: this._debounced_filter.value() }),
      loader: ({ params: { q }, abortSignal }) => q?.length > 2 ? this.search_fn(q, abortSignal).catch(() => []) : Promise.resolve([])
    }));
    this._space_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_space_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ q: this._debounced_filter.value() }),
      loader: ({ params: { q } }) => q?.length > 2 ? systems_exports.query({ q, zone_id: [this._org.organisation.id] }).then(orThrowPage).then(({ data }) => data.filter((_) => _.map_id).map((_) => new Space(__spreadProps(__spreadValues({}, _), {
        level: this._org.levelWithID(_.zones)
      })))).catch(() => []) : Promise.resolve([])
    }));
    this._desk_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_desk_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building() || void 0,
      loader: ({ params: bld }) => {
        if (this._settings.get("app.desks.use_assets")) {
          const levels = this._org.levelsForBuilding(bld);
          return queryDeskAssetsInZone(bld.id).then((assets) => assets.map((asset) => deskFromAsset(asset, levels.find((level) => level.id === asset.zone_id)))).catch(() => []);
        }
        return metadata_exports.childrenMetadata({ id: bld.id, name: "desks" }).then(orThrow).then((i) => flatten(i.map((j) => jsonRecords(j.metadata["desks"]?.details).map((k) => new Desk(__spreadProps(__spreadValues({}, k), { zone: j.zone })))))).catch(() => []);
      }
    }));
    this._maps_people_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_maps_people_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({
        available: this._maps_people_available(),
        q: this._slow_debounced_filter.value(),
        bld: this._building()
      }),
      loader: async ({ params: { available, q } }) => {
        const list = available && q.length > 2 ? await mapsindoors?.services.LocationsService.getLocations({ q }) : [];
        return (list || []).map((_) => ({
          id: _.properties?.externalId || _.properties?.roomId || _.roomId || _.id,
          map_id: _.properties?.externalId || _.properties?.roomId || _.roomId || "",
          type: "feature",
          name: _.properties?.name || "",
          description: `${_.properties?.roomId} , Level ${_.properties?.floorName}`
        }));
      }
    }));
    this._map_features = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_map_features" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building() || void 0,
      loader: async () => {
        const data = await metadata_exports.childrenMetadata({
          id: this._org.building.id,
          name: "map_features"
        }).then(orThrow).catch(() => []);
        const list = [];
        for (const item of data) {
          const metadata = item.metadata.map_features;
          if (!metadata)
            continue;
          for (const feature of jsonRecords(metadata.details)) {
            list.push({
              id: jsonText(feature["id"]),
              type: "feature",
              name: jsonText(feature["name"]),
              description: "",
              zone: item.zone
            });
          }
        }
        return list;
      }
    }));
    this._poi_metadata = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_poi_metadata" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._initialised() || void 0,
      loader: () => metadata_exports.show({
        id: this._org.organisation.id,
        name: "points-of-interest"
      }).then(orThrow).then((data) => data["points-of-interest"]).catch((_) => ({ details: {} }))
    }));
    this._poi_list = computed(
      () => {
        const bld = this._building();
        const metadata = this._poi_metadata.value();
        if (!bld?.id || !metadata)
          return [];
        const mapping = metadata.details || {};
        const levels = this._org.levelsForBuilding(bld);
        const list = flatten(levels.map((lvl) => mapping[lvl.id] || []));
        return list.filter((_) => _.can_search);
      },
      ...ngDevMode ? [{ debugName: "_poi_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._points_of_interest = computed(
      () => this._poi_list().map((item) => ({
        id: item.location || item.id,
        type: "feature",
        name: item.name,
        description: "",
        zone: item.level_id
      })),
      ...ngDevMode ? [{ debugName: "_points_of_interest" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_results = computed(
      () => {
        const search = this._filter().toLowerCase();
        const spaces = this._space_search.value() ?? [];
        const desks = this._desk_search.value() ?? [];
        const users = this._user_search.value() ?? [];
        const contacts = this._emergency_contacts();
        const roled_contacts = this._role_assigned_contacts();
        const features = this._map_features.value() ?? [];
        const mapspeople_items = this._maps_people_search.value() ?? [];
        const points_of_interest = this._points_of_interest();
        const current_level = this._state.level();
        const in_progress_bookings = this._in_progress_bookings();
        let results = [];
        if (!this.hideItem("mapspeople"))
          results = results.concat(mapspeople_items);
        if (!this.hideItem("spaces")) {
          results = results.concat(spaces.map((s) => ({
            id: s.id,
            type: "space",
            email: s.email,
            name: s.display_name || s.name,
            description: `Capacity: ${s.capacity} `,
            zone: s.level?.id || ""
          })));
        }
        if (!this.hideItem("desks")) {
          results = results.concat(desks.map(deskSearchResult));
        }
        if (!this.hideItem("emergency_contacts")) {
          results = results.concat(flatten(roled_contacts.map((u) => u.roles.map((role) => ({
            id: u.email,
            type: role || "contact",
            is_role: true,
            name: u.name,
            email: u.email,
            description: u.email,
            zone: u.zone,
            zone_name: u.zone_name
          })))));
        }
        if (!this.hideItem("features")) {
          results = results.concat(features.filter((_) => _.name.toLowerCase().includes(search)).map((s) => ({
            id: s.id,
            type: "feature",
            name: s.name,
            description: "",
            zone: s.zone?.id,
            level_name: s.zone?.display_name || s.zone?.name
          })));
        }
        if (!this.hideItem("points_of_interest"))
          results = results.concat(points_of_interest);
        if (!this.hideItem("contacts")) {
          results = results.concat(contacts.map((u) => ({
            id: u.email,
            type: u.type || "contact",
            is_role: true,
            name: u.name,
            email: u.email,
            description: u.email
          })));
        }
        if (!this.hideItem("users")) {
          results = results.concat(users.map((u) => ({
            id: u.email,
            type: "user",
            name: u.name,
            email: u.email,
            description: u.email
          })));
        }
        results = results.filter((_) => _.name.toLowerCase().includes(search) || _.description.toLowerCase().includes(search) || (_.email || "").toLowerCase().includes(search) || _.type.toLowerCase().includes(search) || _.zone_name?.toLowerCase().includes(search));
        const in_progress_zones = this._getInProgressZones(in_progress_bookings);
        results.sort((a, b) => {
          if (current_level?.id) {
            const a_on_level = a.zone === current_level.id;
            const b_on_level = b.zone === current_level.id;
            if (a_on_level && !b_on_level)
              return -1;
            if (!a_on_level && b_on_level)
              return 1;
          }
          if (in_progress_zones.length > 0) {
            const a_near_booking = in_progress_zones.includes(a.zone);
            const b_near_booking = in_progress_zones.includes(b.zone);
            if (a_near_booking && !b_near_booking)
              return -1;
            if (!a_near_booking && b_near_booking)
              return 1;
          }
          return typeIndex(a) - typeIndex(b) || a.name.localeCompare(b.name);
        });
        return results;
      },
      ...ngDevMode ? [{ debugName: "search_results" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.global_search_results = computed(
      () => sortGlobalSearchResults(this.search_results(), this._getPriorityZones(this._in_progress_bookings(), this._state.level()?.id)),
      ...ngDevMode ? [{ debugName: "global_search_results" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._filter() !== this._debounced_filter.value() || this._user_search.isLoading() || this._space_search.isLoading(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_fn = (q, signal2) => this._settings.get("app.basic_user_search") ? users_exports.query({ q, authority_id: authority()?.id }).then(orThrowPage).then((_) => _.data) : searchStaff(q, { signal: signal2 });
    this.init();
  }
  async init() {
    await firstValueWhere(this._initialised, (_) => !!_, this._injector);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { is_public } = this._state.options();
    if (is_public)
      return;
    const mod = this._org.module("location_services", "LocationServices");
    if (mod) {
      const binding = mod.variable("emergency_contacts");
      binding.subscribe((contacts_map) => {
        const list = [];
        const types = jsonRecord(contacts_map);
        for (const type in types) {
          for (const user of jsonRecords(types[type])) {
            list.push(__spreadProps(__spreadValues({}, user), { type }));
          }
        }
        this._emergency_contacts.set(list);
      });
    }
  }
  setFilter(str) {
    this._filter.set(str);
  }
  /**
   * Set in-progress bookings for proximity-based sorting
   * @param bookings List of bookings/events that are currently in progress
   */
  setInProgressBookings(bookings) {
    this._in_progress_bookings.set(bookings || []);
  }
  static {
    this.\u0275fac = function ExploreSearchService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreSearchService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreSearchService, factory: _ExploreSearchService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSearchService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// apps/workplace/src/app/components/search-palette.component.ts
var _c04 = (a0) => ({ item: a0 });
var _forTrack03 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
function SearchPaletteComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 24);
  }
}
function SearchPaletteComponent_For_12_For_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275listener("click", function SearchPaletteComponent_For_12_For_4_Conditional_0_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.close());
    })("mousemove", function SearchPaletteComponent_For_12_For_4_Conditional_0_Template_a_mousemove_0_listener() {
      \u0275\u0275restoreView(_r3);
      const item_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.active.set(item_r5.index));
    });
    \u0275\u0275elementContainer(1, 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    const row_r6 = \u0275\u0275reference(24);
    \u0275\u0275classProp("selected", item_r5.index === ctx_r3.active());
    \u0275\u0275property("id", "search-palette-" + item_r5.index)("href", item_r5.route, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("aria-selected", item_r5.index === ctx_r3.active());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", row_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction1(7, _c04, item_r5));
  }
}
function SearchPaletteComponent_For_12_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 15);
    \u0275\u0275listener("click", function SearchPaletteComponent_For_12_For_4_Conditional_1_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.close());
    })("mousemove", function SearchPaletteComponent_For_12_For_4_Conditional_1_Template_a_mousemove_0_listener() {
      \u0275\u0275restoreView(_r7);
      const item_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.active.set(item_r5.index));
    });
    \u0275\u0275elementContainer(1, 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    const row_r6 = \u0275\u0275reference(24);
    \u0275\u0275classProp("selected", item_r5.index === ctx_r3.active());
    \u0275\u0275property("id", "search-palette-" + item_r5.index)("routerLink", item_r5.route)("queryParams", item_r5.query);
    \u0275\u0275attribute("aria-selected", item_r5.index === ctx_r3.active());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", row_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction1(8, _c04, item_r5));
  }
}
function SearchPaletteComponent_For_12_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SearchPaletteComponent_For_12_For_4_Conditional_0_Template, 2, 9, "a", 11)(1, SearchPaletteComponent_For_12_For_4_Conditional_1_Template, 2, 10, "a", 12);
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275conditional(item_r5.external ? 0 : 1);
  }
}
function SearchPaletteComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, SearchPaletteComponent_For_12_For_4_Template, 2, 1, null, null, _forTrack1);
  }
  if (rf & 2) {
    const section_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, section_r8.heading), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(section_r8.items);
  }
}
function SearchPaletteComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.SEARCH_EMPTY"), " ");
  }
}
function SearchPaletteComponent_ng_template_23_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().item;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r9.description, " ");
  }
}
function SearchPaletteComponent_ng_template_23_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().item;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, item_r9.badge));
  }
}
function SearchPaletteComponent_ng_template_23_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 21);
    \u0275\u0275text(1, "keyboard_return");
    \u0275\u0275elementEnd();
  }
}
function SearchPaletteComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 17)(3, "div", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, SearchPaletteComponent_ng_template_23_Conditional_5_Template, 2, 1, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, SearchPaletteComponent_ng_template_23_Conditional_6_Template, 3, 3, "span", 20);
    \u0275\u0275conditionalCreate(7, SearchPaletteComponent_ng_template_23_Conditional_7_Template, 2, 0, "icon", 21);
  }
  if (rf & 2) {
    const item_r9 = ctx.item;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r9.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r9.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r9.description ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r9.badge ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r9.index === ctx_r3.active() ? 7 : -1);
  }
}
var MAX_RESULTS = 50;
var TYPE_NAMES = {
  space: "RESOURCE.ROOM",
  user: "COMMON.PERSON",
  contact: "COMMON.PERSON",
  feature: "APP.WORKPLACE.SEARCH_TYPE_FEATURE"
};
var IS_APPLE = /Mac|iPhone|iPad/.test(globalThis.navigator?.userAgent ?? "");
var SEARCH_SHORTCUT = IS_APPLE ? "\u2318K" : "Ctrl K";
function isSearchShortcut(event) {
  const modifier = IS_APPLE ? event.metaKey : event.ctrlKey;
  return modifier && event.key?.toLowerCase() === "k";
}
var RESULT_ICONS = {
  space: "meeting_room",
  user: "person",
  contact: "contact_phone",
  feature: "place"
};
function searchResultQuery(result) {
  if (result.type === "space")
    return { space: result.id };
  if (result.type === "user" || result.is_role)
    return { user: result.id };
  return { locate: result.id, name: result.name, zone: result.zone };
}
var palette_open = signal(
  false,
  ...ngDevMode ? [{ debugName: "palette_open" }] : (
    /* istanbul ignore next */
    []
  )
);
function searchPaletteOpen() {
  return palette_open.asReadonly();
}
function openSearchPalette(dialog, overlay) {
  const open = dialog.openDialogs.find((ref2) => ref2.componentInstance instanceof SearchPaletteComponent);
  if (open)
    return open;
  const ref = dialog.open(SearchPaletteComponent, {
    width: "40rem",
    maxWidth: "calc(100vw - 2rem)",
    panelClass: "search-palette-dialog",
    ariaLabel: i18n("APP.WORKPLACE.GLOBAL_SEARCH_LABEL"),
    positionStrategy: overlay.position().global().centerHorizontally().top("12vh")
  });
  palette_open.set(true);
  ref.closed.subscribe(() => palette_open.set(false));
  return ref;
}
var SearchPaletteComponent = class _SearchPaletteComponent {
  constructor() {
    this._dialog_ref = inject(DialogRef);
    this._router = inject(Router);
    this._service = inject(ExploreSearchService);
    this._schedule = inject(ScheduleStateService);
    this._pages = navRoutes().visible_routes;
    this.filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._service.loading;
    this.active = signal(
      0,
      ...ngDevMode ? [{ debugName: "active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sections = computed(
      () => {
        const text = this.filter().trim().toLowerCase();
        const pages = this._pages().filter((page) => page.name.toLowerCase().includes(text));
        const results = text ? this._service.global_search_results().slice(0, MAX_RESULTS) : [];
        let index = 0;
        const sections = [
          {
            id: "pages",
            heading: "APP.WORKPLACE.SEARCH_PAGES",
            items: pages.map((page) => ({
              index: index++,
              key: `page-${page.id}`,
              name: page.name,
              description: "",
              icon: page.icon,
              badge: "",
              route: page.route,
              external: page.external
            }))
          },
          {
            id: "results",
            heading: "APP.WORKPLACE.SEARCH_PEOPLE_SPACES",
            items: results.map((result) => ({
              index: index++,
              key: `${result.type}-${result.id}`,
              name: result.name,
              description: result.description,
              icon: RESULT_ICONS[result.type] || "search",
              badge: TYPE_NAMES[result.type] || result.type,
              route: "/explore",
              query: searchResultQuery(result)
            }))
          }
        ];
        return sections.filter((section) => section.items.length);
      },
      ...ngDevMode ? [{ debugName: "sections" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.items = computed(
      () => this.sections().flatMap((section) => section.items),
      ...ngDevMode ? [{ debugName: "items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_id = computed(
      () => this.items().length ? `search-palette-${this.active()}` : null,
      ...ngDevMode ? [{ debugName: "active_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const in_progress = this._schedule.bookings().filter((b) => b.state === "in_progress" || b.state === "started");
      this._service.setInProgressBookings(in_progress);
    });
    this._service.setFilter("");
    inject(DestroyRef).onDestroy(() => this._service.setFilter(""));
  }
  setFilter(text) {
    this.filter.set(text);
    this.active.set(0);
    this._service.setFilter(text);
  }
  /** Move the selection with the arrow keys and open it with Enter */
  onKeydown(event) {
    const count = this.items().length;
    if (!count)
      return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      this.active.set((this.active() + step + count) % count);
      document.getElementById(`search-palette-${this.active()}`)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      this.open(this.items()[Math.min(this.active(), count - 1)]);
    }
  }
  open(item) {
    if (item.external) {
      window.open(item.route, "_blank", "noopener,noreferrer");
    } else {
      this._router.navigate([item.route], { queryParams: item.query });
    }
    this.close();
  }
  close() {
    this._dialog_ref.close();
  }
  static {
    this.\u0275fac = function SearchPaletteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchPaletteComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchPaletteComponent, selectors: [["search-palette"]], decls: 25, vars: 10, consts: [["input", ""], ["row", ""], [1, "border-base-200", "flex", "items-center", "gap-3", "border-b", "px-4"], ["aria-hidden", "true", 1, "text-2xl", "opacity-60"], ["name", "search-palette-input", "role", "combobox", "aria-autocomplete", "list", "aria-expanded", "true", "aria-controls", "search-palette-list", 1, "h-14", "w-1/2", "flex-1", "bg-transparent", "text-lg", "outline-hidden", 3, "input", "keydown", "placeholder", "value"], [3, "diameter"], ["id", "search-palette-list", "role", "listbox", 1, "max-h-[min(60vh,28rem)]", "overflow-y-auto", "p-2"], ["empty", "", 1, "p-6", "text-center", "opacity-60"], ["aria-hidden", "true", 1, "border-base-200", "flex", "items-center", "gap-4", "border-t", "px-4", "py-2", "text-xs", "opacity-60"], [1, "flex", "items-center", "gap-1"], ["role", "presentation", 1, "px-3", "pt-2", "pb-1", "text-xs", "font-medium", "opacity-60"], ["role", "option", "target", "_blank", "rel", "noopener noreferrer", 3, "id", "selected", "href"], ["role", "option", 3, "id", "selected", "routerLink", "queryParams"], ["role", "option", "target", "_blank", "rel", "noopener noreferrer", 3, "click", "mousemove", "id", "href"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], ["role", "option", 3, "click", "mousemove", "id", "routerLink", "queryParams"], ["aria-hidden", "true", 1, "text-xl", "opacity-70"], [1, "min-w-0", "flex-1"], [1, "truncate"], [1, "truncate", "text-xs", "opacity-60"], ["badge", "", 1, "border-base-300", "rounded", "border", "px-2", "py-0.5", "text-xs", "capitalize"], ["aria-hidden", "true", 1, "text-lg", "opacity-60"]], template: function SearchPaletteComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2)(1, "icon", 3);
        \u0275\u0275text(2, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "input", 4, 0);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275listener("input", function SearchPaletteComponent_Template_input_input_3_listener() {
          \u0275\u0275restoreView(_r1);
          const input_r2 = \u0275\u0275reference(4);
          return \u0275\u0275resetView(ctx.setFilter(input_r2.value));
        })("keydown", function SearchPaletteComponent_Template_input_keydown_3_listener($event) {
          return ctx.onKeydown($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, SearchPaletteComponent_Conditional_7_Template, 1, 1, "app-spinner", 5);
        \u0275\u0275elementStart(8, "kbd");
        \u0275\u0275text(9, "esc");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 6);
        \u0275\u0275repeaterCreate(11, SearchPaletteComponent_For_12_Template, 5, 3, null, null, _forTrack03);
        \u0275\u0275conditionalCreate(13, SearchPaletteComponent_Conditional_13_Template, 3, 3, "div", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 8)(15, "span", 9)(16, "kbd");
        \u0275\u0275text(17, "\u2191");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "kbd");
        \u0275\u0275text(19, "\u2193");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "span", 9)(21, "kbd");
        \u0275\u0275text(22, "\u21B5");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(23, SearchPaletteComponent_ng_template_23_Template, 8, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(5, 6, "APP.WORKPLACE.GLOBAL_SEARCH"))("value", ctx.filter());
        \u0275\u0275attribute("aria-activedescendant", ctx.active_id())("aria-label", \u0275\u0275pipeBind1(6, 8, "APP.WORKPLACE.GLOBAL_SEARCH_LABEL"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.loading() ? 7 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.sections());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.items().length && !ctx.loading() ? 13 : -1);
      }
    }, dependencies: [
      IconComponent,
      NgTemplateOutlet,
      RouterModule,
      RouterLink,
      SpinnerComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\na[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-height: 3rem;\n  padding: 0.375rem 0.75rem;\n  border-radius: 0.5rem;\n}\na.selected[_ngcontent-%COMP%] {\n  background-color: var(--%NS%base-200);\n}\nkbd[_ngcontent-%COMP%] {\n  min-width: 1.5rem;\n  padding: 0.125rem 0.375rem;\n  border: 1px solid var(--%NS%base-300);\n  border-radius: 0.25rem;\n  font-family: inherit;\n  font-size: 0.75rem;\n  text-align: center;\n  opacity: 0.8;\n}\n/*# sourceMappingURL=search-palette.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchPaletteComponent, [{
    type: Component,
    args: [{ selector: "search-palette", template: `
        <div class="border-base-200 flex items-center gap-3 border-b px-4">
            <icon class="text-2xl opacity-60" aria-hidden="true">search</icon>
            <!--
                Not ngModel: it reads input only after the first update
                pass of the dialog, so it lost text typed before that pass.
            -->
            <input
                #input
                name="search-palette-input"
                class="h-14 w-1/2 flex-1 bg-transparent text-lg outline-hidden"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="search-palette-list"
                [attr.aria-activedescendant]="active_id()"
                [placeholder]="'APP.WORKPLACE.GLOBAL_SEARCH' | translate"
                [attr.aria-label]="
                    'APP.WORKPLACE.GLOBAL_SEARCH_LABEL' | translate
                "
                [value]="filter()"
                (input)="setFilter(input.value)"
                (keydown)="onKeydown($event)"
            />
            @if (loading()) {
                <app-spinner [diameter]="24" />
            }
            <kbd>esc</kbd>
        </div>
        <div
            id="search-palette-list"
            role="listbox"
            class="max-h-[min(60vh,28rem)] overflow-y-auto p-2"
        >
            @for (section of sections(); track section.id) {
                <div
                    role="presentation"
                    class="px-3 pt-2 pb-1 text-xs font-medium opacity-60"
                >
                    {{ section.heading | translate }}
                </div>
                @for (item of section.items; track item.key) {
                    @if (item.external) {
                        <a
                            role="option"
                            [id]="'search-palette-' + item.index"
                            [attr.aria-selected]="item.index === active()"
                            [class.selected]="item.index === active()"
                            [href]="item.route"
                            target="_blank"
                            rel="noopener noreferrer"
                            (click)="close()"
                            (mousemove)="active.set(item.index)"
                        >
                            <ng-container
                                [ngTemplateOutlet]="row"
                                [ngTemplateOutletContext]="{ item }"
                            />
                        </a>
                    } @else {
                        <a
                            role="option"
                            [id]="'search-palette-' + item.index"
                            [attr.aria-selected]="item.index === active()"
                            [class.selected]="item.index === active()"
                            [routerLink]="item.route"
                            [queryParams]="item.query"
                            (click)="close()"
                            (mousemove)="active.set(item.index)"
                        >
                            <ng-container
                                [ngTemplateOutlet]="row"
                                [ngTemplateOutletContext]="{ item }"
                            />
                        </a>
                    }
                }
            }
            @if (!items().length && !loading()) {
                <div empty class="p-6 text-center opacity-60">
                    {{ 'COMMON.SEARCH_EMPTY' | translate }}
                </div>
            }
        </div>
        <div
            class="border-base-200 flex items-center gap-4 border-t px-4 py-2 text-xs opacity-60"
            aria-hidden="true"
        >
            <span class="flex items-center gap-1">
                <kbd>\u2191</kbd><kbd>\u2193</kbd>
            </span>
            <span class="flex items-center gap-1"><kbd>\u21B5</kbd></span>
        </div>
        <ng-template #row let-item="item">
            <icon class="text-xl opacity-70" aria-hidden="true">{{
                item.icon
            }}</icon>
            <div class="min-w-0 flex-1">
                <div class="truncate">{{ item.name }}</div>
                @if (item.description) {
                    <div class="truncate text-xs opacity-60">
                        {{ item.description }}
                    </div>
                }
            </div>
            @if (item.badge) {
                <span
                    badge
                    class="border-base-300 rounded border px-2 py-0.5 text-xs capitalize"
                    >{{ item.badge | translate }}</span
                >
            }
            @if (item.index === active()) {
                <icon class="text-lg opacity-60" aria-hidden="true"
                    >keyboard_return</icon
                >
            }
        </ng-template>
    `, imports: [
      IconComponent,
      NgTemplateOutlet,
      RouterModule,
      SpinnerComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;8a9699a7bec32edc40b4d2bc709e618d769808f9ca42d616178d6d5ea42c91d3;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/components/search-palette.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n}\na {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-height: 3rem;\n  padding: 0.375rem 0.75rem;\n  border-radius: 0.5rem;\n}\na.selected {\n  background-color: var(--base-200);\n}\nkbd {\n  min-width: 1.5rem;\n  padding: 0.125rem 0.375rem;\n  border: 1px solid var(--base-300);\n  border-radius: 0.25rem;\n  font-family: inherit;\n  font-size: 0.75rem;\n  text-align: center;\n  opacity: 0.8;\n}\n/*# sourceMappingURL=search-palette.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchPaletteComponent, { className: "SearchPaletteComponent", filePath: "apps/workplace/src/app/components/search-palette.component.ts", lineNumber: 275 });
})();

export {
  DeskHeightPresetsComponent,
  UserControlsSidebarComponent,
  NavLayoutService,
  FEATURE_MENU_ITEMS,
  navRoutes,
  isBookingForOtherUser,
  SCHEDULE_FILTER_TYPES,
  bookingTypeCounts,
  SCHEDULE_STATUS_LABELS,
  bookedForLabel,
  itemEnd,
  overlapsDay,
  ScheduleStateService,
  SEARCH_SHORTCUT,
  isSearchShortcut,
  searchPaletteOpen,
  openSearchPalette
};
//# debugId=4eec5424-4c95-5042-88c9-51b6f8a13c15
//# sourceMappingURL=chunk-WIZ3YZGO.js.map
