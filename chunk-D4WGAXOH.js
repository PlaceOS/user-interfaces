import {
  notifyWarn
} from "./chunk-4DOPOL5G.js";
import {
  Injectable,
  effect,
  first,
  lastValueFrom,
  setClassMetadata,
  signal,
  take,
  untracked,
  ɵɵdefineInjectable
} from "./chunk-6ACOTTYN.js";
import {
  __export,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/constants.js
var daysInYear = 365.2425;
var maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1e3;
var minTime = -maxTime;
var millisecondsInWeek = 6048e5;
var millisecondsInDay = 864e5;
var millisecondsInMinute = 6e4;
var millisecondsInHour = 36e5;
var millisecondsInSecond = 1e3;
var minutesInMonth = 43200;
var minutesInDay = 1440;
var secondsInHour = 3600;
var secondsInDay = secondsInHour * 24;
var secondsInWeek = secondsInDay * 7;
var secondsInYear = secondsInDay * daysInYear;
var secondsInMonth = secondsInYear / 12;
var secondsInQuarter = secondsInMonth * 3;
var constructFromSymbol = /* @__PURE__ */ Symbol.for("constructDateFrom");

// node_modules/date-fns/constructFrom.js
function constructFrom(date, value) {
  if (typeof date === "function") return date(value);
  if (date && typeof date === "object" && constructFromSymbol in date)
    return date[constructFromSymbol](value);
  if (date instanceof Date) return new date.constructor(value);
  return new Date(value);
}

// node_modules/date-fns/toDate.js
function toDate(argument, context) {
  return constructFrom(context || argument, argument);
}

// node_modules/date-fns/startOfDay.js
function startOfDay(date, options) {
  const _date = toDate(date, options?.in);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/endOfDay.js
function endOfDay(date, options) {
  const _date = toDate(date, options?.in);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

// node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var formatDistanceLocale = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
};
var formatDistance = (token, count, options) => {
  let result;
  const tokenValue = formatDistanceLocale[token];
  if (typeof tokenValue === "string") {
    result = tokenValue;
  } else if (count === 1) {
    result = tokenValue.one;
  } else {
    result = tokenValue.other.replace("{{count}}", count.toString());
  }
  if (options?.addSuffix) {
    if (options.comparison && options.comparison > 0) {
      return "in " + result;
    } else {
      return result + " ago";
    }
  }
  return result;
};

// node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function buildFormatLongFn(args) {
  return (options = {}) => {
    const width = options.width ? String(options.width) : args.defaultWidth;
    const format3 = args.formats[width] || args.formats[args.defaultWidth];
    return format3;
  };
}

// node_modules/date-fns/locale/en-US/_lib/formatLong.js
var dateFormats = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
};
var timeFormats = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
};
var dateTimeFormats = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
};
var formatLong = {
  date: buildFormatLongFn({
    formats: dateFormats,
    defaultWidth: "full"
  }),
  time: buildFormatLongFn({
    formats: timeFormats,
    defaultWidth: "full"
  }),
  dateTime: buildFormatLongFn({
    formats: dateTimeFormats,
    defaultWidth: "full"
  })
};

// node_modules/date-fns/locale/en-US/_lib/formatRelative.js
var formatRelativeLocale = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
};
var formatRelative = (token, _date, _baseDate, _options) => formatRelativeLocale[token];

// node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function buildLocalizeFn(args) {
  return (value, options) => {
    const context = options?.context ? String(options.context) : "standalone";
    let valuesArray;
    if (context === "formatting" && args.formattingValues) {
      const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
      const width = options?.width ? String(options.width) : defaultWidth;
      valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
    } else {
      const defaultWidth = args.defaultWidth;
      const width = options?.width ? String(options.width) : args.defaultWidth;
      valuesArray = args.values[width] || args.values[defaultWidth];
    }
    const index = args.argumentCallback ? args.argumentCallback(value) : value;
    return valuesArray[index];
  };
}

// node_modules/date-fns/locale/en-US/_lib/localize.js
var eraValues = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
};
var quarterValues = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
};
var monthValues = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
};
var dayValues = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
};
var dayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
};
var formattingDayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
};
var ordinalNumber = (dirtyNumber, _options) => {
  const number2 = Number(dirtyNumber);
  const rem100 = number2 % 100;
  if (rem100 > 20 || rem100 < 10) {
    switch (rem100 % 10) {
      case 1:
        return number2 + "st";
      case 2:
        return number2 + "nd";
      case 3:
        return number2 + "rd";
    }
  }
  return number2 + "th";
};
var localize = {
  ordinalNumber,
  era: buildLocalizeFn({
    values: eraValues,
    defaultWidth: "wide"
  }),
  quarter: buildLocalizeFn({
    values: quarterValues,
    defaultWidth: "wide",
    argumentCallback: (quarter) => quarter - 1
  }),
  month: buildLocalizeFn({
    values: monthValues,
    defaultWidth: "wide"
  }),
  day: buildLocalizeFn({
    values: dayValues,
    defaultWidth: "wide"
  }),
  dayPeriod: buildLocalizeFn({
    values: dayPeriodValues,
    defaultWidth: "wide",
    formattingValues: formattingDayPeriodValues,
    defaultFormattingWidth: "wide"
  })
};

// node_modules/date-fns/locale/_lib/buildMatchFn.js
function buildMatchFn(args) {
  return (string2, options = {}) => {
    const width = options.width;
    const matchPattern = width && args.matchPatterns[width] || args.matchPatterns[args.defaultMatchWidth];
    const matchResult = string2.match(matchPattern);
    if (!matchResult) {
      return null;
    }
    const matchedString = matchResult[0];
    const parsePatterns = width && args.parsePatterns[width] || args.parsePatterns[args.defaultParseWidth];
    const key = Array.isArray(parsePatterns) ? findIndex(parsePatterns, (pattern) => pattern.test(matchedString)) : (
      // [TODO] -- I challenge you to fix the type
      findKey(parsePatterns, (pattern) => pattern.test(matchedString))
    );
    let value;
    value = args.valueCallback ? args.valueCallback(key) : key;
    value = options.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      options.valueCallback(value)
    ) : value;
    const rest = string2.slice(matchedString.length);
    return { value, rest };
  };
}
function findKey(object2, predicate) {
  for (const key in object2) {
    if (Object.prototype.hasOwnProperty.call(object2, key) && predicate(object2[key])) {
      return key;
    }
  }
  return void 0;
}
function findIndex(array2, predicate) {
  for (let key = 0; key < array2.length; key++) {
    if (predicate(array2[key])) {
      return key;
    }
  }
  return void 0;
}

// node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function buildMatchPatternFn(args) {
  return (string2, options = {}) => {
    const matchResult = string2.match(args.matchPattern);
    if (!matchResult) return null;
    const matchedString = matchResult[0];
    const parseResult = string2.match(args.parsePattern);
    if (!parseResult) return null;
    let value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
    value = options.valueCallback ? options.valueCallback(value) : value;
    const rest = string2.slice(matchedString.length);
    return { value, rest };
  };
}

// node_modules/date-fns/locale/en-US/_lib/match.js
var matchOrdinalNumberPattern = /^(\d+)(th|st|nd|rd)?/i;
var parseOrdinalNumberPattern = /\d+/i;
var matchEraPatterns = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
};
var parseEraPatterns = {
  any: [/^b/i, /^(a|c)/i]
};
var matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
};
var parseQuarterPatterns = {
  any: [/1/i, /2/i, /3/i, /4/i]
};
var matchMonthPatterns = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
};
var parseMonthPatterns = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
};
var matchDayPatterns = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
};
var parseDayPatterns = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
};
var matchDayPeriodPatterns = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
};
var parseDayPeriodPatterns = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
};
var match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: matchOrdinalNumberPattern,
    parsePattern: parseOrdinalNumberPattern,
    valueCallback: (value) => parseInt(value, 10)
  }),
  era: buildMatchFn({
    matchPatterns: matchEraPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseEraPatterns,
    defaultParseWidth: "any"
  }),
  quarter: buildMatchFn({
    matchPatterns: matchQuarterPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseQuarterPatterns,
    defaultParseWidth: "any",
    valueCallback: (index) => index + 1
  }),
  month: buildMatchFn({
    matchPatterns: matchMonthPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseMonthPatterns,
    defaultParseWidth: "any"
  }),
  day: buildMatchFn({
    matchPatterns: matchDayPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseDayPatterns,
    defaultParseWidth: "any"
  }),
  dayPeriod: buildMatchFn({
    matchPatterns: matchDayPeriodPatterns,
    defaultMatchWidth: "any",
    parsePatterns: parseDayPeriodPatterns,
    defaultParseWidth: "any"
  })
};

// node_modules/date-fns/locale/en-US.js
var enUS = {
  code: "en-US",
  formatDistance,
  formatLong,
  formatRelative,
  localize,
  match,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};

// node_modules/date-fns/_lib/defaultOptions.js
var defaultOptions = {};
function getDefaultOptions() {
  return defaultOptions;
}

// node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function getTimezoneOffsetInMilliseconds(date) {
  const _date = toDate(date);
  const utcDate = new Date(
    Date.UTC(
      _date.getFullYear(),
      _date.getMonth(),
      _date.getDate(),
      _date.getHours(),
      _date.getMinutes(),
      _date.getSeconds(),
      _date.getMilliseconds()
    )
  );
  utcDate.setUTCFullYear(_date.getFullYear());
  return +date - +utcDate;
}

// node_modules/date-fns/_lib/normalizeDates.js
function normalizeDates(context, ...dates) {
  const normalize2 = constructFrom.bind(
    null,
    context || dates.find((date) => typeof date === "object")
  );
  return dates.map(normalize2);
}

// node_modules/date-fns/differenceInCalendarDays.js
function differenceInCalendarDays(laterDate, earlierDate, options) {
  const [laterDate_, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  const laterStartOfDay = startOfDay(laterDate_);
  const earlierStartOfDay = startOfDay(earlierDate_);
  const laterTimestamp = +laterStartOfDay - getTimezoneOffsetInMilliseconds(laterStartOfDay);
  const earlierTimestamp = +earlierStartOfDay - getTimezoneOffsetInMilliseconds(earlierStartOfDay);
  return Math.round((laterTimestamp - earlierTimestamp) / millisecondsInDay);
}

// node_modules/date-fns/startOfYear.js
function startOfYear(date, options) {
  const date_ = toDate(date, options?.in);
  date_.setFullYear(date_.getFullYear(), 0, 1);
  date_.setHours(0, 0, 0, 0);
  return date_;
}

// node_modules/date-fns/getDayOfYear.js
function getDayOfYear(date, options) {
  const _date = toDate(date, options?.in);
  const diff = differenceInCalendarDays(_date, startOfYear(_date));
  const dayOfYear = diff + 1;
  return dayOfYear;
}

// node_modules/date-fns/startOfWeek.js
function startOfWeek(date, options) {
  const defaultOptions2 = getDefaultOptions();
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const _date = toDate(date, options?.in);
  const day = _date.getDay();
  const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  _date.setDate(_date.getDate() - diff);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/startOfISOWeek.js
function startOfISOWeek(date, options) {
  return startOfWeek(date, __spreadProps(__spreadValues({}, options), { weekStartsOn: 1 }));
}

// node_modules/date-fns/getISOWeekYear.js
function getISOWeekYear(date, options) {
  const _date = toDate(date, options?.in);
  const year = _date.getFullYear();
  const fourthOfJanuaryOfNextYear = constructFrom(_date, 0);
  fourthOfJanuaryOfNextYear.setFullYear(year + 1, 0, 4);
  fourthOfJanuaryOfNextYear.setHours(0, 0, 0, 0);
  const startOfNextYear = startOfISOWeek(fourthOfJanuaryOfNextYear);
  const fourthOfJanuaryOfThisYear = constructFrom(_date, 0);
  fourthOfJanuaryOfThisYear.setFullYear(year, 0, 4);
  fourthOfJanuaryOfThisYear.setHours(0, 0, 0, 0);
  const startOfThisYear = startOfISOWeek(fourthOfJanuaryOfThisYear);
  if (_date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (_date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}

// node_modules/date-fns/startOfISOWeekYear.js
function startOfISOWeekYear(date, options) {
  const year = getISOWeekYear(date, options);
  const fourthOfJanuary = constructFrom(options?.in || date, 0);
  fourthOfJanuary.setFullYear(year, 0, 4);
  fourthOfJanuary.setHours(0, 0, 0, 0);
  return startOfISOWeek(fourthOfJanuary);
}

// node_modules/date-fns/getISOWeek.js
function getISOWeek(date, options) {
  const _date = toDate(date, options?.in);
  const diff = +startOfISOWeek(_date) - +startOfISOWeekYear(_date);
  return Math.round(diff / millisecondsInWeek) + 1;
}

// node_modules/date-fns/getWeekYear.js
function getWeekYear(date, options) {
  const _date = toDate(date, options?.in);
  const year = _date.getFullYear();
  const defaultOptions2 = getDefaultOptions();
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions2.firstWeekContainsDate ?? defaultOptions2.locale?.options?.firstWeekContainsDate ?? 1;
  const firstWeekOfNextYear = constructFrom(options?.in || date, 0);
  firstWeekOfNextYear.setFullYear(year + 1, 0, firstWeekContainsDate);
  firstWeekOfNextYear.setHours(0, 0, 0, 0);
  const startOfNextYear = startOfWeek(firstWeekOfNextYear, options);
  const firstWeekOfThisYear = constructFrom(options?.in || date, 0);
  firstWeekOfThisYear.setFullYear(year, 0, firstWeekContainsDate);
  firstWeekOfThisYear.setHours(0, 0, 0, 0);
  const startOfThisYear = startOfWeek(firstWeekOfThisYear, options);
  if (+_date >= +startOfNextYear) {
    return year + 1;
  } else if (+_date >= +startOfThisYear) {
    return year;
  } else {
    return year - 1;
  }
}

// node_modules/date-fns/startOfWeekYear.js
function startOfWeekYear(date, options) {
  const defaultOptions2 = getDefaultOptions();
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions2.firstWeekContainsDate ?? defaultOptions2.locale?.options?.firstWeekContainsDate ?? 1;
  const year = getWeekYear(date, options);
  const firstWeek = constructFrom(options?.in || date, 0);
  firstWeek.setFullYear(year, 0, firstWeekContainsDate);
  firstWeek.setHours(0, 0, 0, 0);
  const _date = startOfWeek(firstWeek, options);
  return _date;
}

// node_modules/date-fns/getWeek.js
function getWeek(date, options) {
  const _date = toDate(date, options?.in);
  const diff = +startOfWeek(_date, options) - +startOfWeekYear(_date, options);
  return Math.round(diff / millisecondsInWeek) + 1;
}

// node_modules/date-fns/_lib/addLeadingZeros.js
function addLeadingZeros(number2, targetLength) {
  const sign = number2 < 0 ? "-" : "";
  const output = Math.abs(number2).toString().padStart(targetLength, "0");
  return sign + output;
}

// node_modules/date-fns/_lib/format/lightFormatters.js
var lightFormatters = {
  // Year
  y(date, token) {
    const signedYear = date.getFullYear();
    const year = signedYear > 0 ? signedYear : 1 - signedYear;
    return addLeadingZeros(token === "yy" ? year % 100 : year, token.length);
  },
  // Month
  M(date, token) {
    const month = date.getMonth();
    return token === "M" ? String(month + 1) : addLeadingZeros(month + 1, 2);
  },
  // Day of the month
  d(date, token) {
    return addLeadingZeros(date.getDate(), token.length);
  },
  // AM or PM
  a(date, token) {
    const dayPeriodEnumValue = date.getHours() / 12 >= 1 ? "pm" : "am";
    switch (token) {
      case "a":
      case "aa":
        return dayPeriodEnumValue.toUpperCase();
      case "aaa":
        return dayPeriodEnumValue;
      case "aaaaa":
        return dayPeriodEnumValue[0];
      case "aaaa":
      default:
        return dayPeriodEnumValue === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(date, token) {
    return addLeadingZeros(date.getHours() % 12 || 12, token.length);
  },
  // Hour [0-23]
  H(date, token) {
    return addLeadingZeros(date.getHours(), token.length);
  },
  // Minute
  m(date, token) {
    return addLeadingZeros(date.getMinutes(), token.length);
  },
  // Second
  s(date, token) {
    return addLeadingZeros(date.getSeconds(), token.length);
  },
  // Fraction of second
  S(date, token) {
    const numberOfDigits = token.length;
    const milliseconds = date.getMilliseconds();
    const fractionalSeconds = Math.trunc(
      milliseconds * Math.pow(10, numberOfDigits - 3)
    );
    return addLeadingZeros(fractionalSeconds, token.length);
  }
};

// node_modules/date-fns/_lib/format/formatters.js
var dayPeriodEnum = {
  am: "am",
  pm: "pm",
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
};
var formatters = {
  // Era
  G: function(date, token, localize2) {
    const era = date.getFullYear() > 0 ? 1 : 0;
    switch (token) {
      // AD, BC
      case "G":
      case "GG":
      case "GGG":
        return localize2.era(era, { width: "abbreviated" });
      // A, B
      case "GGGGG":
        return localize2.era(era, { width: "narrow" });
      // Anno Domini, Before Christ
      case "GGGG":
      default:
        return localize2.era(era, { width: "wide" });
    }
  },
  // Year
  y: function(date, token, localize2) {
    if (token === "yo") {
      const signedYear = date.getFullYear();
      const year = signedYear > 0 ? signedYear : 1 - signedYear;
      return localize2.ordinalNumber(year, { unit: "year" });
    }
    return lightFormatters.y(date, token);
  },
  // Local week-numbering year
  Y: function(date, token, localize2, options) {
    const signedWeekYear = getWeekYear(date, options);
    const weekYear = signedWeekYear > 0 ? signedWeekYear : 1 - signedWeekYear;
    if (token === "YY") {
      const twoDigitYear = weekYear % 100;
      return addLeadingZeros(twoDigitYear, 2);
    }
    if (token === "Yo") {
      return localize2.ordinalNumber(weekYear, { unit: "year" });
    }
    return addLeadingZeros(weekYear, token.length);
  },
  // ISO week-numbering year
  R: function(date, token) {
    const isoWeekYear = getISOWeekYear(date);
    return addLeadingZeros(isoWeekYear, token.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(date, token) {
    const year = date.getFullYear();
    return addLeadingZeros(year, token.length);
  },
  // Quarter
  Q: function(date, token, localize2) {
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    switch (token) {
      // 1, 2, 3, 4
      case "Q":
        return String(quarter);
      // 01, 02, 03, 04
      case "QQ":
        return addLeadingZeros(quarter, 2);
      // 1st, 2nd, 3rd, 4th
      case "Qo":
        return localize2.ordinalNumber(quarter, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "QQQ":
        return localize2.quarter(quarter, {
          width: "abbreviated",
          context: "formatting"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "QQQQQ":
        return localize2.quarter(quarter, {
          width: "narrow",
          context: "formatting"
        });
      // 1st quarter, 2nd quarter, ...
      case "QQQQ":
      default:
        return localize2.quarter(quarter, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(date, token, localize2) {
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    switch (token) {
      // 1, 2, 3, 4
      case "q":
        return String(quarter);
      // 01, 02, 03, 04
      case "qq":
        return addLeadingZeros(quarter, 2);
      // 1st, 2nd, 3rd, 4th
      case "qo":
        return localize2.ordinalNumber(quarter, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "qqq":
        return localize2.quarter(quarter, {
          width: "abbreviated",
          context: "standalone"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "qqqqq":
        return localize2.quarter(quarter, {
          width: "narrow",
          context: "standalone"
        });
      // 1st quarter, 2nd quarter, ...
      case "qqqq":
      default:
        return localize2.quarter(quarter, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(date, token, localize2) {
    const month = date.getMonth();
    switch (token) {
      case "M":
      case "MM":
        return lightFormatters.M(date, token);
      // 1st, 2nd, ..., 12th
      case "Mo":
        return localize2.ordinalNumber(month + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "MMM":
        return localize2.month(month, {
          width: "abbreviated",
          context: "formatting"
        });
      // J, F, ..., D
      case "MMMMM":
        return localize2.month(month, {
          width: "narrow",
          context: "formatting"
        });
      // January, February, ..., December
      case "MMMM":
      default:
        return localize2.month(month, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(date, token, localize2) {
    const month = date.getMonth();
    switch (token) {
      // 1, 2, ..., 12
      case "L":
        return String(month + 1);
      // 01, 02, ..., 12
      case "LL":
        return addLeadingZeros(month + 1, 2);
      // 1st, 2nd, ..., 12th
      case "Lo":
        return localize2.ordinalNumber(month + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "LLL":
        return localize2.month(month, {
          width: "abbreviated",
          context: "standalone"
        });
      // J, F, ..., D
      case "LLLLL":
        return localize2.month(month, {
          width: "narrow",
          context: "standalone"
        });
      // January, February, ..., December
      case "LLLL":
      default:
        return localize2.month(month, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(date, token, localize2, options) {
    const week = getWeek(date, options);
    if (token === "wo") {
      return localize2.ordinalNumber(week, { unit: "week" });
    }
    return addLeadingZeros(week, token.length);
  },
  // ISO week of year
  I: function(date, token, localize2) {
    const isoWeek = getISOWeek(date);
    if (token === "Io") {
      return localize2.ordinalNumber(isoWeek, { unit: "week" });
    }
    return addLeadingZeros(isoWeek, token.length);
  },
  // Day of the month
  d: function(date, token, localize2) {
    if (token === "do") {
      return localize2.ordinalNumber(date.getDate(), { unit: "date" });
    }
    return lightFormatters.d(date, token);
  },
  // Day of year
  D: function(date, token, localize2) {
    const dayOfYear = getDayOfYear(date);
    if (token === "Do") {
      return localize2.ordinalNumber(dayOfYear, { unit: "dayOfYear" });
    }
    return addLeadingZeros(dayOfYear, token.length);
  },
  // Day of week
  E: function(date, token, localize2) {
    const dayOfWeek = date.getDay();
    switch (token) {
      // Tue
      case "E":
      case "EE":
      case "EEE":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "EEEEE":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "EEEEEE":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      // Tuesday
      case "EEEE":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(date, token, localize2, options) {
    const dayOfWeek = date.getDay();
    const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
    switch (token) {
      // Numerical value (Nth day of week with current locale or weekStartsOn)
      case "e":
        return String(localDayOfWeek);
      // Padded numerical value
      case "ee":
        return addLeadingZeros(localDayOfWeek, 2);
      // 1st, 2nd, ..., 7th
      case "eo":
        return localize2.ordinalNumber(localDayOfWeek, { unit: "day" });
      case "eee":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "eeeee":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "eeeeee":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      // Tuesday
      case "eeee":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(date, token, localize2, options) {
    const dayOfWeek = date.getDay();
    const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
    switch (token) {
      // Numerical value (same as in `e`)
      case "c":
        return String(localDayOfWeek);
      // Padded numerical value
      case "cc":
        return addLeadingZeros(localDayOfWeek, token.length);
      // 1st, 2nd, ..., 7th
      case "co":
        return localize2.ordinalNumber(localDayOfWeek, { unit: "day" });
      case "ccc":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "standalone"
        });
      // T
      case "ccccc":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "standalone"
        });
      // Tu
      case "cccccc":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "standalone"
        });
      // Tuesday
      case "cccc":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(date, token, localize2) {
    const dayOfWeek = date.getDay();
    const isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;
    switch (token) {
      // 2
      case "i":
        return String(isoDayOfWeek);
      // 02
      case "ii":
        return addLeadingZeros(isoDayOfWeek, token.length);
      // 2nd
      case "io":
        return localize2.ordinalNumber(isoDayOfWeek, { unit: "day" });
      // Tue
      case "iii":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "iiiii":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "iiiiii":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      // Tuesday
      case "iiii":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(date, token, localize2) {
    const hours = date.getHours();
    const dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
    switch (token) {
      case "a":
      case "aa":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(date, token, localize2) {
    const hours = date.getHours();
    let dayPeriodEnumValue;
    if (hours === 12) {
      dayPeriodEnumValue = dayPeriodEnum.noon;
    } else if (hours === 0) {
      dayPeriodEnumValue = dayPeriodEnum.midnight;
    } else {
      dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
    }
    switch (token) {
      case "b":
      case "bb":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(date, token, localize2) {
    const hours = date.getHours();
    let dayPeriodEnumValue;
    if (hours >= 17) {
      dayPeriodEnumValue = dayPeriodEnum.evening;
    } else if (hours >= 12) {
      dayPeriodEnumValue = dayPeriodEnum.afternoon;
    } else if (hours >= 4) {
      dayPeriodEnumValue = dayPeriodEnum.morning;
    } else {
      dayPeriodEnumValue = dayPeriodEnum.night;
    }
    switch (token) {
      case "B":
      case "BB":
      case "BBB":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(date, token, localize2) {
    if (token === "ho") {
      let hours = date.getHours() % 12;
      if (hours === 0) hours = 12;
      return localize2.ordinalNumber(hours, { unit: "hour" });
    }
    return lightFormatters.h(date, token);
  },
  // Hour [0-23]
  H: function(date, token, localize2) {
    if (token === "Ho") {
      return localize2.ordinalNumber(date.getHours(), { unit: "hour" });
    }
    return lightFormatters.H(date, token);
  },
  // Hour [0-11]
  K: function(date, token, localize2) {
    const hours = date.getHours() % 12;
    if (token === "Ko") {
      return localize2.ordinalNumber(hours, { unit: "hour" });
    }
    return addLeadingZeros(hours, token.length);
  },
  // Hour [1-24]
  k: function(date, token, localize2) {
    let hours = date.getHours();
    if (hours === 0) hours = 24;
    if (token === "ko") {
      return localize2.ordinalNumber(hours, { unit: "hour" });
    }
    return addLeadingZeros(hours, token.length);
  },
  // Minute
  m: function(date, token, localize2) {
    if (token === "mo") {
      return localize2.ordinalNumber(date.getMinutes(), { unit: "minute" });
    }
    return lightFormatters.m(date, token);
  },
  // Second
  s: function(date, token, localize2) {
    if (token === "so") {
      return localize2.ordinalNumber(date.getSeconds(), { unit: "second" });
    }
    return lightFormatters.s(date, token);
  },
  // Fraction of second
  S: function(date, token) {
    return lightFormatters.S(date, token);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    if (timezoneOffset === 0) {
      return "Z";
    }
    switch (token) {
      // Hours and optional minutes
      case "X":
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`
      case "XXXX":
      case "XX":
        return formatTimezone(timezoneOffset);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XXX`
      case "XXXXX":
      case "XXX":
      // Hours and minutes with `:` delimiter
      default:
        return formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      // Hours and optional minutes
      case "x":
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`
      case "xxxx":
      case "xx":
        return formatTimezone(timezoneOffset);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xxx`
      case "xxxxx":
      case "xxx":
      // Hours and minutes with `:` delimiter
      default:
        return formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (GMT)
  O: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      // Short
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + formatTimezoneShort(timezoneOffset, ":");
      // Long
      case "OOOO":
      default:
        return "GMT" + formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      // Short
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + formatTimezoneShort(timezoneOffset, ":");
      // Long
      case "zzzz":
      default:
        return "GMT" + formatTimezone(timezoneOffset, ":");
    }
  },
  // Seconds timestamp
  t: function(date, token, _localize) {
    const timestamp = Math.trunc(+date / 1e3);
    return addLeadingZeros(timestamp, token.length);
  },
  // Milliseconds timestamp
  T: function(date, token, _localize) {
    return addLeadingZeros(+date, token.length);
  }
};
function formatTimezoneShort(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = Math.trunc(absOffset / 60);
  const minutes = absOffset % 60;
  if (minutes === 0) {
    return sign + String(hours);
  }
  return sign + String(hours) + delimiter + addLeadingZeros(minutes, 2);
}
function formatTimezoneWithOptionalMinutes(offset, delimiter) {
  if (offset % 60 === 0) {
    const sign = offset > 0 ? "-" : "+";
    return sign + addLeadingZeros(Math.abs(offset) / 60, 2);
  }
  return formatTimezone(offset, delimiter);
}
function formatTimezone(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = addLeadingZeros(Math.trunc(absOffset / 60), 2);
  const minutes = addLeadingZeros(absOffset % 60, 2);
  return sign + hours + delimiter + minutes;
}

// node_modules/date-fns/_lib/format/longFormatters.js
var dateLongFormatter = (pattern, formatLong2) => {
  switch (pattern) {
    case "P":
      return formatLong2.date({ width: "short" });
    case "PP":
      return formatLong2.date({ width: "medium" });
    case "PPP":
      return formatLong2.date({ width: "long" });
    case "PPPP":
    default:
      return formatLong2.date({ width: "full" });
  }
};
var timeLongFormatter = (pattern, formatLong2) => {
  switch (pattern) {
    case "p":
      return formatLong2.time({ width: "short" });
    case "pp":
      return formatLong2.time({ width: "medium" });
    case "ppp":
      return formatLong2.time({ width: "long" });
    case "pppp":
    default:
      return formatLong2.time({ width: "full" });
  }
};
var dateTimeLongFormatter = (pattern, formatLong2) => {
  const matchResult = pattern.match(/(P+)(p+)?/) || [];
  const datePattern = matchResult[1];
  const timePattern = matchResult[2];
  if (!timePattern) {
    return dateLongFormatter(pattern, formatLong2);
  }
  let dateTimeFormat;
  switch (datePattern) {
    case "P":
      dateTimeFormat = formatLong2.dateTime({ width: "short" });
      break;
    case "PP":
      dateTimeFormat = formatLong2.dateTime({ width: "medium" });
      break;
    case "PPP":
      dateTimeFormat = formatLong2.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      dateTimeFormat = formatLong2.dateTime({ width: "full" });
      break;
  }
  return dateTimeFormat.replace("{{date}}", dateLongFormatter(datePattern, formatLong2)).replace("{{time}}", timeLongFormatter(timePattern, formatLong2));
};
var longFormatters = {
  p: timeLongFormatter,
  P: dateTimeLongFormatter
};

// node_modules/date-fns/_lib/protectedTokens.js
var dayOfYearTokenRE = /^D+$/;
var weekYearTokenRE = /^Y+$/;
var throwTokens = ["D", "DD", "YY", "YYYY"];
function isProtectedDayOfYearToken(token) {
  return dayOfYearTokenRE.test(token);
}
function isProtectedWeekYearToken(token) {
  return weekYearTokenRE.test(token);
}
function warnOrThrowProtectedError(token, format3, input) {
  const _message = message(token, format3, input);
  console.warn(_message);
  if (throwTokens.includes(token)) throw new RangeError(_message);
}
function message(token, format3, input) {
  const subject = token[0] === "Y" ? "years" : "days of the month";
  return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format3}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}

// node_modules/date-fns/isDate.js
function isDate(value) {
  return value instanceof Date || typeof value === "object" && Object.prototype.toString.call(value) === "[object Date]";
}

// node_modules/date-fns/isValid.js
function isValid(date) {
  return !(!isDate(date) && typeof date !== "number" || isNaN(+toDate(date)));
}

// node_modules/date-fns/format.js
var formattingTokensRegExp = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g;
var longFormattingTokensRegExp = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g;
var escapedStringRegExp = /^'([^]*?)'?$/;
var doubleQuoteRegExp = /''/g;
var unescapedLatinCharacterRegExp = /[a-zA-Z]/;
function format(date, formatStr, options) {
  const defaultOptions2 = getDefaultOptions();
  const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions2.firstWeekContainsDate ?? defaultOptions2.locale?.options?.firstWeekContainsDate ?? 1;
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const originalDate = toDate(date, options?.in);
  if (!isValid(originalDate)) {
    throw new RangeError("Invalid time value");
  }
  let parts = formatStr.match(longFormattingTokensRegExp).map((substring) => {
    const firstCharacter = substring[0];
    if (firstCharacter === "p" || firstCharacter === "P") {
      const longFormatter = longFormatters[firstCharacter];
      return longFormatter(substring, locale.formatLong);
    }
    return substring;
  }).join("").match(formattingTokensRegExp).map((substring) => {
    if (substring === "''") {
      return { isToken: false, value: "'" };
    }
    const firstCharacter = substring[0];
    if (firstCharacter === "'") {
      return { isToken: false, value: cleanEscapedString(substring) };
    }
    if (formatters[firstCharacter]) {
      return { isToken: true, value: substring };
    }
    if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + firstCharacter + "`"
      );
    }
    return { isToken: false, value: substring };
  });
  if (locale.localize.preprocessor) {
    parts = locale.localize.preprocessor(originalDate, parts);
  }
  const formatterOptions = {
    firstWeekContainsDate,
    weekStartsOn,
    locale
  };
  return parts.map((part) => {
    if (!part.isToken) return part.value;
    const token = part.value;
    if (!options?.useAdditionalWeekYearTokens && isProtectedWeekYearToken(token) || !options?.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(token)) {
      warnOrThrowProtectedError(token, formatStr, String(date));
    }
    const formatter = formatters[token[0]];
    return formatter(originalDate, token, locale.localize, formatterOptions);
  }).join("");
}
function cleanEscapedString(input) {
  const matched = input.match(escapedStringRegExp);
  if (!matched) {
    return input;
  }
  return matched[1].replace(doubleQuoteRegExp, "'");
}

// node_modules/date-fns/startOfMinute.js
function startOfMinute(date, options) {
  const date_ = toDate(date, options?.in);
  date_.setSeconds(0, 0);
  return date_;
}

// node_modules/date-fns/getDaysInMonth.js
function getDaysInMonth(date, options) {
  const _date = toDate(date, options?.in);
  const year = _date.getFullYear();
  const monthIndex = _date.getMonth();
  const lastDayOfMonth = constructFrom(_date, 0);
  lastDayOfMonth.setFullYear(year, monthIndex + 1, 0);
  lastDayOfMonth.setHours(0, 0, 0, 0);
  return lastDayOfMonth.getDate();
}

// node_modules/date-fns/setMonth.js
function setMonth(date, month, options) {
  const _date = toDate(date, options?.in);
  const year = _date.getFullYear();
  const day = _date.getDate();
  const midMonth = constructFrom(options?.in || date, 0);
  midMonth.setFullYear(year, month, 15);
  midMonth.setHours(0, 0, 0, 0);
  const daysInMonth = getDaysInMonth(midMonth);
  _date.setMonth(month, Math.min(day, daysInMonth));
  return _date;
}

// node_modules/date-fns/set.js
function set(date, values, options) {
  let _date = toDate(date, options?.in);
  if (isNaN(+_date)) return constructFrom(options?.in || date, NaN);
  if (values.year != null) _date.setFullYear(values.year);
  if (values.month != null) _date = setMonth(_date, values.month);
  if (values.date != null) _date.setDate(values.date);
  if (values.hours != null) _date.setHours(values.hours);
  if (values.minutes != null) _date.setMinutes(values.minutes);
  if (values.seconds != null) _date.setSeconds(values.seconds);
  if (values.milliseconds != null) _date.setMilliseconds(values.milliseconds);
  return _date;
}

// node_modules/@placeos/ts-client/dist/compat/enums.js
var EncryptionLevel = { None: 0, Support: 1, Admin: 2, NeverDisplay: 3 };

// node_modules/@placeos/ts-client/dist/core/pagination.js
var LINK_HEADER_LENGTH_MAX = 8192;
var PAGE_KEYS = ["offset", "cursor", "recurrence"];
function pageInfo(headers) {
  const next_page = parseNextPage(headers.get("link"));
  return {
    total: parseCount(headers.get("x-total-count")),
    // The server ignores `offset` when there is a `cursor`.
    next_offset: next_page?.cursor === void 0 ? next_page?.offset ?? null : null,
    next_page
  };
}
function parseCount(text) {
  if (text === null)
    return null;
  const count = Number(text);
  if (Number.isSafeInteger(count) && count >= 0)
    return count;
  return null;
}
function parseNextPage(header) {
  if (header === null)
    return null;
  if (header.length > LINK_HEADER_LENGTH_MAX)
    return null;
  for (const match2 of header.matchAll(/<([^>]*)>\s*;\s*rel="?next"?\s*(?:,|$)/g)) {
    const target = match2[1] ?? "";
    if (!URL.canParse(target, "http://base.invalid"))
      return null;
    const query13 = new URL(target, "http://base.invalid").searchParams;
    const offset = query13.get("offset");
    const cursor = query13.get("cursor");
    const recurrence = query13.get("recurrence");
    const position = {};
    if (offset !== null) {
      const count = parseCount(offset);
      if (count === null)
        return null;
      position.offset = count;
    }
    if (cursor !== null) {
      if (cursor === "")
        return null;
      position.cursor = cursor;
    }
    if (recurrence !== null) {
      const count = parseCount(recurrence);
      if (count === null)
        return null;
      position.recurrence = count;
    }
    if (position.offset === void 0 && position.cursor === void 0)
      return null;
    return position;
  }
  return null;
}

// node_modules/@placeos/ts-client/dist/compat/result.js
var CallFailed = class extends Error {
  error;
  status;
  constructor(error) {
    super(describe(error));
    this.name = "CallFailed";
    this.error = error;
    this.status = error.kind === "http" || error.kind === "response_invalid" ? error.status : null;
  }
};
function orThrow(result) {
  if (!result.ok)
    throw new CallFailed(result.error);
  return result.value.data;
}
function orThrowPage(result) {
  if (!result.ok)
    throw new CallFailed(result.error);
  const reply = result.value;
  const page = pageInfo(reply.headers);
  const next = reply.next === void 0 || page.next_page === null ? null : () => reply.next?.()?.then(orThrowPage) ?? null;
  return { data: reply.data, total: page.total ?? 0, next_offset: page.next_offset, next };
}
function describe(error) {
  switch (error.kind) {
    case "http":
      return `HTTP ${error.status}${error.message === null ? "" : `: ${error.message}`}`;
    case "response_invalid":
      return `the response is not valid at ${error.path}: expected ${error.expected}`;
    case "timeout":
      return `no response in ${error.timeout_ms} ms`;
    case "network":
      return `network error: ${error.message}`;
    case "response_too_large":
      return `the response is larger than ${error.bytes_max} bytes`;
    case "auth_missing":
      return "no token or credential";
    case "aborted":
      return "aborted";
  }
}

// node_modules/@placeos/ts-client/dist/core/assert.js
function assert(condition, message2) {
  if (!condition)
    throw new Error(`Assertion failed: ${message2}`);
}
function unreachable(value) {
  throw new Error(`Unreachable: ${JSON.stringify(value)}`);
}

// node_modules/@placeos/ts-client/dist/core/log.js
function scopedLog(scope, options) {
  const sink = options.sink;
  const write = (level, args) => {
    if (sink === null)
      return;
    try {
      sink({ scope, level, args });
    } catch {
    }
  };
  return {
    error: (...data) => write("error", data),
    warn: (...data) => write("warn", data),
    info: (...data) => write("info", data),
    debug: (...data) => write("debug", data),
    print: (...data) => write("print", data),
    group: (...label) => write("group", label),
    groupEnd: () => write("group_end", [])
  };
}

// node_modules/@placeos/ts-client/dist/compat/log.js
var SCOPE_NAMES = {
  http: "HTTP",
  auth: "Auth",
  realtime: "WS",
  mock: "HTTP(M)"
};
var COLORS = ["color: #0288D1", "color: #009688", "color: default"];
var METHODS = {
  error: "error",
  warn: "warn",
  info: "info",
  debug: "debug",
  print: "log",
  group: "group",
  group_end: "groupEnd"
};
function createConsoleLog(options = {}) {
  const colors = options.colors ?? true;
  return (entry) => {
    if (!Boolean(Reflect.get(globalThis, "debug")))
      return;
    const method = METHODS[entry.level];
    if (method === "groupEnd") {
      console.groupEnd();
      return;
    }
    const scope = SCOPE_NAMES[entry.scope];
    const [first2, ...rest] = entry.args;
    const message2 = typeof first2 === "string" ? first2 : null;
    const literal2 = message2 !== null && !message2.includes("%");
    const text = message2 === null ? "" : literal2 ? ` ${message2}` : " %s";
    const format3 = colors ? `%c[PlaceOS]%c[${scope}]%c${text}` : `[PlaceOS][${scope}]${text}`;
    const substituted = message2 !== null && !literal2 ? [message2] : [];
    const values = message2 === null ? entry.args : rest;
    console[method](format3, ...colors ? COLORS : [], ...substituted, ...values);
  };
}
var consoleLog = createConsoleLog({ colors: true });

// node_modules/@placeos/ts-client/dist/compat/http-mock.js
var MOCK_ENDPOINTS_MAX = 1e4;
var DELAY_MS_DEFAULT = 300;
var DELAY_VARIANCE_MS_DEFAULT = 100;
var DELAY_MS_MIN = 200;
var handlers = /* @__PURE__ */ new Map();
var log = scopedLog("mock", { sink: consoleLog });
var notFound = (method, url) => {
  log.warn(`404 ${method} ${url}`);
  return Promise.reject(Object.assign(new Error(`Mock endpoint not found: ${method} ${url}`), { status: 404 }));
};
function registerMockEndpoint(options) {
  const key = handlerKey(options.method, options.path);
  assert(handlers.has(key) || handlers.size < MOCK_ENDPOINTS_MAX, "fewer mock endpoints");
  const path_parts = pathParts(options.path);
  const path_structure = path_parts.map((part) => part.startsWith(":") ? part.slice(1) : "");
  const handler = __spreadProps(__spreadValues({}, options), { path_parts, path_structure });
  handlers.set(key, handler);
  log.debug(`+ ${options.method} ${options.path}`);
}
var mockFetch = async (url, init) => {
  const method = verb(init.method);
  const handler = findHandler(method, url);
  if (handler === null) {
    const fallback = notFound(method, url);
    if (fallback === null)
      return fetch(url, init);
    return fallback.then(() => errorResponse(404, "not found"), (error) => thrownResponse(error));
  }
  const request2 = makeRequest(url, handler, method, init.body);
  log.debug(`MATCHED ${method} ${handler.path}`, { url });
  let body;
  let headers;
  try {
    body = await (handler.callback === void 0 ? handler.metadata : handler.callback(request2));
    const raw = typeof handler.headers === "function" ? handler.headers(request2) : handler.headers;
    headers = lowerKeys(raw ?? {});
  } catch (error) {
    return thrownResponse(error);
  }
  await delay(handler, init.signal ?? null);
  if (body === void 0)
    return new Response(null, { status: 204, headers });
  const content_type = headers["content-type"] ?? "application/json";
  const text = typeof body === "string" && !content_type.includes("json") ? body : JSON.stringify(body);
  return new Response(text, {
    status: 200,
    headers: __spreadValues({ "content-type": content_type }, headers)
  });
};
function handlerKey(method, path) {
  return `${method}|${path}`;
}
function pathParts(url) {
  const path = url.replace(/^https?:\/\/[^/]*/, "").split("?")[0] ?? "";
  return path.replace(/^\//, "").split("/");
}
function verb(method) {
  const upper = (method ?? "GET").toUpperCase();
  assert(upper === "GET" || upper === "POST" || upper === "PUT" || upper === "PATCH" || upper === "DELETE", `the mock supports the method ${upper}`);
  return upper;
}
function findHandler(method, url) {
  const parts = pathParts(url);
  for (const handler of handlers.values()) {
    if (handler.method !== method || handler.path_parts.length !== parts.length)
      continue;
    const matches = handler.path_structure.every((parameter, index) => parameter !== "" || handler.path_parts[index] === parts[index]);
    if (matches)
      return handler;
  }
  return null;
}
function makeRequest(url, handler, method, body) {
  const parts = pathParts(url);
  const route_params = {};
  for (const [index, name] of handler.path_structure.entries()) {
    if (name !== "")
      route_params[name] = decodeURIComponent(parts[index] ?? "");
  }
  const query_params = {};
  const query13 = url.split("?")[1] ?? "";
  for (const [key, value] of new URLSearchParams(query13)) {
    if (value !== "")
      query_params[key] = value;
  }
  return {
    url,
    path: handler.path,
    method,
    metadata: handler.metadata,
    route_params,
    query_params,
    body: typeof body === "string" ? parseJson(body) : void 0
  };
}
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
function lowerKeys(headers) {
  const lower = {};
  for (const [key, value] of Object.entries(headers))
    lower[key.toLowerCase()] = value;
  return lower;
}
function thrownResponse(error) {
  const status = typeof error === "object" && error !== null ? Reflect.get(error, "status") : void 0;
  if (typeof status !== "number" || status < 400 || status > 599)
    throw error;
  return errorResponse(status, error instanceof Error ? error.message : String(status));
}
function errorResponse(status, message2) {
  return new Response(JSON.stringify({ error: message2 }), {
    status,
    headers: { "content-type": "application/json" }
  });
}
function delay(handler, signal2) {
  const variance = handler.delay_variance ?? DELAY_VARIANCE_MS_DEFAULT;
  const base = handler.delay ?? DELAY_MS_DEFAULT;
  const ms = Math.max(DELAY_MS_MIN, Math.floor(Math.random() * variance - variance / 2) + base);
  return new Promise((resolve, reject) => {
    const aborted = () => {
      clearTimeout(timer);
      reject(new DOMException("The request was aborted.", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal2?.removeEventListener("abort", aborted);
      resolve();
    }, ms);
    if (signal2?.aborted === true)
      aborted();
    else
      signal2?.addEventListener("abort", aborted, { once: true });
  });
}

// node_modules/@placeos/ts-client/dist/core/schema.js
var SCHEMA_DEPTH_MAX = 64;
var JSON_DEPTH_MAX = 256;
var JSON_NODES_MAX = 1e6;
var INTEGER_RANGES = {
  Int32: { min: -(2 ** 31), max: 2 ** 31 - 1 },
  UInt32: { min: 0, max: 2 ** 32 - 1 },
  Int64: { min: Number.MIN_SAFE_INTEGER, max: Number.MAX_SAFE_INTEGER }
};
function string() {
  return { node: { kind: "string" } };
}
function literal(values) {
  assert(values.length > 0, "a literal schema has at least one value");
  return { node: { kind: "literal", values: new Set(values) } };
}
function integer(format3 = "Int64") {
  const range = INTEGER_RANGES[format3];
  return { node: { kind: "integer", min: range.min, max: range.max } };
}
function number() {
  return { node: { kind: "number" } };
}
function boolean() {
  return { node: { kind: "boolean" } };
}
function json(options = {}) {
  return { node: { kind: "json", decode_text: options.decode_text === true } };
}
function nullable(inner) {
  return { node: { kind: "nullable", inner: inner.node } };
}
function array(items) {
  return { node: { kind: "array", items: items.node } };
}
function tuple(items) {
  assert(items.length > 0, "a tuple has at least one item");
  return { node: { kind: "tuple", items: items.map((item) => item.node) } };
}
function record(values) {
  return { node: { kind: "record", values: values.node } };
}
function object(fields, required = []) {
  return { node: objectNode(fields, new Set(required), /* @__PURE__ */ new Set()) };
}
function parameters(fields, required = []) {
  const required_keys = new Set(required);
  return { node: objectNode(fields, required_keys, required_keys) };
}
function objectNode(fields, required_in_response, required_in_request) {
  const list = [];
  for (const [key, schema] of Object.entries(fields)) {
    assert(key !== "__proto__", "a field is not named __proto__");
    list.push({
      key,
      node: schema.node,
      required_in_response: required_in_response.has(key),
      required_in_request: required_in_request.has(key)
    });
  }
  for (const key of [...required_in_response, ...required_in_request]) {
    assert(Object.hasOwn(fields, key), `the required key "${key}" is a field`);
  }
  return { kind: "object", fields: list, keys: new Set(Object.keys(fields)) };
}
function union(variants) {
  assert(variants.length > 1, "a union has two variants or more");
  return { node: { kind: "union", variants: variants.map((variant) => variant.node) } };
}
function parseResponse(schema, value, options = {}) {
  const failure2 = { expected: "", segments: [] };
  const direction = options.missing_fields === "zero" ? "response_zero" : "response";
  const parsed = walk(schema.node, value, direction, failure2, 0);
  if (parsed === FAIL)
    return { ok: false, error: describeFailure(failure2) };
  return { ok: true, value: parsed };
}
function checkRequest(schema, value) {
  const failure2 = { expected: "", segments: [] };
  const checked = walk(schema.node, value, "request", failure2, 0);
  if (checked === FAIL)
    return { ok: false, error: describeFailure(failure2) };
  return { ok: true, value: checked };
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var FAIL = /* @__PURE__ */ Symbol("schema-fail");
function walk(node, value, direction, failure2, depth) {
  assert(depth < SCHEMA_DEPTH_MAX, "the schema depth is less than SCHEMA_DEPTH_MAX");
  switch (node.kind) {
    case "string":
      if (typeof value === "string")
        return value;
      return fail(failure2, "string");
    case "literal":
      if (typeof value === "string" || typeof value === "number") {
        if (node.values.has(value))
          return value;
      }
      return fail(failure2, `one of ${[...node.values].map(String).join(", ")}`);
    case "integer":
      if (typeof value === "number" && Number.isSafeInteger(value)) {
        if (value >= node.min && value <= node.max)
          return value;
      }
      return fail(failure2, `integer from ${node.min} to ${node.max}`);
    case "number":
      if (typeof value === "number" && Number.isFinite(value))
        return value;
      return fail(failure2, "finite number");
    case "boolean":
      if (typeof value === "boolean")
        return value;
      return fail(failure2, "boolean");
    case "json":
      if (!isJsonValue(value))
        return fail(failure2, "JSON value");
      if (node.decode_text && direction === "response" && typeof value === "string") {
        return decodeJsonText(value);
      }
      return value;
    case "nullable":
      if (value === null)
        return null;
      return walk(node.inner, value, direction, failure2, depth + 1);
    case "array": {
      if (!Array.isArray(value))
        return fail(failure2, "array");
      const items = value;
      const output = [];
      for (let index = 0; index < items.length; index += 1) {
        const item = walk(node.items, items[index], direction, failure2, depth + 1);
        if (item === FAIL) {
          failure2.segments.push(`[${index}]`);
          return FAIL;
        }
        output.push(item);
      }
      return output;
    }
    case "tuple": {
      if (!Array.isArray(value))
        return fail(failure2, "array");
      const items = value;
      if (items.length !== node.items.length) {
        return fail(failure2, `array of length ${node.items.length}`);
      }
      const output = [];
      for (let index = 0; index < node.items.length; index += 1) {
        const item_node = node.items[index];
        assert(item_node !== void 0, "the index is in the tuple");
        const item = walk(item_node, items[index], direction, failure2, depth + 1);
        if (item === FAIL) {
          failure2.segments.push(`[${index}]`);
          return FAIL;
        }
        output.push(item);
      }
      return output;
    }
    case "record": {
      if (!isRecord(value))
        return fail(failure2, "object");
      const entries = [];
      for (const key of Object.keys(value)) {
        const entry_value = value[key];
        if (entry_value === void 0) {
          assert(direction === "request", "JSON has no undefined values");
          continue;
        }
        const entry = walk(node.values, entry_value, direction, failure2, depth + 1);
        if (entry === FAIL) {
          failure2.segments.push(`.${key}`);
          return FAIL;
        }
        entries.push([key, entry]);
      }
      return Object.fromEntries(entries);
    }
    case "object": {
      if (!isRecord(value))
        return fail(failure2, "object");
      const output = {};
      for (const field of node.fields) {
        const field_value = Object.hasOwn(value, field.key) ? value[field.key] : void 0;
        if (field_value === void 0) {
          const required = direction === "request" ? field.required_in_request : field.required_in_response;
          if (required && direction === "response_zero") {
            output[field.key] = zeroValue(field.node, depth + 1);
            continue;
          }
          if (required) {
            failure2.segments.push(`.${field.key}`);
            return fail(failure2, "a value for the required field");
          }
          if (direction !== "request")
            output[field.key] = null;
          continue;
        }
        const parsed = walk(field.node, field_value, direction, failure2, depth + 1);
        if (parsed === FAIL) {
          failure2.segments.push(`.${field.key}`);
          return FAIL;
        }
        output[field.key] = parsed;
      }
      if (direction === "request") {
        for (const key of Object.keys(value)) {
          if (node.keys.has(key))
            continue;
          if (value[key] === void 0)
            continue;
          failure2.segments.push(`.${key}`);
          return fail(failure2, "no field with this name");
        }
      }
      return output;
    }
    case "union": {
      if (direction === "request") {
        for (const variant of node.variants) {
          const parsed = walk(variant, value, direction, failure2, depth + 1);
          if (parsed !== FAIL)
            return parsed;
          failure2.segments.length = 0;
        }
        return fail(failure2, "a match for one variant of the union");
      }
      if (direction === "response") {
        const total = keyCount(value);
        let best2 = FAIL;
        let best_score2 = -1;
        for (const variant of node.variants) {
          const parsed = walk(variant, value, direction, failure2, depth + 1);
          failure2.segments.length = 0;
          if (parsed === FAIL)
            continue;
          const score = knownKeys(variant, value, depth + 1);
          if (score > best_score2) {
            best2 = parsed;
            best_score2 = score;
          }
          if (score === total)
            break;
        }
        if (best2 !== FAIL)
          return best2;
        return fail(failure2, "a match for one variant of the union");
      }
      let best = FAIL;
      let best_score = -1;
      for (const variant of node.variants) {
        const parsed = walk(variant, value, direction, failure2, depth + 1);
        failure2.segments.length = 0;
        if (parsed === FAIL)
          continue;
        const strict = walk(variant, value, "response", failure2, depth + 1) !== FAIL;
        failure2.segments.length = 0;
        const score = knownKeys(variant, value, depth + 1) * 2 + (strict ? 1 : 0);
        if (score > best_score) {
          best = parsed;
          best_score = score;
        }
      }
      if (best !== FAIL)
        return best;
      return fail(failure2, "a match for one variant of the union");
    }
    default:
      return unreachable(node);
  }
}
function knownKeys(node, value, depth) {
  assert(depth < SCHEMA_DEPTH_MAX, "the schema depth is less than SCHEMA_DEPTH_MAX");
  switch (node.kind) {
    case "nullable":
      return knownKeys(node.inner, value, depth + 1);
    case "array": {
      if (!Array.isArray(value))
        return 0;
      let count = 0;
      for (const item of value)
        count += knownKeys(node.items, item, depth + 1);
      return count;
    }
    case "object":
      if (!isRecord(value))
        return 0;
      return Object.keys(value).filter((key) => node.keys.has(key)).length;
    default:
      return 0;
  }
}
function keyCount(value) {
  if (isRecord(value))
    return Object.keys(value).length;
  if (!Array.isArray(value))
    return 0;
  let count = 0;
  for (const item of value)
    if (isRecord(item))
      count += Object.keys(item).length;
  return count;
}
function zeroValue(node, depth) {
  assert(depth < SCHEMA_DEPTH_MAX, "the schema depth is less than SCHEMA_DEPTH_MAX");
  switch (node.kind) {
    case "string":
      return "";
    case "literal":
      return [...node.values][0] ?? null;
    case "integer":
      return Math.min(Math.max(0, node.min), node.max);
    case "number":
      return 0;
    case "boolean":
      return false;
    case "json":
    case "nullable":
      return null;
    case "array":
      return [];
    case "tuple":
      return node.items.map((item) => zeroValue(item, depth + 1));
    case "record":
      return {};
    case "object": {
      const output = {};
      for (const field of node.fields) {
        output[field.key] = field.required_in_response ? zeroValue(field.node, depth + 1) : null;
      }
      return output;
    }
    case "union": {
      const [first2] = node.variants;
      return first2 === void 0 ? null : zeroValue(first2, depth + 1);
    }
  }
}
function isJsonValue(value) {
  const stack = [{ value, depth: 0 }];
  for (let visited = 0; visited < JSON_NODES_MAX; visited += 1) {
    const top = stack.pop();
    if (top === void 0)
      return true;
    const current3 = top.value;
    if (current3 === null || typeof current3 === "string" || typeof current3 === "boolean") {
      continue;
    }
    if (typeof current3 === "number") {
      if (Number.isFinite(current3))
        continue;
      return false;
    }
    if (top.depth >= JSON_DEPTH_MAX)
      return false;
    if (Array.isArray(current3)) {
      const items = current3;
      if (visited + stack.length + items.length >= JSON_NODES_MAX)
        return false;
      for (const item of items)
        stack.push({ value: item, depth: top.depth + 1 });
      continue;
    }
    if (!isRecord(current3))
      return false;
    const prototype = Object.getPrototypeOf(current3);
    if (prototype !== Object.prototype && prototype !== null)
      return false;
    const keys = Object.keys(current3);
    if (visited + stack.length + keys.length >= JSON_NODES_MAX)
      return false;
    for (const key of keys)
      stack.push({ value: current3[key], depth: top.depth + 1 });
  }
  return false;
}
function decodeJsonText(text) {
  let decoded;
  try {
    decoded = JSON.parse(text);
  } catch {
    return text;
  }
  return isJsonValue(decoded) ? decoded : text;
}
function fail(failure2, expected) {
  failure2.expected = expected;
  return FAIL;
}
function describeFailure(failure2) {
  return { path: `$${failure2.segments.reverse().join("")}`, expected: failure2.expected };
}

// node_modules/@placeos/ts-client/dist/core/client.js
var TIMEOUT_MS_DEFAULT = 3e4;
var RESPONSE_BYTES_MAX_DEFAULT = 64 * 1024 * 1024;
var RESPONSE_READS_MAX = 1 << 20;
var AUTH_ATTEMPTS_MAX = 2;
function createClient(config) {
  assert(!config.base_url.endsWith("/"), "the base_url has no trailing slash");
  const timeout_ms = config.timeout_ms ?? TIMEOUT_MS_DEFAULT;
  assertPositiveInteger(timeout_ms, "timeout_ms");
  const response_bytes_max = config.response_bytes_max ?? RESPONSE_BYTES_MAX_DEFAULT;
  assertPositiveInteger(response_bytes_max, "response_bytes_max");
  if (config.auth.kind === "api_key") {
    assert(config.auth.key.length > 0, "the API key is not empty");
  }
  const fetchFunction = config.fetch ?? ((url, init) => globalThis.fetch(url, init));
  return Object.freeze({
    base_url: config.base_url,
    auth: config.auth,
    headers: Object.freeze(__spreadValues({}, config.headers)),
    timeout_ms,
    response_bytes_max,
    fetch: fetchFunction,
    missing_fields: config.missing_fields ?? "error",
    mock: config.mock ?? null,
    log: config.log ?? null,
    organisation_id: config.organisation_id ?? null
  });
}
var configured_client = null;
function configure(config) {
  configured_client = createClient(config);
  return configured_client;
}
function operation(definition) {
  assert(definition.path.startsWith("/"), "the path starts with a slash");
  assert(/^(staff\.)?\w+\.\w+$/.test(definition.name), "the name is <namespace>.<function>");
  assert(definition.params.node.kind === "object", "the params schema is an object");
  const template_keys = [...definition.path.matchAll(/\{([^{}]+)\}/g)].map((match2) => match2[1]);
  assert(template_keys.join() === definition.path_keys.join(), `the path keys of ${definition.path} are in path_keys`);
  return definition;
}
async function call(operation2, input, options = {}) {
  const client = options.client ?? configured_client;
  assert(client !== null, "configure() ran before this call, or the options have a client");
  const result = await request(client, operation2, input, options);
  return result;
}
async function request(client, operation2, input, options) {
  const started_ms = Date.now();
  const sent = await send(client, operation2, input, options);
  logOutcome(client, operation2, sent, Date.now() - started_ms);
  if (!sent.ok || !paged(operation2))
    return sent;
  const reply = sent.value;
  const next = (next_options = {}) => nextPage(client, operation2, input, reply.headers, __spreadValues(__spreadValues({}, options), next_options));
  return { ok: true, value: __spreadProps(__spreadValues({}, reply), { next }) };
}
function logOutcome(client, operation2, result, duration_ms) {
  if (client.log === null)
    return;
  const log3 = scopedLog("http", { sink: client.log });
  const call_data = { name: operation2.name, method: operation2.method, duration_ms };
  if (result.ok) {
    const status2 = result.value.status;
    log3.debug(`${operation2.name}: ${status2} in ${duration_ms} ms`, __spreadProps(__spreadValues({}, call_data), { status: status2 }));
    return;
  }
  const error = result.error;
  const status = error.kind === "http" ? ` ${error.status}` : "";
  const message2 = `${operation2.name}: ${error.kind}${status} in ${duration_ms} ms`;
  if (error.kind === "aborted")
    log3.debug(message2, __spreadProps(__spreadValues({}, call_data), { error }));
  else if (error.kind === "http")
    log3.warn(message2, __spreadProps(__spreadValues({}, call_data), { error }));
  else
    log3.error(message2, __spreadProps(__spreadValues({}, call_data), { error }));
}
function paged(operation2) {
  const node = operation2.params.node;
  return node.kind === "object" && node.keys.has("offset");
}
function nextPage(client, operation2, input, headers, options) {
  assert(isRecord(input), "the input is an object");
  const node = operation2.params.node;
  assert(node.kind === "object", "the parameters are an object");
  const position = pageInfo(headers).next_page;
  if (position === null)
    return null;
  const next = __spreadValues({}, input);
  for (const key of PAGE_KEYS) {
    delete next[key];
    const value = position[key];
    if (value === void 0)
      continue;
    if (!node.keys.has(key))
      return null;
    next[key] = value;
  }
  if (PAGE_KEYS.every((key) => next[key] === input[key]))
    return null;
  if (position.cursor === void 0 && (input["cursor"] ?? null) === null) {
    const offset = typeof input["offset"] === "number" ? input["offset"] : 0;
    const recurrence = typeof input["recurrence"] === "number" ? input["recurrence"] : 0;
    const next_offset = position.offset ?? 0;
    if (next_offset < offset)
      return null;
    if (next_offset === offset && (position.recurrence ?? 0) <= recurrence)
      return null;
  }
  return request(options.client ?? client, operation2, next, options);
}
async function send(client, operation2, input, options) {
  assert(isRecord(input), "the input is an object");
  const selected = selectOrganisation(client, operation2, input);
  const _a = selected, { body } = _a, params = __objRest(_a, ["body"]);
  const params_checked = checkRequest(operation2.params, params);
  assertValid(params_checked, `the parameters of ${operation2.method} ${operation2.path}`);
  assert(isRecord(params_checked.value), "the checked parameters are an object");
  const url = buildUrl(client.base_url, operation2, params_checked.value);
  let body_text = null;
  if (operation2.body === null) {
    assert(body === void 0, `${operation2.method} ${operation2.path} has no body`);
  } else {
    const body_checked = checkRequest(operation2.body, body);
    assertValid(body_checked, `the body of ${operation2.method} ${operation2.path}`);
    body_text = JSON.stringify(body_checked.value);
  }
  const timeout_ms = options.timeout_ms ?? client.timeout_ms;
  assertPositiveInteger(timeout_ms, "timeout_ms");
  const deadline_ms = Date.now() + timeout_ms;
  const signal2 = options.signal;
  const mock = client.mock;
  if (mock !== null) {
    const answered = await waitWithin(() => Promise.resolve(mock({ name: operation2.name, input: selected })), deadline_ms, signal2);
    if (!answered.ok)
      return limitError(answered.error, timeout_ms);
    if (answered.value !== null) {
      scopedLog("http", { sink: client.log }).debug(`${operation2.name}: answered by the mock`);
      return mockResult(operation2, answered.value, client.response_bytes_max);
    }
  }
  let response = null;
  for (let attempt = 0; attempt < AUTH_ATTEMPTS_MAX; attempt += 1) {
    const auth = client.auth;
    const credential = await waitWithin(() => resolveCredential(auth), deadline_ms, signal2);
    if (!credential.ok)
      return limitError(credential.error, timeout_ms);
    if (credential.value === null)
      return { ok: false, error: { kind: "auth_missing" } };
    const headers = new Headers(client.headers);
    headers.set("Accept", "application/json");
    if (body_text !== null)
      headers.set("Content-Type", "application/json");
    setCredentialHeader(headers, credential.value);
    const redirect = headers.has("X-API-Key") ? "error" : "follow";
    const init = { method: operation2.method, headers, body: body_text, redirect };
    const remaining_ms = deadline_ms - Date.now();
    if (remaining_ms <= 0)
      return { ok: false, error: { kind: "timeout", timeout_ms } };
    const limits = __spreadValues({
      timeout_ms: remaining_ms,
      bytes_max: client.response_bytes_max
    }, signal2 === void 0 ? {} : { signal: signal2 });
    const fetched = await fetchBody(client.fetch, url, init, limits);
    if (!fetched.ok)
      return limitError(fetched.error, timeout_ms);
    response = fetched.value;
    const status = response.status;
    if (client.auth.kind !== "credential")
      break;
    if (status !== 401 && status !== 511)
      break;
    if (attempt + 1 >= AUTH_ATTEMPTS_MAX)
      break;
    const credential_auth = client.auth;
    const used = credential.value;
    const log3 = scopedLog("http", { sink: client.log });
    log3.info(`${operation2.name}: ${status}, renewing the credential`);
    const renewed = await waitWithin(() => renewCredential(credential_auth, status, used), deadline_ms, signal2);
    if (!renewed.ok)
      return limitError(renewed.error, timeout_ms);
    if (!renewed.value)
      break;
  }
  assert(response !== null, "the request was sent");
  if (!response.ok)
    return { ok: false, error: httpError(response.status, response.bytes) };
  const reply = { status: response.status, headers: response.headers };
  if (isRaw(operation2.response)) {
    return { ok: true, value: __spreadProps(__spreadValues({}, reply), { data: rawData(operation2.response, response.bytes) }) };
  }
  const parsed = successJson(reply.status, response.bytes);
  if (!parsed.ok) {
    return {
      ok: false,
      error: { kind: "response_invalid", status: reply.status, path: "$", expected: "JSON" }
    };
  }
  const data = parseResponse(operation2.response, parsed.value, {
    missing_fields: client.missing_fields
  });
  if (!data.ok) {
    return {
      ok: false,
      error: __spreadValues({ kind: "response_invalid", status: reply.status }, data.error)
    };
  }
  return { ok: true, value: __spreadProps(__spreadValues({}, reply), { data: data.value }) };
}
var ORGANISATION_MOVES = /* @__PURE__ */ new Set(["domains.update"]);
function selectOrganisation(client, operation2, input) {
  if (client.organisation_id === null || input["organisation_id"] !== void 0)
    return input;
  const node = operation2.params.node;
  assert(node.kind === "object", "the params schema is an object");
  if (!node.keys.has("organisation_id") || ORGANISATION_MOVES.has(operation2.name))
    return input;
  const id = client.organisation_id();
  if (id === null || id === "")
    return input;
  return __spreadProps(__spreadValues({}, input), { organisation_id: id });
}
function httpError(status, bytes) {
  const parsed = decodeJson(bytes);
  const body = parsed.ok ? parseResponse(json(), parsed.value) : null;
  const error_body = body !== null && body.ok ? body.value : null;
  const message2 = isRecord(error_body) && typeof error_body["error"] === "string" ? error_body["error"] : null;
  const text = parsed.ok || bytes.length === 0 ? null : new TextDecoder().decode(bytes);
  return { kind: "http", status, message: message2, body: error_body, text };
}
function mockResult(operation2, answer, bytes_max) {
  const reply = { status: answer.status, headers: answer.headers };
  const raw = isRaw(operation2.response);
  const bytes = answer.data instanceof Uint8Array ? answer.data : new TextEncoder().encode(
    // A mock of an operation without a schema gives the body as text, or nothing.
    raw && (typeof answer.data === "string" || answer.data === void 0) ? answer.data ?? "" : JSON.stringify(answer.data) ?? "null"
  );
  if (bytes.length > bytes_max) {
    return { ok: false, error: { kind: "response_too_large", bytes_max } };
  }
  if (answer.status < 200 || answer.status > 299) {
    return { ok: false, error: httpError(answer.status, bytes) };
  }
  if (isRaw(operation2.response)) {
    return { ok: true, value: __spreadProps(__spreadValues({}, reply), { data: rawData(operation2.response, bytes) }) };
  }
  const parsed = successJson(reply.status, bytes);
  if (!parsed.ok) {
    return {
      ok: false,
      error: { kind: "response_invalid", status: reply.status, path: "$", expected: "JSON" }
    };
  }
  const data = parseResponse(operation2.response, parsed.value, { missing_fields: "zero" });
  if (!data.ok) {
    return {
      ok: false,
      error: __spreadValues({ kind: "response_invalid", status: reply.status }, data.error)
    };
  }
  return { ok: true, value: __spreadProps(__spreadValues({}, reply), { data: data.value }) };
}
function buildUrl(base_url, operation2, params) {
  let path = operation2.path;
  for (const key of operation2.path_keys) {
    const text = queryScalar(params[key]);
    assert(text.length > 0, `the path parameter "${key}" is not empty`);
    assert(text !== "." && text !== "..", `the path parameter "${key}" is not . or ..`);
    path = path.replace(`{${key}}`, () => encodeURIComponent(text));
  }
  const node = operation2.params.node;
  assert(node.kind === "object", "the params schema is an object");
  const query13 = new URLSearchParams();
  for (const field of node.fields) {
    if (operation2.path_keys.includes(field.key))
      continue;
    const value = params[field.key];
    if (value === void 0 || value === null)
      continue;
    const name = operation2.wire_names?.[field.key] ?? field.key;
    if (Array.isArray(value)) {
      const items = value;
      query13.append(name, items.map(queryScalar).join(","));
    } else {
      query13.append(name, queryScalar(value));
    }
  }
  const query_text = query13.toString();
  if (query_text.length === 0)
    return `${base_url}${path}`;
  return `${base_url}${path}?${query_text}`;
}
function queryScalar(value) {
  if (typeof value === "string")
    return value;
  assert(typeof value === "number" || typeof value === "boolean", "a parameter is a string, a number or a boolean");
  return String(value);
}
async function fetchBody(fetchFunction, url, init, limits) {
  assertPositiveInteger(limits.timeout_ms, "timeout_ms");
  assertPositiveInteger(limits.bytes_max, "bytes_max");
  if (isAborted(limits.signal))
    return { ok: false, error: { kind: "aborted" } };
  const timeout_signal = AbortSignal.timeout(limits.timeout_ms);
  const signal2 = limits.signal === void 0 ? timeout_signal : AbortSignal.any([limits.signal, timeout_signal]);
  let response;
  let bytes;
  try {
    response = await fetchFunction(url, __spreadProps(__spreadValues({}, init), { signal: signal2 }));
    bytes = await readBody(response, limits.bytes_max);
  } catch (error) {
    if (isAborted(limits.signal))
      return { ok: false, error: { kind: "aborted" } };
    if (timeout_signal.aborted) {
      return { ok: false, error: { kind: "timeout", timeout_ms: limits.timeout_ms } };
    }
    const message2 = error instanceof Error ? error.message : String(error);
    return { ok: false, error: { kind: "network", message: message2 } };
  }
  if (!bytes.ok) {
    return { ok: false, error: { kind: "response_too_large", bytes_max: limits.bytes_max } };
  }
  return {
    ok: true,
    value: {
      status: response.status,
      ok: response.ok,
      headers: response.headers,
      bytes: bytes.value
    }
  };
}
async function waitWithin(work, deadline_ms, signal2) {
  if (isAborted(signal2))
    return { ok: false, error: "aborted" };
  const remaining_ms = deadline_ms - Date.now();
  if (remaining_ms <= 0)
    return { ok: false, error: "timeout" };
  const promise = work();
  let timer;
  let onAbort;
  const stopped = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ ok: false, error: "timeout" }), remaining_ms);
    onAbort = () => resolve({ ok: false, error: "aborted" });
    signal2?.addEventListener("abort", onAbort, { once: true });
    if (isAborted(signal2))
      resolve({ ok: false, error: "aborted" });
  });
  const settled = promise.then((value) => ({
    ok: true,
    value
  }));
  try {
    return await Promise.race([settled, stopped]);
  } finally {
    clearTimeout(timer);
    if (onAbort !== void 0)
      signal2?.removeEventListener("abort", onAbort);
  }
}
function limitError(error, timeout_ms) {
  if (error === "aborted")
    return { ok: false, error: { kind: "aborted" } };
  if (error === "timeout")
    return { ok: false, error: { kind: "timeout", timeout_ms } };
  if (error.kind === "timeout")
    return { ok: false, error: { kind: "timeout", timeout_ms } };
  return { ok: false, error };
}
function isAborted(signal2) {
  return signal2?.aborted === true;
}
async function resolveCredential(auth) {
  try {
    return await credentialOf(auth);
  } catch {
    return null;
  }
}
async function renewCredential(auth, status, credential) {
  try {
    return await auth.rejected(status, credential);
  } catch {
    return false;
  }
}
async function credentialOf(auth) {
  switch (auth.kind) {
    case "none":
      return { kind: "none" };
    case "bearer": {
      const token = await auth.token();
      return token === null ? null : { kind: "bearer", token };
    }
    case "api_key":
      return { kind: "api_key", key: auth.key };
    case "credential":
      return auth.credential();
    default:
      return unreachable(auth);
  }
}
function setCredentialHeader(headers, credential) {
  switch (credential.kind) {
    case "none":
      return;
    case "bearer":
      headers.set("Authorization", `Bearer ${credential.token}`);
      return;
    case "api_key":
      headers.set("X-API-Key", credential.key);
      return;
    default:
      unreachable(credential);
  }
}
async function readBody(response, bytes_max) {
  const length_text = response.headers.get("content-length");
  if (length_text !== null) {
    const length = Number(length_text);
    if (Number.isSafeInteger(length) && length > bytes_max) {
      await response.body?.cancel();
      return { ok: false, error: "too_large" };
    }
  }
  if (response.body === null)
    return { ok: true, value: new Uint8Array(0) };
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  for (let read = 0; read < RESPONSE_READS_MAX; read += 1) {
    const chunk = await reader.read();
    if (chunk.done) {
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const part of chunks) {
        bytes.set(part, offset);
        offset += part.byteLength;
      }
      assert(offset === size, "the chunks fill the body");
      return { ok: true, value: bytes };
    }
    size += chunk.value.byteLength;
    if (size > bytes_max) {
      await reader.cancel();
      return { ok: false, error: "too_large" };
    }
    chunks.push(chunk.value);
  }
  await reader.cancel();
  return { ok: false, error: "too_large" };
}
function isRaw(response) {
  return response === "text" || response === "bytes";
}
function rawData(response, bytes) {
  return response === "bytes" ? bytes : new TextDecoder().decode(bytes);
}
function successJson(status, bytes) {
  return status === 204 ? { ok: true, value: null } : decodeJson(bytes);
}
function decodeJson(bytes) {
  try {
    return { ok: true, value: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { ok: false, error: "json_invalid" };
  }
}
function assertValid(result, subject) {
  if (result.ok)
    return;
  assert(false, `${subject} match the schema. At ${result.error.path}: ${result.error.expected}`);
}
function assertPositiveInteger(value, name) {
  assert(Number.isSafeInteger(value), `${name} is an integer`);
  assert(value > 0, `${name} is more than zero`);
}

// node_modules/@placeos/ts-client/dist/realtime/environment.js
function browserRealtimeEnvironment() {
  assert(typeof window !== "undefined", "browserRealtimeEnvironment runs in a browser");
  return {
    createSocket,
    currentUrl: () => window.location.href,
    token_transport: isNestedFrame() || isMobileSafari() ? "query" : "cookie",
    setCookie: (cookie) => {
      document.cookie = cookie;
    },
    now: () => Date.now(),
    setTimer: (milliseconds, callback) => {
      const timer = setTimeout(callback, milliseconds);
      return () => clearTimeout(timer);
    }
  };
}
function createSocket(url, handlers2) {
  const socket = new WebSocket(url);
  socket.addEventListener("open", () => handlers2.open());
  socket.addEventListener("message", (event) => handlers2.message(event.data));
  socket.addEventListener("close", () => handlers2.close());
  return {
    send: (text) => socket.send(text),
    close: () => socket.close()
  };
}
function isNestedFrame() {
  return window.parent !== window;
}
function isMobileSafari() {
  if (/iPad|iPhone|iPod/.test(navigator.userAgent))
    return true;
  return navigator.userAgent.includes("Mac") && "ontouchend" in document;
}

// node_modules/@placeos/ts-client/dist/realtime/realtime.js
var CONTROL_PATH = "/api/engine/v2/systems/control";
var REQUEST_TIMEOUT_MS = 1e4;
var KEEP_ALIVE_MS = 15e3;
var STALE_MS = 4 * KEEP_ALIVE_MS;
var CONNECT_TIMEOUT_MS = 3e4;
var RECONNECT_DELAY_STEP_MS = 300;
var RECONNECT_DELAY_MAX_MS = 5e3;
var RECONNECT_ATTEMPTS_MAX = 40;
var RENEW_AFTER_FAILURES = 3;
var PENDING_MAX = 1024;
var BINDINGS_MAX = 4096;
var BINDING_REQUESTS_MAX = 4 * BINDINGS_MAX;
var BINDING_LISTENERS_MAX = 64;
var STATUS_LISTENERS_MAX = 64;
var INBOX_MAX = 4096;
var COOKIE_MAX_AGE_SECONDS = 120;
var INDEX_MAX = 2 ** 31 - 1;
var ERROR_CODE_NAMES = [
  "parse_error",
  "bad_request",
  "access_denied",
  "request_failed",
  "unknown_command",
  "system_not_found",
  "module_not_found",
  "unexpected_failure"
];
function splitModuleSlug(module_slug) {
  const separator = module_slug.lastIndexOf("_");
  const digits = module_slug.slice(separator + 1);
  if (separator <= 0 || !/^\d+$/.test(digits))
    return { mod: module_slug, index: 1 };
  const index = Number(digits);
  assert(Number.isSafeInteger(index), "the module index is an integer");
  return { mod: module_slug.slice(0, separator), index: Math.max(1, index) };
}
var Meta = object({ sys: string(), mod: string(), index: integer("Int32"), name: string() }, [
  "sys",
  "mod",
  "index",
  "name"
]);
var ServerMessage = object({
  id: integer(),
  type: literal(["success", "notify", "error", "debug"]),
  msg: nullable(string()),
  /** The value of a notification, or the return value of a function. */
  value: json(),
  error_code: nullable(integer("Int32")),
  meta: nullable(Meta),
  level: nullable(string()),
  /** An HTTP style status of an error, such as 404. */
  code: nullable(integer("Int32"))
}, ["id", "type"]);
function createRealtime(config) {
  assert(!config.base_url.endsWith("/"), "the base_url has no trailing slash");
  const environment = config.environment ?? browserRealtimeEnvironment();
  const log3 = scopedLog("realtime", { sink: config.log ?? null });
  let status = { kind: "idle" };
  let socket = null;
  let generation = 0;
  let connect_attempt = 0;
  let calls_pending = 0;
  let attempt = 0;
  let failures_before_open = 0;
  let renew_before_connect = false;
  let last_credential = null;
  let last_message_at_ms = 0;
  let cancelConnectTimer = null;
  let cancelKeepAlive = null;
  let cancelReconnect = null;
  let drain_scheduled = false;
  let status_notify_scheduled = false;
  let next_id = 1;
  const pending = /* @__PURE__ */ new Map();
  const queue = [];
  const bindings = /* @__PURE__ */ new Map();
  const debuggers = /* @__PURE__ */ new Map();
  const inbox = [];
  const status_listeners = /* @__PURE__ */ new Set();
  return {
    start: start3,
    stop: stop3,
    status: () => status,
    subscribe,
    exec,
    bind,
    value,
    debug
  };
  function start3() {
    const kind = status.kind;
    if (kind === "open" || kind === "connecting" || kind === "waiting")
      return;
    attempt = 0;
    failures_before_open = 0;
    void connect();
  }
  function stop3() {
    log3.info("stopped");
    connect_attempt += 1;
    setStatus({ kind: "stopped" });
    cancelTimers();
    cancelReconnect?.();
    cancelReconnect = null;
    closeSocket();
    inbox.length = 0;
    for (const id of [...pending.keys()])
      settle(id, { ok: false, error: { kind: "stopped" } });
    queue.length = 0;
  }
  function exec(target, args = [], options = {}) {
    const timeout_ms = options.timeout_ms ?? REQUEST_TIMEOUT_MS;
    assert(Number.isSafeInteger(timeout_ms) && timeout_ms > 0, "timeout_ms is a positive integer");
    return request2("exec", normalize(target), args, timeout_ms);
  }
  function bind(target, listener) {
    const normalized = normalize(target);
    const key = variableKey(normalized);
    let binding = bindings.get(key);
    if (binding === void 0) {
      assert(bindings.size < BINDINGS_MAX, "the client has less than BINDINGS_MAX bindings");
      binding = { target: normalized, holders: /* @__PURE__ */ new Set(), state: { kind: "unknown" } };
      bindings.set(key, binding);
    }
    assert(binding.holders.size < BINDING_LISTENERS_MAX, "a binding has less than BINDING_LISTENERS_MAX listeners");
    const holder = { listener };
    binding.holders.add(holder);
    if (binding.holders.size === 1)
      sendBind(binding);
    const current3 = binding.state;
    if (current3.kind !== "unknown")
      listener(current3);
    let released = false;
    const owner = binding;
    return () => {
      if (released)
        return;
      released = true;
      owner.holders.delete(holder);
      if (owner.holders.size > 0)
        return;
      bindings.delete(key);
      if (isLive()) {
        void request2("unbind", owner.target, null, REQUEST_TIMEOUT_MS);
      }
    };
  }
  function value(target) {
    return bindings.get(variableKey(normalize(target)))?.state ?? { kind: "unknown" };
  }
  function debug(target, listener) {
    assert(target.sys.length > 0, "the system ID is not empty");
    assert(target.module_id.length > 0, "the module ID is not empty");
    const key = debugKey(target.sys, target.module_id);
    let entry = debuggers.get(key);
    if (entry === void 0) {
      assert(debuggers.size < BINDINGS_MAX, "the client has less than BINDINGS_MAX debuggers");
      entry = { target, holders: /* @__PURE__ */ new Set() };
      debuggers.set(key, entry);
    }
    assert(entry.holders.size < BINDING_LISTENERS_MAX, "a debugger has room for a listener");
    const holder = { listener };
    entry.holders.add(holder);
    if (entry.holders.size === 1)
      sendDebug(entry, "debug");
    let released = false;
    const owner = entry;
    return () => {
      if (released)
        return;
      released = true;
      owner.holders.delete(holder);
      if (owner.holders.size > 0)
        return;
      debuggers.delete(key);
      if (isLive())
        sendDebug(owner, "ignore");
    };
  }
  function request2(command, target, args, timeout_ms) {
    if (status.kind === "stopped")
      return Promise.resolve(failure({ kind: "stopped" }));
    if (status.kind === "failed")
      return Promise.resolve(failure({ kind: "unavailable" }));
    const call2 = command === "exec";
    const limit = call2 ? PENDING_MAX : BINDING_REQUESTS_MAX;
    const count = call2 ? calls_pending : pending.size - calls_pending;
    if (count >= limit) {
      return Promise.resolve(failure({ kind: "too_many_requests", pending_max: limit }));
    }
    const id = next_id;
    next_id += 1;
    assert(Number.isSafeInteger(id), "the request ID is a safe integer");
    const text = JSON.stringify(__spreadValues(__spreadValues({
      id,
      cmd: command,
      sys: target.sys,
      mod: target.mod,
      index: target.index,
      name: target.name
    }, args === null ? {} : { args }), target.iface ? { iface: true } : {}));
    return new Promise((resolve) => {
      const cancelTimer = environment.setTimer(timeout_ms, () => settle(id, failure({ kind: "timeout", timeout_ms })));
      const entry = { text, call: call2, sent: false, resolve, cancelTimer };
      pending.set(id, entry);
      if (call2)
        calls_pending += 1;
      if (socket !== null && status.kind === "open") {
        socket.send(text);
        entry.sent = true;
      } else {
        queue.push(id);
        if (status.kind === "idle")
          start3();
      }
    });
  }
  function settle(id, result) {
    const entry = pending.get(id);
    if (entry === void 0)
      return;
    pending.delete(id);
    if (entry.call)
      calls_pending -= 1;
    assert(calls_pending >= 0, "the count of calls is not negative");
    if (!entry.sent) {
      const queued = queue.indexOf(id);
      if (queued >= 0)
        queue.splice(queued, 1);
    }
    entry.cancelTimer();
    entry.resolve(result);
  }
  function isLive() {
    return status.kind === "open" && socket !== null;
  }
  function sendBind(binding) {
    if (!isLive()) {
      if (status.kind === "idle")
        start3();
      return;
    }
    const key = variableKey(binding.target);
    void request2("bind", binding.target, null, REQUEST_TIMEOUT_MS).then((result) => {
      if (result.ok)
        return;
      if (bindings.get(key) !== binding)
        return;
      setBindingState(binding, { kind: "error", error: result.error });
    });
  }
  function sendDebug(entry, command) {
    if (!isLive()) {
      if (status.kind === "idle")
        start3();
      return;
    }
    const target = { sys: entry.target.sys, mod: entry.target.module_id, index: 1, name: "" };
    void request2(command, __spreadProps(__spreadValues({}, target), { iface: false }), null, REQUEST_TIMEOUT_MS);
  }
  async function connect() {
    connect_attempt += 1;
    const this_attempt = connect_attempt;
    attempt += 1;
    setStatus({ kind: "connecting", attempt });
    log3.debug("connecting", { attempt });
    if (renew_before_connect && config.auth.kind === "credential" && last_credential !== null) {
      log3.info("asking the auth for a new credential, after failures to connect");
      renew_before_connect = false;
      await renewCredential(config.auth, 401, last_credential);
      if (this_attempt !== connect_attempt)
        return;
    }
    const credential = await resolveCredential(config.auth);
    if (this_attempt !== connect_attempt)
      return;
    if (status.kind !== "connecting")
      return;
    if (credential === null) {
      log3.warn("no credential to connect with");
      scheduleReconnect();
      return;
    }
    last_credential = credential;
    const url = socketUrl(credential);
    generation += 1;
    const socket_generation = generation;
    const current3 = () => socket_generation === generation;
    socket = environment.createSocket(url, {
      open: () => {
        if (current3())
          onOpen();
      },
      message: (data) => {
        if (current3())
          onMessage(data);
      },
      close: () => {
        if (current3())
          onDisconnect();
      }
    });
    cancelConnectTimer = environment.setTimer(CONNECT_TIMEOUT_MS, () => {
      cancelConnectTimer = null;
      if (!current3() || status.kind !== "connecting")
        return;
      log3.warn("the socket did not open in time", { timeout_ms: CONNECT_TIMEOUT_MS });
      dropSocket();
    });
  }
  function onOpen() {
    cancelConnectTimer?.();
    cancelConnectTimer = null;
    attempt = 0;
    failures_before_open = 0;
    last_message_at_ms = environment.now();
    setStatus({ kind: "open", since_ms: last_message_at_ms });
    const opened = socket;
    assert(opened !== null, "an open socket exists");
    opened.send("ping");
    log3.info("connected", { bindings: bindings.size, debuggers: debuggers.size });
    for (const binding of bindings.values())
      sendBind(binding);
    for (const entry of debuggers.values())
      sendDebug(entry, "debug");
    for (const id of queue.splice(0, queue.length)) {
      const entry = pending.get(id);
      if (entry === void 0 || entry.sent)
        continue;
      opened.send(entry.text);
      entry.sent = true;
    }
    scheduleKeepAlive();
  }
  function onMessage(data) {
    last_message_at_ms = environment.now();
    if (inbox.length >= INBOX_MAX) {
      log3.warn("the inbox is full: connecting again", { inbox_max: INBOX_MAX });
      dropSocket();
      return;
    }
    inbox.push(data);
    if (drain_scheduled)
      return;
    drain_scheduled = true;
    environment.setTimer(0, drain);
  }
  function drain() {
    drain_scheduled = false;
    const messages = inbox.splice(0, inbox.length);
    const notifications = [];
    const logs2 = [];
    const received_at_ms = environment.now();
    for (const data of messages) {
      if (typeof data !== "string")
        continue;
      if (data === "pong")
        continue;
      const message2 = parseServerMessage(data);
      if (message2 === null)
        continue;
      switch (message2.type) {
        case "success":
          settle(message2.id, { ok: true, value: message2.value });
          break;
        case "error": {
          const error = serverError(message2);
          log3.warn("the server refused a request", { id: message2.id, error });
          settle(message2.id, failure(error));
          break;
        }
        case "notify":
          if (message2.meta !== null) {
            const { sys, mod, index, name } = message2.meta;
            log3.debug(`${sys} ${mod}_${index} ${name} changed`, {
              sys,
              mod,
              index,
              name,
              value: message2.value
            });
            notifications.push([variableKey(message2.meta), message2.value]);
          }
          break;
        case "debug": {
          if (message2.meta === null)
            break;
          const entry = debuggers.get(debugKey(message2.meta.sys, message2.meta.mod));
          if (entry === void 0)
            break;
          const text = message2.msg ?? "";
          const { sys, mod } = message2.meta;
          log3.debug(`log of ${mod}`, { sys, mod, level: message2.level, message: text });
          logs2.push([entry, { level: message2.level, message: text, received_at_ms }]);
          break;
        }
        default:
          unreachable(message2.type);
      }
    }
    for (const [key, notified_value] of notifications) {
      const binding = bindings.get(key);
      if (binding !== void 0) {
        setBindingState(binding, { kind: "value", value: notified_value });
      }
    }
    for (const [entry, log4] of logs2) {
      for (const holder of [...entry.holders])
        holder.listener(log4);
    }
  }
  function onDisconnect() {
    socket = null;
    if (inbox.length > 0)
      drain();
    log3.warn("the socket closed", { was_open: status.kind === "open" });
    cancelTimers();
    if (status.kind !== "open")
      failures_before_open += 1;
    for (const [id, entry] of [...pending]) {
      if (entry.sent)
        settle(id, failure({ kind: "disconnected" }));
    }
    if (status.kind === "stopped")
      return;
    scheduleReconnect();
  }
  function scheduleReconnect() {
    if (attempt >= RECONNECT_ATTEMPTS_MAX) {
      log3.error("stopped after the maximum number of attempts", { attempts: attempt });
      setStatus({ kind: "failed" });
      for (const id of [...pending.keys()])
        settle(id, failure({ kind: "unavailable" }));
      queue.length = 0;
      return;
    }
    if (failures_before_open >= RENEW_AFTER_FAILURES) {
      failures_before_open = 0;
      renew_before_connect = true;
    }
    const delay_ms = Math.min(RECONNECT_DELAY_MAX_MS, Math.max(1, attempt) * RECONNECT_DELAY_STEP_MS);
    setStatus({ kind: "waiting", attempt, delay_ms });
    log3.info("connecting again after a wait", { attempt, delay_ms });
    cancelReconnect = environment.setTimer(delay_ms, () => {
      cancelReconnect = null;
      void connect();
    });
  }
  function scheduleKeepAlive() {
    cancelKeepAlive = environment.setTimer(KEEP_ALIVE_MS, () => {
      cancelKeepAlive = null;
      if (status.kind !== "open" || socket === null)
        return;
      if (environment.now() - last_message_at_ms > STALE_MS) {
        log3.warn("no message from the server: connecting again", { stale_ms: STALE_MS });
        dropSocket();
        return;
      }
      socket.send("ping");
      scheduleKeepAlive();
    });
  }
  function dropSocket() {
    closeSocket();
    onDisconnect();
  }
  function closeSocket() {
    generation += 1;
    socket?.close();
    socket = null;
  }
  function cancelTimers() {
    cancelConnectTimer?.();
    cancelConnectTimer = null;
    cancelKeepAlive?.();
    cancelKeepAlive = null;
  }
  function socketUrl(credential) {
    const origin = config.base_url.length > 0 ? config.base_url : new URL(environment.currentUrl()).origin;
    const url = new URL(CONTROL_PATH, origin);
    const secure = url.protocol === "https:";
    url.protocol = secure ? "wss:" : "ws:";
    if (config.fixed_device === true)
      url.searchParams.set("fixed_device", "true");
    const organisation_id = config.organisation_id?.() ?? null;
    if (organisation_id !== null && organisation_id !== "") {
      url.searchParams.set("organisation_id", organisation_id);
    }
    let token = null;
    switch (credential.kind) {
      case "none":
        break;
      case "bearer":
        token = ["bearer_token", credential.token];
        break;
      case "api_key":
        token = ["api-key", credential.key];
        break;
      default:
        unreachable(credential);
    }
    if (token !== null) {
      const [name, token_value] = token;
      const page_host = new URL(environment.currentUrl()).hostname;
      if (environment.token_transport === "query" || url.hostname !== page_host) {
        log3.debug("the token goes in the query of the socket");
        url.searchParams.set(name, token_value);
      } else {
        assert(/^[^;\s]+$/.test(token_value), "the token has no semicolons or spaces");
        const secure_flag = secure ? "; secure" : "";
        log3.debug("the token goes in a cookie of the socket path");
        environment.setCookie(`${name}=${token_value}; max-age=${COOKIE_MAX_AGE_SECONDS}; path=${CONTROL_PATH}; samesite=strict${secure_flag}`);
      }
    }
    return url.toString();
  }
  function setBindingState(binding, state3) {
    binding.state = state3;
    for (const holder of [...binding.holders])
      holder.listener(state3);
  }
  function setStatus(next) {
    status = next;
    if (status_notify_scheduled)
      return;
    status_notify_scheduled = true;
    environment.setTimer(0, () => {
      status_notify_scheduled = false;
      const current3 = status;
      for (const listener of [...status_listeners])
        listener(current3);
    });
  }
  function subscribe(listener) {
    assert(status_listeners.size < STATUS_LISTENERS_MAX, "the client has room for a listener");
    status_listeners.add(listener);
    return () => {
      status_listeners.delete(listener);
    };
  }
}
function normalize(target) {
  const index = target.index ?? 1;
  assert(target.sys.length > 0, "the system ID is not empty");
  assert(target.mod.length > 0, "the module name is not empty");
  assert(target.name.length > 0, "the name is not empty");
  assert(Number.isSafeInteger(index), "the module index is an integer");
  assert(index >= 1 && index <= INDEX_MAX, "the module index is from 1 to 2^31 - 1");
  return {
    sys: target.sys,
    mod: target.mod,
    index,
    name: target.name,
    iface: target.iface === true
  };
}
function variableKey(target) {
  return JSON.stringify([target.sys, target.mod, target.index, target.name]);
}
function debugKey(sys, module_id) {
  return JSON.stringify([sys, module_id]);
}
function parseServerMessage(text) {
  let decoded;
  try {
    decoded = JSON.parse(text);
  } catch {
    return null;
  }
  const parsed = parseResponse(ServerMessage, decoded);
  return parsed.ok ? parsed.value : null;
}
function serverError(message2) {
  const name = message2.error_code === null ? void 0 : ERROR_CODE_NAMES[message2.error_code];
  return { kind: "server", code: name ?? "unknown", status: message2.code, message: message2.msg };
}
function failure(error) {
  return { ok: false, error };
}

// node_modules/@placeos/ts-client/dist/compat/realtime-mock.js
var MOCK_SYSTEMS_MAX = 1e4;
var MOCK_VARIABLES_MAX = 1e3;
var MOCK_MESSAGES_MAX = 1e4;
var systems = /* @__PURE__ */ new Map();
function registerSystem(id, details) {
  assert(systems.has(id) || systems.size < MOCK_SYSTEMS_MAX, "fewer mock systems");
  const system = {};
  const modules = /* @__PURE__ */ new Map();
  for (const [name, list] of Object.entries(details)) {
    const states = list.map(mockModule);
    modules.set(name, states);
    system[name] = states.map((state3) => state3.module);
  }
  systems.set(id, { system, modules });
  return system;
}
function mockSystem(id) {
  return systems.get(id)?.system;
}
function mockModule(properties) {
  const module = {};
  const values = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Map();
  const state3 = { module, values, listeners };
  const prototype = Object.getPrototypeOf(properties);
  const inherited = prototype === null || prototype === Object.prototype ? [] : Object.getOwnPropertyNames(prototype).filter((name) => name.startsWith("$"));
  for (const key of [...Object.keys(properties), ...inherited]) {
    const value = Reflect.get(properties, key);
    if (typeof value === "function") {
      module[key.startsWith("$") ? key : `$${key}`] = value;
      continue;
    }
    addVariable(state3, key.replace(/^\$/, ""), value);
  }
  return state3;
}
function addVariable(state3, name, value) {
  assert(state3.values.size < MOCK_VARIABLES_MAX, "fewer variables on a mock module");
  state3.values.set(name, value);
  Object.defineProperty(state3.module, name, {
    enumerable: true,
    get: () => state3.values.get(name),
    set: (next) => {
      state3.values.set(name, next);
      for (const listener of [...state3.listeners.get(name) ?? []])
        listener(next);
    }
  });
}
function mockRealtimeEnvironment() {
  return {
    createSocket: createSocket2,
    currentUrl: () => typeof location === "undefined" ? "http://localhost/" : location.href,
    token_transport: "query",
    setCookie: () => {
    },
    now: () => Date.now(),
    setTimer: (milliseconds, callback) => {
      const timer = setTimeout(callback, milliseconds);
      return () => clearTimeout(timer);
    }
  };
}
function createSocket2(_url, handlers2) {
  let open = true;
  const bound = /* @__PURE__ */ new Map();
  const outbox = [];
  let timer = null;
  const flush = () => {
    timer = null;
    for (const work of outbox.splice(0, outbox.length))
      if (open)
        work();
  };
  const later = (work) => {
    assert(outbox.length < MOCK_MESSAGES_MAX, "fewer messages wait in the mock socket");
    outbox.push(work);
    timer ??= setTimeout(flush, 0);
  };
  const reply = (message2) => later(() => handlers2.message(JSON.stringify(message2)));
  later(() => handlers2.open());
  function handle(request2) {
    const meta = {
      sys: request2.sys,
      mod: request2.mod,
      index: request2.index,
      name: request2.name
    };
    const key = JSON.stringify(meta);
    const found = systems.get(request2.sys);
    const state3 = found?.modules.get(request2.mod)?.[request2.index - 1];
    if (state3 === void 0) {
      const code = found === void 0 ? "system_not_found" : "module_not_found";
      reply({
        id: request2.id,
        type: "error",
        error_code: ERROR_CODE_NAMES.indexOf(code),
        msg: `mock ${code.replace("_", " ")}: ${request2.sys} ${request2.mod}_${request2.index}`
      });
      return;
    }
    switch (request2.cmd) {
      case "bind": {
        if (!state3.values.has(request2.name)) {
          addVariable(state3, request2.name, Reflect.get(state3.module, request2.name) ?? null);
        }
        const notify = (value) => reply({ id: request2.id, type: "notify", value: value ?? null, meta });
        bound.get(key)?.();
        const listeners = state3.listeners.get(request2.name) ?? /* @__PURE__ */ new Set();
        listeners.add(notify);
        state3.listeners.set(request2.name, listeners);
        bound.set(key, () => {
          listeners.delete(notify);
          if (listeners.size === 0)
            state3.listeners.delete(request2.name);
        });
        reply({ id: request2.id, type: "success" });
        notify(state3.values.get(request2.name));
        return;
      }
      case "unbind":
        bound.get(key)?.();
        bound.delete(key);
        reply({ id: request2.id, type: "success" });
        return;
      case "exec":
        void execute(state3, request2).then((value) => reply({ id: request2.id, type: "success", value: value ?? null }), (error) => reply({
          id: request2.id,
          type: "error",
          error_code: ERROR_CODE_NAMES.indexOf("request_failed"),
          msg: error instanceof Error ? error.message : String(error)
        }));
        return;
      default:
        reply({ id: request2.id, type: "success" });
    }
  }
  return {
    send: (text) => {
      assert(open, "the mock socket is open");
      if (text === "ping") {
        later(() => handlers2.message("pong"));
        return;
      }
      const request2 = parseRequest(text);
      if (request2 !== null)
        handle(request2);
    },
    close: () => {
      if (!open)
        return;
      for (const release of bound.values())
        release();
      bound.clear();
      open = false;
      outbox.length = 0;
      if (timer !== null)
        clearTimeout(timer);
      timer = null;
      setTimeout(() => handlers2.close(), 0);
    }
  };
}
async function execute(state3, request2) {
  const fn = state3.module[`$${request2.name}`];
  if (typeof fn !== "function")
    return null;
  return Reflect.apply(fn, state3.module, [...request2.args]);
}
function parseRequest(text) {
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null)
    return null;
  const field = (key) => Reflect.get(value, key);
  const id = field("id");
  const cmd = field("cmd");
  const sys = field("sys");
  const mod = field("mod");
  const index = field("index");
  const name = field("name");
  const args = field("args");
  if (typeof id !== "number" || typeof cmd !== "string" || typeof sys !== "string")
    return null;
  if (typeof mod !== "string" || typeof index !== "number" || typeof name !== "string")
    return null;
  return { id, cmd, sys, mod, index, name, args: Array.isArray(args) ? args : [] };
}

// node_modules/@placeos/ts-client/dist/generated/operations/metadata.js
var metadata_exports = {};
__export(metadata_exports, {
  bulkFetch: () => bulkFetch,
  childrenMetadata: () => childrenMetadata,
  destroy: () => destroy,
  history: () => history2,
  merge: () => merge,
  rename: () => rename,
  show: () => show,
  update: () => update
});

// node_modules/@placeos/ts-client/dist/generated/schemas.js
var TriggerConditionsComparisonOperatorSchema = /* @__PURE__ */ literal([
  "and",
  "equal",
  "exclusive_or",
  "greater_than",
  "greater_than_or_equal",
  "less_than",
  "less_than_or_equal",
  "not_equal",
  "or"
]);
var TriggerConditionsComparisonOperator = TriggerConditionsComparisonOperatorSchema;
var TriggerConditionsComparisonStatusVariableSchema = /* @__PURE__ */ object({
  mod: /* @__PURE__ */ string(),
  status: /* @__PURE__ */ string(),
  keys: /* @__PURE__ */ array(/* @__PURE__ */ string())
}, ["mod", "status", "keys"]);
var TriggerConditionsComparisonStatusVariable = TriggerConditionsComparisonStatusVariableSchema;
var TriggerConditionsComparisonSchema = /* @__PURE__ */ object({
  left: /* @__PURE__ */ nullable(
    /* @__PURE__ */ union([
      /* @__PURE__ */ boolean(),
      /* @__PURE__ */ number(),
      /* @__PURE__ */ integer(),
      TriggerConditionsComparisonStatusVariable,
      /* @__PURE__ */ string()
    ])
  ),
  operator: /* @__PURE__ */ nullable(TriggerConditionsComparisonOperator),
  right: /* @__PURE__ */ nullable(
    /* @__PURE__ */ union([
      /* @__PURE__ */ boolean(),
      /* @__PURE__ */ number(),
      /* @__PURE__ */ integer(),
      TriggerConditionsComparisonStatusVariable,
      /* @__PURE__ */ string()
    ])
  )
});
var TriggerConditionsComparison = TriggerConditionsComparisonSchema;
var TriggerConditionsTimeDependentTypeSchema = /* @__PURE__ */ literal(["at", "cron"]);
var TriggerConditionsTimeDependentType = TriggerConditionsTimeDependentTypeSchema;
var TriggerConditionsTimeDependentSchema = /* @__PURE__ */ object({
  type: /* @__PURE__ */ nullable(TriggerConditionsTimeDependentType),
  /** Unix time in seconds. */
  time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  cron: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var TriggerConditionsTimeDependent = TriggerConditionsTimeDependentSchema;
var TriggerConditionsSchema = /* @__PURE__ */ object({
  comparisons: /* @__PURE__ */ nullable(/* @__PURE__ */ array(TriggerConditionsComparison)),
  time_dependents: /* @__PURE__ */ nullable(
    /* @__PURE__ */ array(TriggerConditionsTimeDependent)
  )
});
var TriggerConditions = TriggerConditionsSchema;
var UserWorktimeBlockSchema = /* @__PURE__ */ object({
  start_time: /* @__PURE__ */ number(),
  end_time: /* @__PURE__ */ number(),
  location: /* @__PURE__ */ string()
}, ["start_time", "end_time", "location"]);
var UserWorktimeBlock = UserWorktimeBlockSchema;
var UserWorktimePreferenceSchema = /* @__PURE__ */ object({
  day_of_week: /* @__PURE__ */ integer("Int32"),
  blocks: /* @__PURE__ */ array(UserWorktimeBlock)
}, ["day_of_week", "blocks"]);
var UserWorktimePreference = UserWorktimePreferenceSchema;
var UserAdminResponseSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ integer(),
  name: /* @__PURE__ */ string(),
  nickname: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email: /* @__PURE__ */ string(),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  country: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  image: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  ui_theme: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  misc: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  login_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  staff_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  first_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  last_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  building: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  preferred_language: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email_digest: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  card_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  deleted: /* @__PURE__ */ boolean(),
  groups: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  sys_admin: /* @__PURE__ */ boolean(),
  support: /* @__PURE__ */ boolean(),
  locatable: /* @__PURE__ */ boolean(),
  login_count: /* @__PURE__ */ integer(),
  /** Unix time in seconds. */
  last_login: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  work_preferences: /* @__PURE__ */ array(UserWorktimePreference),
  work_overrides: /* @__PURE__ */ record(UserWorktimePreference),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo_upload_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, [
  "created_at",
  "name",
  "email",
  "deleted",
  "groups",
  "sys_admin",
  "support",
  "locatable",
  "login_count",
  "work_preferences",
  "work_overrides"
]);
var UserAdminResponse = UserAdminResponseSchema;
var AssetSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  identifier: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  serial_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  other_data: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  barcode: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  client_ids: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  map_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  bookable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  accessible: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  place_groups: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  assigned_to: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  assigned_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  features: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  images: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  notes: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  security_system_groups: /* @__PURE__ */ nullable(
    /* @__PURE__ */ array(/* @__PURE__ */ string())
  ),
  parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  asset_type_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  purchase_order_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var Asset = AssetSchema;
var AssetCategorySchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  hidden: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  parent_category_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var AssetCategory = AssetCategorySchema;
var AssetPurchaseOrderSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  purchase_order_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  invoice_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  supplier_details: /* @__PURE__ */ nullable(/* @__PURE__ */ json()),
  purchase_date: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  unit_price: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  expected_service_start_date: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  expected_service_end_date: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var AssetPurchaseOrder = AssetPurchaseOrderSchema;
var AssetTypeSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  brand: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  model_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  images: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  category_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  asset_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var AssetType = AssetTypeSchema;
var ControlSystemCameraFeedSchema = /* @__PURE__ */ object({
  name: /* @__PURE__ */ string(),
  url: /* @__PURE__ */ string()
}, ["name", "url"]);
var ControlSystemCameraFeed = ControlSystemCameraFeedSchema;
var TriggerActionsEmailSchema = /* @__PURE__ */ object({
  emails: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  content: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var TriggerActionsEmail = TriggerActionsEmailSchema;
var TriggerActionsFunctionSchema = /* @__PURE__ */ object({
  mod: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  method: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  args: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json()))
});
var TriggerActionsFunction = TriggerActionsFunctionSchema;
var TriggerActionsSchema = /* @__PURE__ */ object({
  functions: /* @__PURE__ */ nullable(/* @__PURE__ */ array(TriggerActionsFunction)),
  mailers: /* @__PURE__ */ nullable(/* @__PURE__ */ array(TriggerActionsEmail))
});
var TriggerActions = TriggerActionsSchema;
var SystemTriggersControlSystemDetailsSchema = /* @__PURE__ */ object({
  name: /* @__PURE__ */ string(),
  id: /* @__PURE__ */ string()
}, ["name", "id"]);
var SystemTriggersControlSystemDetails = SystemTriggersControlSystemDetailsSchema;
var TriggerInstanceSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  enabled: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  triggered: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  important: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  exec_enabled: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  playlists: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  webhook_secret: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  trigger_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  control_system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  trigger_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  control_system: /* @__PURE__ */ nullable(SystemTriggersControlSystemDetails),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var TriggerInstance = TriggerInstanceSchema;
var TriggerSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  actions: /* @__PURE__ */ nullable(TriggerActions),
  conditions: /* @__PURE__ */ nullable(TriggerConditions),
  debounce_period: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  important: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  enable_webhook: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  any_match: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  supported_methods: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  control_system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  trigger_instances: /* @__PURE__ */ nullable(/* @__PURE__ */ array(TriggerInstance)),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var Trigger = TriggerSchema;
var ZoneSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  tags: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  location: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  display_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  code: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  type: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  capacity: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  map_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  triggers: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  images: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  playlists: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  sign_layout: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  place_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  remove_triggers: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  add_triggers: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  trigger_data: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Trigger)),
  children_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  update_systems: /* @__PURE__ */ boolean()
}, ["update_systems"]);
var Zone = ZoneSchema;
var ModulesControlSystemDetailsSchema = /* @__PURE__ */ object({
  name: /* @__PURE__ */ string(),
  zone_data: /* @__PURE__ */ array(Zone)
}, ["name", "zone_data"]);
var ModulesControlSystemDetails = ModulesControlSystemDetailsSchema;
var ModulesDriverDetailsSchema = /* @__PURE__ */ object({
  name: /* @__PURE__ */ string(),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  module_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, ["name"]);
var ModulesDriverDetails = ModulesDriverDetailsSchema;
var ModuleSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  ip: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  port: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  tls: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  udp: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  makebreak: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  uri: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  custom_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  /** The number of the enum: 0 ssh, 1 device, 2 service, 3 websocket, 99 logic. */
  role: /* @__PURE__ */ nullable(/* @__PURE__ */ literal([0, 1, 2, 3, 99])),
  /** the alert level for stagehand issues */
  alert_level: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["low", "medium", "high", "critical"])
  ),
  connected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  running: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  notes: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  ignore_connected: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  ignore_startstop: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  has_runtime_error: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  /** Unix time in seconds. */
  error_timestamp: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  launch_on_execute: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  control_system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  driver_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  edge_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  driver: /* @__PURE__ */ nullable(ModulesDriverDetails),
  control_system: /* @__PURE__ */ nullable(ModulesControlSystemDetails),
  core_node: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var Module = ModuleSchema;
var GroupSchema = /* @__PURE__ */ object({
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  subsystems: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  default_permissions: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  ad_group_mappings: /* @__PURE__ */ nullable(
    /* @__PURE__ */ record(
      /* @__PURE__ */ tuple([/* @__PURE__ */ string(), /* @__PURE__ */ integer("Int32")])
    )
  ),
  features: /* @__PURE__ */ nullable(
    /* @__PURE__ */ record(/* @__PURE__ */ record(/* @__PURE__ */ json()))
  ),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  children_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32"))
});
var Group = GroupSchema;
var PlaylistScheduleSchema = /* @__PURE__ */ object({
  play_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  play_at_local: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  valid_until: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  valid_from: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  play_takeover: /* @__PURE__ */ boolean(),
  play_period: /* @__PURE__ */ integer("Int32"),
  play_cron: /* @__PURE__ */ string(),
  mask: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, ["play_takeover", "play_period", "play_cron"]);
var PlaylistSchedule = PlaylistScheduleSchema;
var PlaylistSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  orientation: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["unspecified", "landscape", "portrait", "square"])
  ),
  play_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  play_through_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /**
   * The number of the enum: 0 default, 1 cut, 2 cross_fade, 3 slide_top, 4 slide_left, 5
   * slide_right, 6 slide_bottom.
   */
  default_animation: /* @__PURE__ */ nullable(/* @__PURE__ */ literal([0, 1, 2, 3, 4, 5, 6])),
  random: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  enabled: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  distribution: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  default_duration: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  valid_from: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  valid_until: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  schedules: /* @__PURE__ */ nullable(/* @__PURE__ */ array(PlaylistSchedule)),
  shared_with: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Group)),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var Playlist = PlaylistSchema;
var PlaylistItemSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  tags: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  video_length: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  start_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  play_time: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  /**
   * The number of the enum: 0 default, 1 cut, 2 cross_fade, 3 slide_top, 4 slide_left, 5
   * slide_right, 6 slide_bottom.
   */
  animation: /* @__PURE__ */ nullable(/* @__PURE__ */ literal([0, 1, 2, 3, 4, 5, 6])),
  media_type: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["image", "video", "plugin", "webpage", "external_image"])
  ),
  orientation: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["unspecified", "landscape", "portrait", "square"])
  ),
  media_uri: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  media_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  thumbnail_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  plugin_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  plugin_params: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json())),
  play_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  valid_from: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  valid_until: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  shared_with: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Group)),
  playlists: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Playlist)),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var PlaylistItem = PlaylistItemSchema;
var SignagePluginSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  uri: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  playback_type: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["static", "interactive", "playsthrough"])
  ),
  plugin_type: /* @__PURE__ */ nullable(/* @__PURE__ */ literal(["plugin", "widget"])),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  enabled: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  params: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json())),
  defaults: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json())),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var SignagePlugin = SignagePluginSchema;
var SignageSyncSchema = /* @__PURE__ */ object({
  /** the zone describing the wall */
  zone_id: /* @__PURE__ */ string(),
  /** the wall grid, one string per row: 1 is a display, 0 is empty space */
  layout: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  /** this display's index among the 1s in the layout, row by row, left to right */
  index: /* @__PURE__ */ integer("Int32"),
  /** this display's zero-based column in the layout */
  column: /* @__PURE__ */ integer("Int32"),
  /** this display's zero-based row in the layout */
  row: /* @__PURE__ */ integer("Int32"),
  /** the number of columns in the layout */
  columns: /* @__PURE__ */ integer("Int32"),
  /** the number of rows in the layout */
  rows: /* @__PURE__ */ integer("Int32"),
  /**
   * unix epoch (ms) the timeline described by this payload starts, identical for every
   * display in the wall
   */
  effective_at: /* @__PURE__ */ integer()
}, ["zone_id", "layout", "index", "column", "row", "columns", "rows", "effective_at"]);
var SignageSync = SignageSyncSchema;
var SignageTemplateLayoutPositionSchema = /* @__PURE__ */ literal([
  "top",
  "bottom",
  "left",
  "right",
  "floating"
]);
var SignageTemplateLayoutPosition = SignageTemplateLayoutPositionSchema;
var SignageTemplateLayoutSchema = /* @__PURE__ */ object({
  plugin_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  position: SignageTemplateLayoutPosition,
  x_pos: /* @__PURE__ */ nullable(/* @__PURE__ */ number()),
  y_pos: /* @__PURE__ */ nullable(/* @__PURE__ */ number()),
  plugin_params: /* @__PURE__ */ record(/* @__PURE__ */ json())
}, ["position", "plugin_params"]);
var SignageTemplateLayout = SignageTemplateLayoutSchema;
var SignageTemplateSchema = /* @__PURE__ */ object({
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  tags: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  background_item_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  layouts: /* @__PURE__ */ nullable(/* @__PURE__ */ array(SignageTemplateLayout)),
  full_screen_takeover: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  merge: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  approval_requested: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  requested_by_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  approved: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  approved_by_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  approved_by_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  approved_by_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  live_template_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  background_media: /* @__PURE__ */ nullable(PlaylistItem),
  shared_with: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Group))
});
var SignageTemplate = SignageTemplateSchema;
var SignageTemplateSystemTemplateSchema = /* @__PURE__ */ object({
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  control_system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  template_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  schedule: /* @__PURE__ */ nullable(PlaylistSchedule),
  template_details: /* @__PURE__ */ nullable(SignageTemplate)
});
var SignageTemplateSystemTemplate = SignageTemplateSystemTemplateSchema;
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
  organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  timezone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  support_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  timetable_url: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  camera_feeds: /* @__PURE__ */ nullable(/* @__PURE__ */ array(ControlSystemCameraFeed)),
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
  sign_sync_zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  sign_sync_index: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  /** Unix time in seconds. */
  signage_last_seen: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  playlist_item_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  space_config: /* @__PURE__ */ nullable(/* @__PURE__ */ record(/* @__PURE__ */ json())),
  remove_zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  add_zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  zone_data: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Zone)),
  module_data: /* @__PURE__ */ nullable(/* @__PURE__ */ array(Module)),
  playlist_mappings: /* @__PURE__ */ nullable(
    /* @__PURE__ */ record(/* @__PURE__ */ array(/* @__PURE__ */ string()))
  ),
  playlist_config: /* @__PURE__ */ nullable(
    /* @__PURE__ */ record(
      /* @__PURE__ */ tuple([Playlist, /* @__PURE__ */ array(/* @__PURE__ */ string())])
    )
  ),
  playlist_media: /* @__PURE__ */ nullable(/* @__PURE__ */ array(PlaylistItem)),
  signage_plugins: /* @__PURE__ */ nullable(/* @__PURE__ */ array(SignagePlugin)),
  template_schedules: /* @__PURE__ */ nullable(
    /* @__PURE__ */ array(SignageTemplateSystemTemplate)
  ),
  sync: /* @__PURE__ */ nullable(SignageSync),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  update_triggers: /* @__PURE__ */ boolean()
}, ["update_triggers"]);
var ControlSystem = ControlSystemSchema;
var UserPublicResponseSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ integer(),
  name: /* @__PURE__ */ string(),
  nickname: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email: /* @__PURE__ */ string(),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  country: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  image: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  staff_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  first_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  last_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  building: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  preferred_language: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email_digest: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  deleted: /* @__PURE__ */ boolean(),
  groups: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  locatable: /* @__PURE__ */ boolean(),
  login_count: /* @__PURE__ */ integer(),
  /** Unix time in seconds. */
  last_login: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  work_preferences: /* @__PURE__ */ array(UserWorktimePreference),
  work_overrides: /* @__PURE__ */ record(UserWorktimePreference),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo_upload_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, [
  "created_at",
  "name",
  "email",
  "deleted",
  "groups",
  "locatable",
  "login_count",
  "work_preferences",
  "work_overrides"
]);
var UserPublicResponse = UserPublicResponseSchema;
var GroupUserSchema = /* @__PURE__ */ object({
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  group_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  permissions: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
  auto_assigned: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  group: /* @__PURE__ */ nullable(Group),
  user: /* @__PURE__ */ nullable(UserPublicResponse)
});
var GroupUser = GroupUserSchema;
var GroupsAdGroupSyncSchema = /* @__PURE__ */ object({
  user_id: /* @__PURE__ */ string(),
  ad_groups: /* @__PURE__ */ array(/* @__PURE__ */ string())
}, ["user_id", "ad_groups"]);
var GroupsAdGroupSync = GroupsAdGroupSyncSchema;
var GroupsCurrentGroupSchema = /* @__PURE__ */ object({
  group: Group,
  permissions: /* @__PURE__ */ integer("Int32")
}, ["group", "permissions"]);
var GroupsCurrentGroup = GroupsCurrentGroupSchema;
var ImagePayloadSchema = /* @__PURE__ */ object({
  type: /* @__PURE__ */ string(),
  mimeType: /* @__PURE__ */ string(),
  data: /* @__PURE__ */ string()
}, ["type", "mimeType", "data"]);
var ImagePayload = ImagePayloadSchema;
var MetadataInterfaceSchema = /* @__PURE__ */ object({
  name: /* @__PURE__ */ string(),
  description: /* @__PURE__ */ string(),
  /** In a response, a string of JSON text becomes its value. */
  details: /* @__PURE__ */ json({ decode_text: true }),
  parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  schema_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  editors: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  modified_by_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  updated_at: /* @__PURE__ */ integer(),
  created_at: /* @__PURE__ */ integer()
}, ["name", "description", "details", "editors", "updated_at", "created_at"]);
var MetadataInterface = MetadataInterfaceSchema;
var MetadataChildrenSchema = /* @__PURE__ */ object({
  zone: Zone,
  metadata: /* @__PURE__ */ record(MetadataInterface)
}, ["zone", "metadata"]);
var MetadataChildren = MetadataChildrenSchema;
var MetadataRenameSchema = /* @__PURE__ */ object({
  current_name: /* @__PURE__ */ string(),
  new_name: /* @__PURE__ */ string()
}, ["current_name", "new_name"]);
var MetadataRename = MetadataRenameSchema;
var ModulesPingResultSchema = /* @__PURE__ */ object({
  host: /* @__PURE__ */ string(),
  pingable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  warning: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  exception: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, ["host"]);
var ModulesPingResult = ModulesPingResultSchema;
var SettingsSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  modified_by_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  settings_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  /** The number of the enum: 0 none, 1 support, 2 admin, 3 never_display. */
  encryption_level: /* @__PURE__ */ nullable(/* @__PURE__ */ literal([0, 1, 2, 3])),
  settings_string: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  keys: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
  parent_type: /* @__PURE__ */ nullable(
    /* @__PURE__ */ literal(["control_system", "driver", "module", "zone"])
  ),
  parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var Settings = SettingsSchema;
var ShortUrlFormatSchema = /* @__PURE__ */ literal(["svg", "png"]);
var ShortUrlFormat = ShortUrlFormatSchema;
var ShortenerSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  updated_at: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  uri: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  description: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_email: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  user_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  redirect_count: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  enabled: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
  /** Unix time in seconds. */
  valid_from: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  /** Unix time in seconds. */
  valid_until: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
});
var Shortener = ShortenerSchema;
var SignageTemplatesApprovalMessageSchema = /* @__PURE__ */ object({
  message: /* @__PURE__ */ string()
}, ["message"]);
var SignageTemplatesApprovalMessage = SignageTemplatesApprovalMessageSchema;
var SignageTemplatesApproverSchema = /* @__PURE__ */ object({
  id: /* @__PURE__ */ string(),
  name: /* @__PURE__ */ string()
}, ["id", "name"]);
var SignageTemplatesApprover = SignageTemplatesApproverSchema;
var SystemsFunctionDetailsSchema = /* @__PURE__ */ object({
  arity: /* @__PURE__ */ integer("Int32"),
  params: /* @__PURE__ */ record(/* @__PURE__ */ json()),
  order: /* @__PURE__ */ array(/* @__PURE__ */ string())
}, ["arity", "params", "order"]);
var SystemsFunctionDetails = SystemsFunctionDetailsSchema;
var UserAdminMetadataResponseSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ integer(),
  name: /* @__PURE__ */ string(),
  nickname: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email: /* @__PURE__ */ string(),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  country: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  image: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  ui_theme: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  misc: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  login_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  staff_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  first_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  last_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  building: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  preferred_language: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email_digest: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  card_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  deleted: /* @__PURE__ */ boolean(),
  groups: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  sys_admin: /* @__PURE__ */ boolean(),
  support: /* @__PURE__ */ boolean(),
  locatable: /* @__PURE__ */ boolean(),
  login_count: /* @__PURE__ */ integer(),
  /** Unix time in seconds. */
  last_login: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  work_preferences: /* @__PURE__ */ array(UserWorktimePreference),
  work_overrides: /* @__PURE__ */ record(UserWorktimePreference),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo_upload_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  associated_metadata: /* @__PURE__ */ record(MetadataInterface),
  subsystem_access: /* @__PURE__ */ array(/* @__PURE__ */ string())
}, [
  "created_at",
  "name",
  "email",
  "deleted",
  "groups",
  "sys_admin",
  "support",
  "locatable",
  "login_count",
  "work_preferences",
  "work_overrides",
  "associated_metadata",
  "subsystem_access"
]);
var UserAdminMetadataResponse = UserAdminMetadataResponseSchema;
var UserGroupResponseSchema = /* @__PURE__ */ object({
  groups: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
}, ["groups"]);
var UserGroupResponse = UserGroupResponseSchema;
var UserPublicMetadataResponseSchema = /* @__PURE__ */ object({
  /** Unix time in seconds. */
  created_at: /* @__PURE__ */ integer(),
  name: /* @__PURE__ */ string(),
  nickname: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email: /* @__PURE__ */ string(),
  phone: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  country: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  image: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  staff_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  first_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  last_name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  building: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  department: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  preferred_language: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  email_digest: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  deleted: /* @__PURE__ */ boolean(),
  groups: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  locatable: /* @__PURE__ */ boolean(),
  login_count: /* @__PURE__ */ integer(),
  /** Unix time in seconds. */
  last_login: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
  work_preferences: /* @__PURE__ */ array(UserWorktimePreference),
  work_overrides: /* @__PURE__ */ record(UserWorktimePreference),
  authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  photo_upload_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
  associated_metadata: /* @__PURE__ */ record(MetadataInterface)
}, [
  "created_at",
  "name",
  "email",
  "deleted",
  "groups",
  "locatable",
  "login_count",
  "work_preferences",
  "work_overrides",
  "associated_metadata"
]);
var UserPublicMetadataResponse = UserPublicMetadataResponseSchema;
var UserResourceTokenSchema = /* @__PURE__ */ object({
  token: /* @__PURE__ */ string(),
  expires: /* @__PURE__ */ nullable(/* @__PURE__ */ integer())
}, ["token"]);
var UserResourceToken = UserResourceTokenSchema;
var ZonesZoneExecResponseSchema = /* @__PURE__ */ object({
  success: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  failure: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  module_missing: /* @__PURE__ */ array(/* @__PURE__ */ string())
}, ["success", "failure", "module_missing"]);
var ZonesZoneExecResponse = ZonesZoneExecResponseSchema;

// node_modules/@placeos/ts-client/dist/generated/operations/metadata.js
function bulkFetch(input, options) {
  return call(BULK_FETCH, input, options);
}
var BULK_FETCH = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/metadata/{name}/bulk",
  path_keys: ["name"],
  params: /* @__PURE__ */ parameters({
    /** the name of the metadata key to fetch */
    name: /* @__PURE__ */ string(),
    /** comma-separated list of parent IDs (zones, systems, users, etc.) */
    parent_ids: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["name", "parent_ids"]),
  body: null,
  response: /* @__PURE__ */ record(/* @__PURE__ */ nullable(MetadataInterface)),
  name: "metadata.bulkFetch"
});
function childrenMetadata(input, options) {
  return call(CHILDREN_METADATA, input, options);
}
var CHILDREN_METADATA = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/metadata/{id}/children",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be returned */
    id: /* @__PURE__ */ string(),
    /** the parent metadata is included in the results by default */
    include_parent: /* @__PURE__ */ boolean(),
    /** filter for a particular metadata key */
    name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(MetadataChildren),
  name: "metadata.childrenMetadata"
});
function destroy(input, options) {
  return call(DESTROY, input, options);
}
var DESTROY = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/metadata/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be returned */
    id: /* @__PURE__ */ string(),
    /** the name of the metadata key */
    name: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "name"]),
  body: null,
  response: "text",
  name: "metadata.destroy"
});
function history2(input, options) {
  return call(HISTORY, input, options);
}
var HISTORY = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/metadata/{id}/history",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be returned */
    id: /* @__PURE__ */ string(),
    /** the name of the metadata key */
    name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("Int32"),
    /** the starting offset of the result set. Used to implement pagination */
    offset: /* @__PURE__ */ integer("Int32"),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ record(/* @__PURE__ */ array(MetadataInterface)),
  name: "metadata.history"
});
function merge(input, options) {
  return call(MERGE, input, options);
}
var MERGE = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/metadata/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be updated */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: MetadataInterface,
  response: MetadataInterface,
  name: "metadata.merge"
});
function rename(input, options) {
  return call(RENAME, input, options);
}
var RENAME = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/metadata/{id}/name",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be renamed */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: MetadataRename,
  response: MetadataInterface,
  name: "metadata.rename"
});
function show(input, options) {
  return call(SHOW, input, options);
}
var SHOW = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/metadata/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be returned */
    id: /* @__PURE__ */ string(),
    /** the name of the metadata key */
    name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ record(MetadataInterface),
  name: "metadata.show"
});
function update(input, options) {
  return call(UPDATE, input, options);
}
var UPDATE = /* @__PURE__ */ operation({
  method: "PUT",
  path: "/api/engine/v2/metadata/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the parent id of the metadata to be replaced */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: MetadataInterface,
  response: MetadataInterface,
  name: "metadata.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/modules.js
var modules_exports = {};
__export(modules_exports, {
  create: () => create,
  destroy: () => destroy2,
  execute: () => execute2,
  load: () => load,
  logs: () => logs,
  ping: () => ping,
  query: () => query,
  settings: () => settings,
  show: () => show2,
  showError: () => showError,
  start: () => start,
  state: () => state,
  stateLookup: () => stateLookup,
  stateValue: () => stateValue,
  stop: () => stop,
  update: () => update2
});
function create(input, options) {
  return call(CREATE, input, options);
}
var CREATE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/modules",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** add the new module to this control system */
    system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** the organisation that owns a module not bound to a system (cluster admins only) */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Module,
  response: Module,
  name: "modules.create"
});
function destroy2(input, options) {
  return call(DESTROY2, input, options);
}
var DESTROY2 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/modules/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "modules.destroy"
});
function execute2(input, options) {
  return call(EXECUTE, input, options);
}
var EXECUTE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/modules/{id}/exec/{method}",
  path_keys: ["id", "method"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** the name of the methodm we want to execute */
    method: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "method"]),
  body: /* @__PURE__ */ array(/* @__PURE__ */ json()),
  response: /* @__PURE__ */ json(),
  name: "modules.execute"
});
function load(input, options) {
  return call(LOAD, input, options);
}
var LOAD = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/modules/{id}/load",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ boolean(),
  name: "modules.load"
});
function logs(input, options) {
  return call(LOGS, input, options);
}
var LOGS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}/logs",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** how long to capture logs for, in seconds, up to 129600 (36 hours) */
    seconds: /* @__PURE__ */ integer("Int32"),
    /**
     * the minimum level of the lines captured: trace, debug, info, notice, warn, error or
     * fatal
     */
    level: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "modules.logs"
});
function ping(input, options) {
  return call(PING, input, options);
}
var PING = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/modules/{id}/ping",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: ModulesPingResult,
  name: "modules.ping"
});
function query(input = {}, options) {
  return call(QUERY, input, options);
}
var QUERY = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** only return modules updated before this time (unix epoch) */
    as_of: /* @__PURE__ */ nullable(/* @__PURE__ */ integer()),
    /**
     * only return modules running in this system (query params are ignored if this is provided)
     */
    control_system_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return instances of this driver */
    driver_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** do not return logic modules (return only modules that can exist in multiple systems) */
    no_logic: /* @__PURE__ */ boolean(),
    /** return only running modules */
    running: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** only rows owned by this organisation (must be within reach) */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(Module),
  name: "modules.query"
});
function settings(input, options) {
  return call(SETTINGS, input, options);
}
var SETTINGS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}/settings",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(Settings),
  name: "modules.settings"
});
function show2(input, options) {
  return call(SHOW2, input, options);
}
var SHOW2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** return the driver details along with the module? */
    complete: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: Module,
  name: "modules.show"
});
function showError(input, options) {
  return call(SHOW_ERROR, input, options);
}
var SHOW_ERROR = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}/error",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  name: "modules.showError"
});
function start(input, options) {
  return call(START, input, options);
}
var START = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/modules/{id}/start",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "modules.start"
});
function state(input, options) {
  return call(STATE, input, options);
}
var STATE = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}/state",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ record(/* @__PURE__ */ string()),
  name: "modules.state"
});
function stateLookup(input, options) {
  return call(STATE_LOOKUP, input, options);
}
var STATE_LOOKUP = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}/state/{key}",
  path_keys: ["id", "key"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** that name of the status we are after */
    key: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "key"]),
  body: null,
  response: /* @__PURE__ */ string(),
  name: "modules.stateLookup"
});
function stateValue(input, options) {
  return call(STATE_VALUE, input, options);
}
var STATE_VALUE = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/modules/{id}/state/{key}/value",
  path_keys: ["id", "key"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** the name of the status variable */
    key: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "key"]),
  body: null,
  response: /* @__PURE__ */ json(),
  name: "modules.stateValue"
});
function stop(input, options) {
  return call(STOP, input, options);
}
var STOP = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/modules/{id}/stop",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "modules.stop"
});
function update2(input, options) {
  return call(UPDATE2, input, options);
}
var UPDATE2 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/modules/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: Module,
  response: Module,
  name: "modules.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/settings.js
var settings_exports = {};
__export(settings_exports, {
  create: () => create2,
  destroy: () => destroy3,
  history: () => history3,
  query: () => query2,
  show: () => show3,
  update: () => update3
});
function create2(input, options) {
  return call(CREATE2, input, options);
}
var CREATE2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/settings",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Settings,
  response: Settings,
  name: "settings.create"
});
function destroy3(input, options) {
  return call(DESTROY3, input, options);
}
var DESTROY3 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/settings/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "settings.destroy"
});
function history3(input, options) {
  return call(HISTORY2, input, options);
}
var HISTORY2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/settings/{id}/history",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("Int32"),
    /** the starting offset of the result set. Used to implement pagination */
    offset: /* @__PURE__ */ integer("Int32"),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(Settings),
  name: "settings.history"
});
function query2(input = {}, options) {
  return call(QUERY2, input, options);
}
var QUERY2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/settings",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(Settings),
  name: "settings.query"
});
function show3(input, options) {
  return call(SHOW3, input, options);
}
var SHOW3 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/settings/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: Settings,
  name: "settings.show"
});
function update3(input, options) {
  return call(UPDATE3, input, options);
}
var UPDATE3 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/settings/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: Settings,
  response: Settings,
  name: "settings.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/systems.js
var systems_exports = {};
__export(systems_exports, {
  addModule: () => addModule,
  camera: () => camera,
  create: () => create3,
  destroy: () => destroy4,
  execute: () => execute3,
  findByEmail: () => findByEmail,
  functions: () => functions,
  metadata: () => metadata,
  query: () => query3,
  removeModule: () => removeModule,
  settings: () => settings2,
  show: () => show4,
  start: () => start2,
  state: () => state2,
  stateLookup: () => stateLookup2,
  stop: () => stop2,
  sysZones: () => sysZones,
  types: () => types,
  update: () => update4
});
function addModule(input, options) {
  return call(ADD_MODULE, input, options);
}
var ADD_MODULE = /* @__PURE__ */ operation({
  method: "PUT",
  path: "/api/engine/v2/systems/{sys_id}/module/{module_id}",
  path_keys: ["sys_id", "module_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    module_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "module_id"]),
  body: null,
  response: ControlSystem,
  name: "systems.addModule"
});
function camera(input, options) {
  return call(CAMERA, input, options);
}
var CAMERA = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/camera/{name}",
  path_keys: ["sys_id", "name"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /**
     * the exact camera feed name from the system's camera_feeds. Use %20 or + for a space
     * and %2B for a literal plus.
     */
    name: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "name"]),
  body: null,
  response: /* @__PURE__ */ nullable(ImagePayload),
  name: "systems.camera"
});
function create3(input, options) {
  return call(CREATE3, input, options);
}
var CREATE3 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/systems",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: ControlSystem,
  response: ControlSystem,
  name: "systems.create"
});
function destroy4(input, options) {
  return call(DESTROY4, input, options);
}
var DESTROY4 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/systems/{sys_id}",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: "text",
  name: "systems.destroy"
});
function execute3(input, options) {
  return call(EXECUTE2, input, options);
}
var EXECUTE2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/systems/{sys_id}/{module_slug}/{method}",
  path_keys: ["sys_id", "module_slug", "method"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** the combined module class and index, index is optional and defaults to 1 */
    module_slug: /* @__PURE__ */ string(),
    /** the method to execute on the module */
    method: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "module_slug", "method"]),
  body: /* @__PURE__ */ array(/* @__PURE__ */ json()),
  response: /* @__PURE__ */ json(),
  name: "systems.execute"
});
function findByEmail(input, options) {
  return call(FIND_BY_EMAIL, input, options);
}
var FIND_BY_EMAIL = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/with_emails",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** comma seperated list of emails */
    in: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["in"]),
  body: null,
  response: /* @__PURE__ */ array(ControlSystem),
  name: "systems.findByEmail"
});
function functions(input, options) {
  return call(FUNCTIONS, input, options);
}
var FUNCTIONS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/functions/{module_slug}",
  path_keys: ["sys_id", "module_slug"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** the combined module class and index, index is optional and defaults to 1 */
    module_slug: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "module_slug"]),
  body: null,
  response: /* @__PURE__ */ record(SystemsFunctionDetails),
  name: "systems.functions"
});
function metadata(input, options) {
  return call(METADATA, input, options);
}
var METADATA = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/metadata",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: /* @__PURE__ */ record(MetadataInterface),
  name: "systems.metadata"
});
function query3(input = {}, options) {
  return call(QUERY3, input, options);
}
var QUERY3 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** return only bookable or non-bookable rooms (returns both when not specified) */
    bookable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** return only rooms with capacity equal or greater than that provided */
    capacity: /* @__PURE__ */ nullable(/* @__PURE__ */ integer("Int32")),
    /** return only systems whos resource address match one of the emails provided */
    email: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /** return only rooms who have all of the features requested */
    features: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /** return only systems which have the module id provided */
    module_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** return systems which are using the trigger id provided */
    trigger_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** return systems which are in the zones provided */
    zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /**
     * return systems anchored by this group's GroupZone rows; non-support callers must have
     * Read on the group
     */
    group_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * return systems in any zone the caller can reach (transitively) within the given subsystem
     * code, e.g. 'signage'
     */
    subsystem: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** return systems which are public */
    public: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** return systems which are signage */
    signage: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** only rows owned by this organisation (must be within reach) */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(ControlSystem),
  name: "systems.query"
});
function removeModule(input, options) {
  return call(REMOVE_MODULE, input, options);
}
var REMOVE_MODULE = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/systems/{sys_id}/module/{module_id}",
  path_keys: ["sys_id", "module_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    module_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "module_id"]),
  body: null,
  response: ControlSystem,
  name: "systems.removeModule"
});
function settings2(input, options) {
  return call(SETTINGS2, input, options);
}
var SETTINGS2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/settings",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: /* @__PURE__ */ array(Settings),
  name: "systems.settings"
});
function show4(input, options) {
  return call(SHOW4, input, options);
}
var SHOW4 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** return the system with the zone, module and driver information collected */
    complete: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: ControlSystem,
  name: "systems.show"
});
function start2(input, options) {
  return call(START2, input, options);
}
var START2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/systems/{sys_id}/start",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** start modules that only occur in the selected system */
    single_occurrence: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: "text",
  name: "systems.start"
});
function state2(input, options) {
  return call(STATE2, input, options);
}
var STATE2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/{module_slug}",
  path_keys: ["sys_id", "module_slug"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** the combined module class and index, index is optional and defaults to 1 */
    module_slug: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "module_slug"]),
  body: null,
  response: /* @__PURE__ */ record(/* @__PURE__ */ string()),
  name: "systems.state"
});
function stateLookup2(input, options) {
  return call(STATE_LOOKUP2, input, options);
}
var STATE_LOOKUP2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/{module_slug}/{key}",
  path_keys: ["sys_id", "module_slug", "key"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** the combined module class and index, index is optional and defaults to 1 */
    module_slug: /* @__PURE__ */ string(),
    /** the status key we are interested in */
    key: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "module_slug", "key"]),
  body: null,
  response: /* @__PURE__ */ json(),
  name: "systems.stateLookup"
});
function stop2(input, options) {
  return call(STOP2, input, options);
}
var STOP2 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/systems/{sys_id}/stop",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /** stop modules that only occur in the selected system */
    single_occurrence: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: "text",
  name: "systems.stop"
});
function sysZones(input, options) {
  return call(SYS_ZONES, input, options);
}
var SYS_ZONES = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/zones",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: /* @__PURE__ */ array(Zone),
  name: "systems.sysZones"
});
function types(input, options) {
  return call(TYPES, input, options);
}
var TYPES = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/systems/{sys_id}/types",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id"]),
  body: null,
  response: /* @__PURE__ */ record(/* @__PURE__ */ integer("Int32")),
  name: "systems.types"
});
function update4(input, options) {
  return call(UPDATE4, input, options);
}
var UPDATE4 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/systems/{sys_id}",
  path_keys: ["sys_id"],
  params: /* @__PURE__ */ parameters({
    sys_id: /* @__PURE__ */ string(),
    /**
     * must be provided to prevent overwriting newer config with old, in the case where
     * multiple people might be editing a system
     */
    version: /* @__PURE__ */ integer("Int32"),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["sys_id", "version"]),
  body: ControlSystem,
  response: ControlSystem,
  name: "systems.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/asset-categories.js
var asset_categories_exports = {};
__export(asset_categories_exports, {
  create: () => create4,
  destroy: () => destroy5,
  query: () => query4,
  show: () => show5,
  update: () => update5
});
function create4(input, options) {
  return call(CREATE4, input, options);
}
var CREATE4 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/asset_categories",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: AssetCategory,
  response: AssetCategory,
  name: "asset_categories.create"
});
function destroy5(input, options) {
  return call(DESTROY5, input, options);
}
var DESTROY5 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/asset_categories/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "asset_categories.destroy"
});
function query4(input = {}, options) {
  return call(QUERY4, input, options);
}
var QUERY4 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/asset_categories",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * true returns only hidden categories, false only non-hidden categories; omit to return all
     * categories
     */
    hidden: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(AssetCategory),
  name: "asset_categories.query"
});
function show5(input, options) {
  return call(SHOW5, input, options);
}
var SHOW5 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/asset_categories/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: AssetCategory,
  name: "asset_categories.show"
});
function update5(input, options) {
  return call(UPDATE5, input, options);
}
var UPDATE5 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/asset_categories/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: AssetCategory,
  response: AssetCategory,
  name: "asset_categories.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/asset-purchase-orders.js
var asset_purchase_orders_exports = {};
__export(asset_purchase_orders_exports, {
  create: () => create5,
  destroy: () => destroy6,
  query: () => query5,
  show: () => show6,
  update: () => update6
});
function create5(input, options) {
  return call(CREATE5, input, options);
}
var CREATE5 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/asset_purchase_orders",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: AssetPurchaseOrder,
  response: AssetPurchaseOrder,
  name: "asset_purchase_orders.create"
});
function destroy6(input, options) {
  return call(DESTROY6, input, options);
}
var DESTROY6 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/asset_purchase_orders/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "asset_purchase_orders.destroy"
});
function query5(input = {}, options) {
  return call(QUERY5, input, options);
}
var QUERY5 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/asset_purchase_orders",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(AssetPurchaseOrder),
  name: "asset_purchase_orders.query"
});
function show6(input, options) {
  return call(SHOW6, input, options);
}
var SHOW6 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/asset_purchase_orders/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: AssetPurchaseOrder,
  name: "asset_purchase_orders.show"
});
function update6(input, options) {
  return call(UPDATE6, input, options);
}
var UPDATE6 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/asset_purchase_orders/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: AssetPurchaseOrder,
  response: AssetPurchaseOrder,
  name: "asset_purchase_orders.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/asset-types.js
var asset_types_exports = {};
__export(asset_types_exports, {
  create: () => create6,
  destroy: () => destroy7,
  query: () => query6,
  show: () => show7,
  update: () => update7
});
function create6(input, options) {
  return call(CREATE6, input, options);
}
var CREATE6 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/asset_types",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: AssetType,
  response: AssetType,
  name: "asset_types.create"
});
function destroy7(input, options) {
  return call(DESTROY7, input, options);
}
var DESTROY7 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/asset_types/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "asset_types.destroy"
});
function query6(input = {}, options) {
  return call(QUERY6, input, options);
}
var QUERY6 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/asset_types",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** only return asset types with exactly this brand */
    brand: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return asset types with exactly this model number */
    model_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return asset types in this asset category id */
    category_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * limits asset_count to assets whose zone_id is this zone id; does not filter the asset
     * types returned
     */
    zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(AssetType),
  name: "asset_types.query"
});
function show7(input, options) {
  return call(SHOW7, input, options);
}
var SHOW7 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/asset_types/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: AssetType,
  name: "asset_types.show"
});
function update7(input, options) {
  return call(UPDATE7, input, options);
}
var UPDATE7 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/asset_types/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: AssetType,
  response: AssetType,
  name: "asset_types.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/assets.js
var assets_exports = {};
__export(assets_exports, {
  bulkCreate: () => bulkCreate,
  bulkDestroy: () => bulkDestroy,
  bulkUpdate: () => bulkUpdate,
  create: () => create7,
  destroy: () => destroy8,
  query: () => query7,
  show: () => show8,
  update: () => update8
});
function bulkCreate(input, options) {
  return call(BULK_CREATE, input, options);
}
var BULK_CREATE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/assets/bulk",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: /* @__PURE__ */ array(Asset),
  response: /* @__PURE__ */ array(Asset),
  name: "assets.bulkCreate"
});
function bulkDestroy(input, options) {
  return call(BULK_DESTROY, input, options);
}
var BULK_DESTROY = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/assets/bulk",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  response: "text",
  name: "assets.bulkDestroy"
});
function bulkUpdate(input, options) {
  return call(BULK_UPDATE, input, options);
}
var BULK_UPDATE = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/assets/bulk",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: /* @__PURE__ */ array(Asset),
  response: /* @__PURE__ */ array(Asset),
  name: "assets.bulkUpdate"
});
function create7(input, options) {
  return call(CREATE7, input, options);
}
var CREATE7 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/assets",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Asset,
  response: Asset,
  name: "assets.create"
});
function destroy8(input, options) {
  return call(DESTROY8, input, options);
}
var DESTROY8 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/assets/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "assets.destroy"
});
function query7(input = {}, options) {
  return call(QUERY7, input, options);
}
var QUERY7 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/assets",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** only return assets whose zone_id field is this zone id */
    zone_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * comma separated zone ids; only return assets whose zones list contains every one of them
     */
    zones: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /** only return assets of this asset type id */
    type_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return assets acquired on this asset purchase order id */
    order_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return assets with exactly this barcode */
    barcode: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** only return assets with exactly this serial number */
    serial_number: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** true returns only bookable assets, false only non-bookable assets; omit for both */
    bookable: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** true returns only accessible assets, false only non-accessible assets; omit for both */
    accessible: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /** comma separated features; returns assets that have any of these features */
    features: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(Asset),
  name: "assets.query"
});
function show8(input, options) {
  return call(SHOW8, input, options);
}
var SHOW8 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/assets/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: Asset,
  name: "assets.show"
});
function update8(input, options) {
  return call(UPDATE8, input, options);
}
var UPDATE8 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/assets/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: Asset,
  response: Asset,
  name: "assets.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/groups.js
var groups_exports = {};
__export(groups_exports, {
  create: () => create8,
  current: () => current,
  destroy: () => destroy9,
  features: () => features,
  query: () => query8,
  show: () => show9,
  syncAdGroups: () => syncAdGroups,
  update: () => update9
});
function create8(input, options) {
  return call(CREATE8, input, options);
}
var CREATE8 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/groups",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Group,
  response: Group,
  name: "groups.create"
});
function current(input = {}, options) {
  return call(CURRENT, input, options);
}
var CURRENT = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/groups/current",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** filter to groups participating in this subsystem (e.g. 'signage') */
    subsystem: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(GroupsCurrentGroup),
  name: "groups.current"
});
function destroy9(input, options) {
  return call(DESTROY9, input, options);
}
var DESTROY9 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/groups/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "groups.destroy"
});
function features(input, options) {
  return call(FEATURES, input, options);
}
var FEATURES = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/groups/{id}/features",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** only return this subsystem's features */
    subsystem: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ record(/* @__PURE__ */ record(/* @__PURE__ */ json())),
  name: "groups.features"
});
function query8(input = {}, options) {
  return call(QUERY8, input, options);
}
var QUERY8 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/groups",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** filter by parent group id; pass 'root' for root-level groups */
    parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** case-insensitive substring search on name (SQL ILIKE) */
    q: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** include children_count for each group (useful for tree views) */
    include_children_count: /* @__PURE__ */ boolean(),
    limit: /* @__PURE__ */ integer("Int32"),
    offset: /* @__PURE__ */ integer("Int32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(Group),
  name: "groups.query"
});
function show9(input, options) {
  return call(SHOW9, input, options);
}
var SHOW9 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/groups/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: Group,
  name: "groups.show"
});
function syncAdGroups(input, options) {
  return call(SYNC_AD_GROUPS, input, options);
}
var SYNC_AD_GROUPS = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/groups/ad_groups/sync",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: GroupsAdGroupSync,
  response: /* @__PURE__ */ array(GroupUser),
  name: "groups.syncAdGroups"
});
function update9(input, options) {
  return call(UPDATE9, input, options);
}
var UPDATE9 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/groups/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: Group,
  response: Group,
  name: "groups.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/short-url.js
var short_url_exports = {};
__export(short_url_exports, {
  create: () => create9,
  destroy: () => destroy10,
  generateQrCode: () => generateQrCode,
  pngQr: () => pngQr,
  query: () => query9,
  show: () => show10,
  svgQr: () => svgQr,
  update: () => update10
});
function create9(input, options) {
  return call(CREATE9, input, options);
}
var CREATE9 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/short_url",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Shortener,
  response: Shortener,
  name: "short_url.create"
});
function destroy10(input, options) {
  return call(DESTROY10, input, options);
}
var DESTROY10 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/short_url/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "short_url.destroy"
});
function generateQrCode(input, options) {
  return call(GENERATE_QR_CODE, input, options);
}
var GENERATE_QR_CODE = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/short_url/qr_code",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** the contents of the QR code */
    content: /* @__PURE__ */ string(),
    /** file format of the response */
    format: ShortUrlFormat,
    /** size of the QR code in pixels. Between 72px and 512px */
    size: /* @__PURE__ */ integer("Int32"),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    id: /* @__PURE__ */ string()
  }, ["content", "id"]),
  body: null,
  response: "bytes",
  name: "short_url.generateQrCode"
});
function pngQr(input, options) {
  return call(PNG_QR, input, options);
}
var PNG_QR = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/short_url/{id}/qr_code.png",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** size of the QR code in pixels. Between 72px and 512px */
    size: /* @__PURE__ */ integer("Int32"),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "bytes",
  name: "short_url.pngQr"
});
function query9(input = {}, options) {
  return call(QUERY9, input, options);
}
var QUERY9 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/short_url",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(Shortener),
  name: "short_url.query"
});
function show10(input, options) {
  return call(SHOW10, input, options);
}
var SHOW10 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/short_url/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: Shortener,
  name: "short_url.show"
});
function svgQr(input, options) {
  return call(SVG_QR, input, options);
}
var SVG_QR = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/short_url/{id}/qr_code.svg",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "short_url.svgQr"
});
function update10(input, options) {
  return call(UPDATE10, input, options);
}
var UPDATE10 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/short_url/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: Shortener,
  response: Shortener,
  name: "short_url.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/signage-templates.js
var signage_templates_exports = {};
__export(signage_templates_exports, {
  approve: () => approve,
  approvers: () => approvers,
  create: () => create10,
  destroy: () => destroy11,
  destroyDraft: () => destroyDraft,
  query: () => query10,
  requestApproval: () => requestApproval,
  share: () => share,
  show: () => show11,
  update: () => update11
});
function approve(input, options) {
  return call(APPROVE, input, options);
}
var APPROVE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/signage/templates/{id}/approve",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: SignageTemplate,
  name: "signage_templates.approve"
});
function approvers(input, options) {
  return call(APPROVERS, input, options);
}
var APPROVERS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/signage/templates/approvers",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** group to find approvers for */
    group_id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["group_id"]),
  body: null,
  response: /* @__PURE__ */ array(SignageTemplatesApprover),
  name: "signage_templates.approvers"
});
function create10(input, options) {
  return call(CREATE10, input, options);
}
var CREATE10 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/signage/templates",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** group id to auto-link the new template to (required for non-admin callers) */
    group_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: SignageTemplate,
  response: SignageTemplate,
  name: "signage_templates.create"
});
function destroy11(input, options) {
  return call(DESTROY11, input, options);
}
var DESTROY11 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/signage/templates/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * remove the template from this group instead of deleting it outright (caller needs
     * Delete or Manage on the group); the template is deleted if no group links remain
     */
    group_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "signage_templates.destroy"
});
function destroyDraft(input, options) {
  return call(DESTROY_DRAFT, input, options);
}
var DESTROY_DRAFT = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/signage/templates/{id}/draft",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "signage_templates.destroyDraft"
});
function query10(input = {}, options) {
  return call(QUERY10, input, options);
}
var QUERY10 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/signage/templates",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** filter to templates linked to this group (caller must have Read on the group) */
    group_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** case-insensitive substring search on name and description (SQL ILIKE) */
    q: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** return the approved (live) versions even when pending drafts exist */
    approved: /* @__PURE__ */ boolean(),
    limit: /* @__PURE__ */ integer("Int32"),
    offset: /* @__PURE__ */ integer("Int32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(SignageTemplate),
  name: "signage_templates.query"
});
function requestApproval(input, options) {
  return call(REQUEST_APPROVAL, input, options);
}
var REQUEST_APPROVAL = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/signage/templates/{id}/request_approval",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** group whose approvers should be notified */
    group_id: /* @__PURE__ */ string(),
    /** notify only this approver (must have approve or manage permission in the group) */
    approver_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "group_id"]),
  body: SignageTemplatesApprovalMessage,
  response: "text",
  name: "signage_templates.requestApproval"
});
function share(input, options) {
  return call(SHARE, input, options);
}
var SHARE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/signage/templates/share",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** comma-separated template ids to share into the target group */
    items: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /** target group id (must participate in the 'signage' subsystem) */
    to: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["items", "to"]),
  body: null,
  response: /* @__PURE__ */ object({
    linked: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    already_present: /* @__PURE__ */ array(/* @__PURE__ */ string())
  }, ["linked", "already_present"]),
  name: "signage_templates.share"
});
function show11(input, options) {
  return call(SHOW11, input, options);
}
var SHOW11 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/signage/templates/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** return the approved (live) version even when a pending draft exists */
    approved: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: SignageTemplate,
  name: "signage_templates.show"
});
function update11(input, options) {
  return call(UPDATE11, input, options);
}
var UPDATE11 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/signage/templates/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: SignageTemplate,
  response: SignageTemplate,
  name: "signage_templates.update"
});

// node_modules/@placeos/ts-client/dist/generated/operations/users.js
var users_exports = {};
__export(users_exports, {
  create: () => create11,
  current: () => current2,
  deleteResourceToken: () => deleteResourceToken,
  destroy: () => destroy12,
  groups: () => groups,
  metadata: () => metadata2,
  query: () => query11,
  resourceToken: () => resourceToken,
  revive: () => revive,
  search: () => search,
  show: () => show12,
  update: () => update12,
  userResourceToken: () => userResourceToken
});
function create11(input, options) {
  return call(CREATE11, input, options);
}
var CREATE11 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/users",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: /* @__PURE__ */ json(),
  response: /* @__PURE__ */ union([
    UserAdminMetadataResponse,
    UserAdminResponse,
    UserPublicMetadataResponse,
    UserPublicResponse
  ]),
  name: "users.create"
});
function current2(input = {}, options) {
  return call(CURRENT2, input, options);
}
var CURRENT2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/users/current",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: UserAdminMetadataResponse,
  name: "users.current"
});
function deleteResourceToken(input, options) {
  return call(DELETE_RESOURCE_TOKEN, input, options);
}
var DELETE_RESOURCE_TOKEN = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/users/{id}/resource_token",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "users.deleteResourceToken"
});
function destroy12(input, options) {
  return call(DESTROY12, input, options);
}
var DESTROY12 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/users/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    force_removal: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "users.destroy"
});
function groups(input, options) {
  return call(GROUPS, input, options);
}
var GROUPS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/users/groups",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** the user emails whos group membership we are interested */
    emails: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["emails"]),
  body: null,
  response: /* @__PURE__ */ array(UserGroupResponse),
  name: "users.groups"
});
function metadata2(input, options) {
  return call(METADATA2, input, options);
}
var METADATA2 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/users/{id}/metadata",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    /** filter metadata by a particular entry */
    name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ record(MetadataInterface),
  name: "users.metadata"
});
function query11(input = {}, options) {
  return call(QUERY11, input, options);
}
var QUERY11 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/users",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** include soft deleted users in the results */
    include_deleted: /* @__PURE__ */ boolean(),
    /** include user metadata in the response */
    include_metadata: /* @__PURE__ */ boolean(),
    /** admin users can view other domains, ignored for other users */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * admin users can list the users of every domain owned by this organisation (must be within
     * reach)
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(
    /* @__PURE__ */ union([
      UserAdminMetadataResponse,
      UserAdminResponse,
      UserPublicMetadataResponse,
      UserPublicResponse
    ])
  ),
  name: "users.query"
});
function resourceToken(input = {}, options) {
  return call(RESOURCE_TOKEN, input, options);
}
var RESOURCE_TOKEN = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/users/resource_token",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: UserResourceToken,
  name: "users.resourceToken"
});
function revive(input, options) {
  return call(REVIVE, input, options);
}
var REVIVE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/users/{id}/revive",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "users.revive"
});
function search(input, options) {
  return call(SEARCH, input, options);
}
var SEARCH = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/users/metadata/search",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** filter expression in JSONPath format */
    filter: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("Int32"),
    /** the starting offset of the result set. Used to implement pagination */
    offset: /* @__PURE__ */ integer("Int32"),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["filter"]),
  body: null,
  response: /* @__PURE__ */ array(
    /* @__PURE__ */ union([
      UserAdminMetadataResponse,
      UserAdminResponse,
      UserPublicMetadataResponse,
      UserPublicResponse
    ])
  ),
  name: "users.search"
});
function show12(input, options) {
  return call(SHOW12, input, options);
}
var SHOW12 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/users/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    /** include user metadata in the response */
    include_metadata: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ union([
    UserAdminMetadataResponse,
    UserAdminResponse,
    UserPublicMetadataResponse,
    UserPublicResponse
  ]),
  name: "users.show"
});
function update12(input, options) {
  return call(UPDATE12, input, options);
}
var UPDATE12 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/users/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: /* @__PURE__ */ json(),
  response: /* @__PURE__ */ union([
    UserAdminMetadataResponse,
    UserAdminResponse,
    UserPublicMetadataResponse,
    UserPublicResponse
  ]),
  name: "users.update"
});
function userResourceToken(input, options) {
  return call(USER_RESOURCE_TOKEN, input, options);
}
var USER_RESOURCE_TOKEN = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/users/{id}/resource_token",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    /** the id of the user */
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: UserResourceToken,
  name: "users.userResourceToken"
});

// node_modules/@placeos/ts-client/dist/generated/operations/zones.js
var zones_exports = {};
__export(zones_exports, {
  create: () => create12,
  destroy: () => destroy13,
  metadata: () => metadata3,
  query: () => query12,
  show: () => show13,
  tags: () => tags,
  triggerInstances: () => triggerInstances,
  update: () => update13,
  zoneExecute: () => zoneExecute
});
function create12(input, options) {
  return call(CREATE12, input, options);
}
var CREATE12 = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/zones",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /** the organisation that owns a new root zone (cluster admins only) */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: Zone,
  response: Zone,
  name: "zones.create"
});
function destroy13(input, options) {
  return call(DESTROY13, input, options);
}
var DESTROY13 = /* @__PURE__ */ operation({
  method: "DELETE",
  path: "/api/engine/v2/zones/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: "text",
  name: "zones.destroy"
});
function metadata3(input, options) {
  return call(METADATA3, input, options);
}
var METADATA3 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/zones/{id}/metadata",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** only return the metadata key we are interested in */
    name: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ record(MetadataInterface),
  name: "zones.metadata"
});
function query12(input = {}, options) {
  return call(QUERY12, input, options);
}
var QUERY12 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/zones",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * only return zones who have this zone as a parent (supports comma-separated list). Use
     * 'root' to get zones with no parent
     */
    parent_id: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /** return zones with particular tags */
    tags: /* @__PURE__ */ nullable(/* @__PURE__ */ array(/* @__PURE__ */ string())),
    /**
     * filter to zones a group has direct GroupZone anchors on; non-support callers must have
     * Read on the group. Forces include_children_count=true so callers can drill down.
     */
    group_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** include children_count for each zone (useful for tree views) */
    include_children_count: /* @__PURE__ */ boolean(),
    /** with group_id, include anchor zones and their descendants, excluding denied subtrees */
    descendants: /* @__PURE__ */ boolean(),
    /** only rows owned by this organisation (must be within reach) */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /**
     * true: only zones configured as a video wall (sign_layout set), false: only zones that are
     * not
     */
    video_wall: /* @__PURE__ */ nullable(/* @__PURE__ */ boolean()),
    /**
     * filters results by the given text: a record matches when any word matches its searchable
     * fields as a whole word, and the last word also matches as a prefix (search as you type)
     */
    q: /* @__PURE__ */ string(),
    /** the maximum number of results to return */
    limit: /* @__PURE__ */ integer("UInt32"),
    /** the starting offset of the result set, used to implement pagination */
    offset: /* @__PURE__ */ integer("UInt32"),
    /** deprecated, ignored — pagination follows the `Link` header's offset */
    ref: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** deprecated, ignored — search covers the resource's indexed fields */
    fields: /* @__PURE__ */ array(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(Zone),
  name: "zones.query"
});
function show13(input, options) {
  return call(SHOW13, input, options);
}
var SHOW13 = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/zones/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** also return any triggers associated with the zone */
    complete: /* @__PURE__ */ boolean(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: Zone,
  name: "zones.show"
});
function tags(input = {}, options) {
  return call(TAGS, input, options);
}
var TAGS = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/zones/tags",
  path_keys: [],
  params: /* @__PURE__ */ parameters({
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }),
  body: null,
  response: /* @__PURE__ */ array(/* @__PURE__ */ string()),
  name: "zones.tags"
});
function triggerInstances(input, options) {
  return call(TRIGGER_INSTANCES, input, options);
}
var TRIGGER_INSTANCES = /* @__PURE__ */ operation({
  method: "GET",
  path: "/api/engine/v2/zones/{id}/triggers",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: null,
  response: /* @__PURE__ */ array(Trigger),
  name: "zones.triggerInstances"
});
function update13(input, options) {
  return call(UPDATE13, input, options);
}
var UPDATE13 = /* @__PURE__ */ operation({
  method: "PATCH",
  path: "/api/engine/v2/zones/{id}",
  path_keys: ["id"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id"]),
  body: Zone,
  response: Zone,
  name: "zones.update"
});
function zoneExecute(input, options) {
  return call(ZONE_EXECUTE, input, options);
}
var ZONE_EXECUTE = /* @__PURE__ */ operation({
  method: "POST",
  path: "/api/engine/v2/zones/{id}/exec/{module_slug}/{method}",
  path_keys: ["id", "module_slug", "method"],
  params: /* @__PURE__ */ parameters({
    id: /* @__PURE__ */ string(),
    /** the combined module class and index, index is optional and defaults to 1 */
    module_slug: /* @__PURE__ */ string(),
    /** the method to execute on the module */
    method: /* @__PURE__ */ string(),
    /**
     * organisation selected for this REST request; all roles default to the authenticated
     * domain owner when omitted
     */
    organisation_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string()),
    /** target domain when an organisation has multiple domains */
    authority_id: /* @__PURE__ */ nullable(/* @__PURE__ */ string())
  }, ["id", "module_slug", "method"]),
  body: /* @__PURE__ */ array(/* @__PURE__ */ json()),
  response: ZonesZoneExecResponse,
  name: "zones.zoneExecute"
});

// node_modules/@placeos/ts-client/dist/auth/environment.js
var FRAME_MESSAGE_TYPE = "place-os";
function browserEnvironment(storage = "local") {
  assert(typeof window !== "undefined", "browserEnvironment runs in a browser");
  const session_store = webStorageStore(() => window.sessionStorage);
  return {
    fetch: (url, init) => globalThis.fetch(url, init),
    storage: storage === "session" ? session_store : webStorageStore(() => window.localStorage),
    session_storage: session_store,
    currentUrl: () => window.location.href,
    replaceUrl: (url) => window.history.replaceState(window.history.state, "", url),
    navigate: (url) => window.location.assign(url),
    now: () => Date.now(),
    randomValues: (bytes) => {
      crypto.getRandomValues(bytes);
    },
    wait: (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds)),
    authorizeInFrame,
    onForeground: (listener) => {
      const onVisible = () => {
        if (document.visibilityState === "visible")
          listener();
      };
      window.addEventListener("focus", onVisible);
      document.addEventListener("visibilitychange", onVisible);
      return () => {
        window.removeEventListener("focus", onVisible);
        document.removeEventListener("visibilitychange", onVisible);
      };
    }
  };
}
function memoryStore() {
  const values = /* @__PURE__ */ new Map();
  return {
    get: (key) => values.get(key) ?? null,
    set: (key, value) => {
      values.set(key, value);
    },
    remove: (key) => {
      values.delete(key);
    },
    keys: () => [...values.keys()]
  };
}
function webStorageStore(getStorage) {
  const refused = memoryStore();
  const storageOrNull = () => {
    try {
      return getStorage();
    } catch {
      return null;
    }
  };
  return {
    get: (key) => {
      const kept = refused.get(key);
      if (kept !== null)
        return kept;
      const store = storageOrNull();
      if (store === null)
        return null;
      try {
        return store.getItem(key);
      } catch {
        return null;
      }
    },
    set: (key, value) => {
      const store = storageOrNull();
      if (store !== null && trySetItem(store, key, value)) {
        refused.remove(key);
        return;
      }
      refused.set(key, value);
    },
    remove: (key) => {
      refused.remove(key);
      try {
        storageOrNull()?.removeItem(key);
      } catch {
      }
    },
    keys: () => {
      const keys = new Set(refused.keys());
      const store = storageOrNull();
      if (store === null)
        return [...keys];
      try {
        for (let index = 0; index < store.length; index += 1) {
          const key = store.key(index);
          if (key !== null)
            keys.add(key);
        }
      } catch {
      }
      return [...keys];
    }
  };
}
function trySetItem(store, key, value) {
  try {
    store.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
function authorizeInFrame(url, timeout_ms) {
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.id = "place-authorize";
    frame.style.cssText = "position:absolute;top:0;left:0;width:1px;height:1px;border:0;z-index:-1";
    const finish = (result) => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(result);
    };
    const onMessage = (event) => {
      if (event.origin !== window.location.origin)
        return;
      if (event.source !== frame.contentWindow)
        return;
      finish({ ok: true, value: event.data });
    };
    const timer = setTimeout(() => finish({ ok: false, error: "timeout" }), timeout_ms);
    frame.addEventListener("error", () => finish({ ok: false, error: "frame_error" }));
    window.addEventListener("message", onMessage);
    frame.src = url;
    document.body.appendChild(frame);
  });
}

// node_modules/@placeos/ts-client/dist/auth/hash.js
var HASH_INPUT_BYTES_MAX = 64 * 1024;
function md5Hex(text) {
  const input = new TextEncoder().encode(text);
  assert(input.length <= HASH_INPUT_BYTES_MAX, "the hash input is less than HASH_INPUT_BYTES_MAX");
  const blocks = padBlocks(input, "little");
  const state3 = new Uint32Array([1732584193, 4023233417, 2562383102, 271733878]);
  const words = new Uint32Array(16);
  for (let offset = 0; offset < blocks.length; offset += 64) {
    for (let index = 0; index < 16; index += 1) {
      words[index] = readUint32(blocks, offset + index * 4, "little");
    }
    let a = state3[0] ?? 0;
    let b = state3[1] ?? 0;
    let c = state3[2] ?? 0;
    let d = state3[3] ?? 0;
    for (let step = 0; step < 64; step += 1) {
      let mix;
      let word_index;
      if (step < 16) {
        mix = b & c | ~b & d;
        word_index = step;
      } else if (step < 32) {
        mix = d & b | ~d & c;
        word_index = (5 * step + 1) % 16;
      } else if (step < 48) {
        mix = b ^ c ^ d;
        word_index = (3 * step + 5) % 16;
      } else {
        mix = c ^ (b | ~d);
        word_index = 7 * step % 16;
      }
      const sum = a + mix + (MD5_CONSTANTS[step] ?? 0) + (words[word_index] ?? 0) | 0;
      a = d;
      d = c;
      c = b;
      b = b + rotateLeft(sum, MD5_SHIFTS[step] ?? 0) | 0;
    }
    state3[0] = (state3[0] ?? 0) + a;
    state3[1] = (state3[1] ?? 0) + b;
    state3[2] = (state3[2] ?? 0) + c;
    state3[3] = (state3[3] ?? 0) + d;
  }
  let hex = "";
  for (const word of state3) {
    for (let byte = 0; byte < 4; byte += 1) {
      hex += (word >>> byte * 8 & 255).toString(16).padStart(2, "0");
    }
  }
  return hex;
}
function sha256(input) {
  assert(input.length <= HASH_INPUT_BYTES_MAX, "the hash input is less than HASH_INPUT_BYTES_MAX");
  const blocks = padBlocks(input, "big");
  const state3 = new Uint32Array([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]);
  const words = new Uint32Array(64);
  for (let offset = 0; offset < blocks.length; offset += 64) {
    for (let index = 0; index < 16; index += 1) {
      words[index] = readUint32(blocks, offset + index * 4, "big");
    }
    for (let index = 16; index < 64; index += 1) {
      const w15 = words[index - 15] ?? 0;
      const w2 = words[index - 2] ?? 0;
      const s0 = rotateRight(w15, 7) ^ rotateRight(w15, 18) ^ w15 >>> 3;
      const s1 = rotateRight(w2, 17) ^ rotateRight(w2, 19) ^ w2 >>> 10;
      words[index] = (words[index - 16] ?? 0) + s0 + (words[index - 7] ?? 0) + s1;
    }
    let a = state3[0] ?? 0;
    let b = state3[1] ?? 0;
    let c = state3[2] ?? 0;
    let d = state3[3] ?? 0;
    let e = state3[4] ?? 0;
    let f = state3[5] ?? 0;
    let g = state3[6] ?? 0;
    let h = state3[7] ?? 0;
    for (let index = 0; index < 64; index += 1) {
      const s1 = rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25);
      const choice = e & f ^ ~e & g;
      const t1 = h + s1 + choice + (SHA256_CONSTANTS[index] ?? 0) + (words[index] ?? 0) | 0;
      const s0 = rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22);
      const majority = a & b ^ a & c ^ b & c;
      const t2 = s0 + majority | 0;
      h = g;
      g = f;
      f = e;
      e = d + t1 | 0;
      d = c;
      c = b;
      b = a;
      a = t1 + t2 | 0;
    }
    const results = [a, b, c, d, e, f, g, h];
    for (let index = 0; index < 8; index += 1) {
      state3[index] = (state3[index] ?? 0) + (results[index] ?? 0);
    }
  }
  const output = new Uint8Array(32);
  for (let index = 0; index < 8; index += 1) {
    const word = state3[index] ?? 0;
    output[index * 4] = word >>> 24;
    output[index * 4 + 1] = word >>> 16 & 255;
    output[index * 4 + 2] = word >>> 8 & 255;
    output[index * 4 + 3] = word & 255;
  }
  return output;
}
function base64Url(bytes) {
  let binary = "";
  for (const byte of bytes)
    binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
function padBlocks(input, endian) {
  const block_count = Math.ceil((input.length + 9) / 64);
  const blocks = new Uint8Array(block_count * 64);
  blocks.set(input);
  blocks[input.length] = 128;
  const bit_length = input.length * 8;
  assert(bit_length < 2 ** 32, "the bit length fits in 32 bits");
  const length_offset = blocks.length - 8;
  for (let byte = 0; byte < 4; byte += 1) {
    const value = bit_length >>> byte * 8 & 255;
    if (endian === "little") {
      blocks[length_offset + byte] = value;
    } else {
      blocks[blocks.length - 1 - byte] = value;
    }
  }
  return blocks;
}
function readUint32(bytes, offset, endian) {
  const b0 = bytes[offset] ?? 0;
  const b1 = bytes[offset + 1] ?? 0;
  const b2 = bytes[offset + 2] ?? 0;
  const b3 = bytes[offset + 3] ?? 0;
  if (endian === "little")
    return (b0 | b1 << 8 | b2 << 16 | b3 << 24) >>> 0;
  return (b0 << 24 | b1 << 16 | b2 << 8 | b3) >>> 0;
}
function rotateLeft(value, count) {
  return value << count | value >>> 32 - count;
}
function rotateRight(value, count) {
  return value >>> count | value << 32 - count;
}
var MD5_SHIFTS = [
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21
];
var MD5_CONSTANTS = Array.from({ length: 64 }, (_, index) => Math.floor(Math.abs(Math.sin(index + 1)) * 2 ** 32) | 0);
var SHA256_CONSTANTS = [
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
];

// node_modules/@placeos/ts-client/dist/auth/session.js
var AUTHORIZE_PATH_DEFAULT = "/auth/oauth/authorize";
var TOKEN_PATH_DEFAULT = "/auth/oauth/token";
var AUTHORITY_PATH = "/auth/authority";
var LOGOUT_PATH_DEFAULT = "/logout";
var AUTHORITY_ATTEMPTS_MAX = 5;
var AUTHORITY_RETRY_MS = 300;
var AUTH_TIMEOUT_MS = 15e3;
var AUTH_RESPONSE_BYTES_MAX = 1024 * 1024;
var FRAME_TIMEOUT_MS = 15e3;
var TOKEN_EXPIRY_MARGIN_SECONDS = 300;
var TOKEN_LIFETIME_MIN_SECONDS = 60;
var TOKEN_LIFETIME_DEFAULT_SECONDS = 2 * 60 * 60;
var NONCE_LENGTH = 40;
var VERIFIER_LENGTH = 64;
var LISTENERS_MAX = 64;
var URL_LENGTH_MAX = 16 * 1024;
var DEEP_LINK_KEY = "ENGINE.auth.params";
var LOGIN_PARAMS = /* @__PURE__ */ new Set([
  "access_token",
  "code",
  "error",
  "error_description",
  "expires_in",
  "refresh_token",
  "scope",
  "state",
  "token_type",
  "x-api-key"
]);
var DEVICE_PARAMS = ["x-api-key", "trust", "trusted", "fixed_device"];
var NONCE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
var RANDOM_ROUNDS_MAX = 16;
var DomainAuthoritySchema = object({
  id: nullable(string()),
  name: string(),
  description: nullable(string()),
  /** The domain of the authority, without a port. */
  domain: string(),
  /** The login page. `{{url}}` is the URL to come back to. */
  login_url: string(),
  logout_url: string(),
  /** `true` when the user has a session on the server. */
  session: boolean(),
  production: nullable(boolean()),
  config: nullable(record(json())),
  version: nullable(string()),
  metrics: nullable(string()),
  sentry_dsn: nullable(string()),
  email_domains: nullable(array(string()))
}, ["id", "name", "domain", "login_url", "logout_url", "session"]);
var DomainAuthority = DomainAuthoritySchema;
var TokenResponse = object({
  access_token: string(),
  refresh_token: nullable(string()),
  expires_in: nullable(union([integer(), string()]))
}, ["access_token"]);
var FrameMessage = object({ type: literal([FRAME_MESSAGE_TYPE]), params: record(string()) }, [
  "type",
  "params"
]);
var NO_TOKENS = { access_token: null, refresh_token: null, expires_at_ms: 0 };
function createAuthSession(config) {
  assert(!config.base_url.endsWith("/"), "the base_url has no trailing slash");
  assert(config.redirect_uri.length > 0, "the redirect_uri is not empty");
  const environment = config.environment ?? browserEnvironment();
  const storage = environment.storage;
  const client_id = md5Hex(config.redirect_uri);
  const handle_login = config.handle_login ?? true;
  const headers = __spreadProps(__spreadValues({}, config.headers), { "X-App-Id": client_id });
  const limits = { timeout_ms: AUTH_TIMEOUT_MS, bytes_max: AUTH_RESPONSE_BYTES_MAX };
  const storageKey = (name) => `${client_id}_${name}`;
  const log3 = scopedLog("auth", { sink: config.log ?? null });
  let authority = null;
  let status = { kind: "stopped" };
  let memory_tokens = NO_TOKENS;
  let pending_code = null;
  let authorizing = null;
  let loading_authority = null;
  let renewing = null;
  let foreground_check = null;
  let removeForegroundListener = null;
  let halted = null;
  let epoch = 0;
  let logouts_pending = 0;
  const listeners = /* @__PURE__ */ new Set();
  const session = {
    client_id,
    client_auth: {
      kind: "credential",
      credential: credentialForRequest,
      rejected
    },
    start: start3,
    stop: stop3,
    authorize,
    credential: currentCredential,
    status: () => status,
    subscribe,
    authority: () => authority,
    reloadAuthority: loadAuthority,
    handleRedirect,
    useToken,
    useRefreshToken,
    useApiKey,
    invalidateToken,
    logout,
    isTrusted,
    isFixedDevice
  };
  return session;
  async function start3() {
    if (removeForegroundListener === null) {
      removeForegroundListener = environment.onForeground(onForeground);
    }
    if (status.kind === "stopped")
      setStatus({ kind: "loading" });
    log3.info("start", { fixed_device: isFixedDevice(), trusted: isTrusted() });
    halted = null;
    return authorize();
  }
  function stop3() {
    removeForegroundListener?.();
    removeForegroundListener = null;
    setStatus({ kind: "stopped" });
  }
  function authorize() {
    if (logouts_pending > 0) {
      return Promise.resolve({ ok: false, error: { kind: "logged_out" } });
    }
    if (authorizing !== null)
      return authorizing;
    const attempt_epoch = epoch;
    const attempt = Promise.resolve().then(() => runAuthorize(attempt_epoch)).finally(() => {
      authorizing = null;
    });
    authorizing = attempt;
    return attempt;
  }
  async function runAuthorize(attempt_epoch) {
    if (epoch !== attempt_epoch)
      return failed({ kind: "logged_out" });
    const redirect_outcome = readRedirectParams();
    if (redirect_outcome.kind === "denied") {
      halted = redirect_outcome.error;
      return failed(redirect_outcome.error);
    }
    if (authority === null) {
      const loaded = await loadAuthority();
      if (epoch !== attempt_epoch)
        return failed({ kind: "logged_out" });
      if (!loaded.ok)
        return failed(loaded.error);
    }
    const known = await tokenFromKnownCredentials(attempt_epoch);
    if (epoch !== attempt_epoch)
      return failed({ kind: "logged_out" });
    if (known !== null)
      return known;
    const grant = config.grant;
    switch (grant.kind) {
      case "password": {
        log3.debug("logging in with the password grant");
        const result = await requestTokens(attempt_epoch, __spreadValues({
          grant_type: "password",
          client_id,
          redirect_uri: config.redirect_uri,
          scope: config.scope,
          username: grant.username,
          password: grant.password,
          authority: authority?.id ?? ""
        }, grant.client_secret === void 0 ? {} : { client_secret: grant.client_secret }));
        return result.ok ? signedIn(result.value) : failed(result.error);
      }
      case "entra": {
        log3.debug("exchanging the Entra token");
        const subject_token = await grant.entraToken();
        if (epoch !== attempt_epoch)
          return failed({ kind: "logged_out" });
        if (subject_token === null)
          return failed({ kind: "entra_token_missing" });
        const result = await requestTokens(attempt_epoch, __spreadValues({
          grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
          client_id,
          subject_token,
          subject_token_type: "urn:ietf:params:oauth:token-type:access_token",
          scope: config.scope
        }, grant.client_secret === void 0 ? {} : { client_secret: grant.client_secret }));
        return result.ok ? signedIn(result.value) : failed(result.error);
      }
      case "code":
      case "implicit":
        break;
      default:
        return unreachable(grant);
    }
    const late = applyLoginParams(readDeepLink());
    if (late.kind === "denied") {
      halted = late.error;
      return failed(late.error);
    }
    if (late.kind === "applied") {
      log3.debug("using the parameters of a deep link");
      const from_link = await tokenFromKnownCredentials(attempt_epoch);
      if (epoch !== attempt_epoch)
        return failed({ kind: "logged_out" });
      if (from_link !== null)
        return from_link;
    }
    if (halted !== null)
      return failed(halted);
    if (status.kind === "redirecting")
      return { ok: false, error: status };
    const current3 = authority;
    assert(current3 !== null, "the authority is loaded");
    if (current3.session) {
      const url = createAuthorizeUrl();
      if (config.use_frame !== true)
        return redirect(url);
      log3.debug("authorizing in a hidden frame");
      const framed = await environment.authorizeInFrame(url, FRAME_TIMEOUT_MS);
      if (epoch !== attempt_epoch)
        return failed({ kind: "logged_out" });
      if (!framed.ok)
        return failed({ kind: "frame_failed", reason: framed.error });
      const message2 = parseResponse(FrameMessage, framed.value);
      if (!message2.ok)
        return failed({ kind: "frame_failed", reason: "message_invalid" });
      const applied = applyLoginParams(new Map(Object.entries(message2.value.params)));
      switch (applied.kind) {
        case "none":
          return failed({ kind: "frame_failed", reason: "message_invalid" });
        case "state_mismatch":
          return failed({ kind: "frame_failed", reason: "state_mismatch" });
        case "denied":
          halted = applied.error;
          return failed(applied.error);
        case "applied":
          break;
        default:
          return unreachable(applied);
      }
      const from_frame = await tokenFromKnownCredentials(attempt_epoch);
      if (epoch !== attempt_epoch)
        return failed({ kind: "logged_out" });
      if (from_frame !== null)
        return from_frame;
      return failed({ kind: "frame_failed", reason: "message_invalid" });
    }
    if (!handle_login) {
      log3.info("no session: the application shows its login");
      return failed({ kind: "login_required" });
    }
    return redirect(loginUrl(current3));
  }
  async function tokenFromKnownCredentials(attempt_epoch) {
    const current3 = currentCredential();
    if (current3 !== null) {
      log3.debug("a valid credential is found", { credential: current3.kind });
      return signedIn(current3);
    }
    if (pending_code !== null) {
      log3.debug("exchanging the code of the redirect");
      const code = pending_code;
      pending_code = null;
      const verifier = environment.session_storage.get(storageKey("code_verifier"));
      environment.session_storage.remove(storageKey("code_verifier"));
      const result = await requestTokens(attempt_epoch, __spreadValues({
        grant_type: "authorization_code",
        client_id,
        redirect_uri: config.redirect_uri,
        code
      }, verifier === null ? {} : { code_verifier: verifier }));
      if (result.ok)
        return signedIn(result.value);
      halted = result.error;
      return failed(result.error);
    }
    const refresh_token = readTokens().refresh_token;
    if (refresh_token !== null) {
      log3.debug("refreshing the access token");
      const shared = () => readTokens().refresh_token === refresh_token;
      const result = await requestTokens(attempt_epoch, {
        grant_type: "refresh_token",
        client_id,
        redirect_uri: config.redirect_uri,
        refresh_token
      }, shared);
      if (result.ok)
        return signedIn(result.value);
      if (!shared()) {
        const current4 = currentCredential();
        if (current4 !== null)
          return signedIn(current4);
        return failed({ kind: "logged_out" });
      }
      if (!isRefusal(result.error))
        return failed(result.error);
      log3.warn("the server refused the refresh token");
      writeTokens(__spreadProps(__spreadValues({}, readTokens()), { refresh_token: null }));
    }
    return null;
  }
  async function requestTokens(attempt_epoch, params, current3 = () => true) {
    const fetched = await fetchBody(environment.fetch, serverUrl(config.token_path ?? TOKEN_PATH_DEFAULT), {
      method: "POST",
      headers: __spreadProps(__spreadValues({}, headers), {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded"
      }),
      body: new URLSearchParams(params).toString(),
      // A 307 or a 308 sends the body again, with the secrets of the grant. The token
      // endpoint has no redirect, so a redirect is an error.
      redirect: "error"
    }, limits);
    if (epoch !== attempt_epoch || !current3())
      return { ok: false, error: { kind: "logged_out" } };
    const grant = params["grant_type"] ?? "";
    if (!fetched.ok) {
      log3.error("the token request failed", { grant, error: fetched.error.kind });
      return { ok: false, error: { kind: "token_unavailable", error: fetched.error } };
    }
    const decoded = decodeJson(fetched.value.bytes);
    if (!fetched.value.ok) {
      const message2 = decoded.ok ? errorMessage(decoded.value) : null;
      const error = {
        kind: "token_rejected",
        status: fetched.value.status,
        message: message2
      };
      log3.warn("the server refused the token request", {
        grant,
        status: error.status,
        message: message2
      });
      return { ok: false, error };
    }
    if (!decoded.ok) {
      return { ok: false, error: { kind: "token_invalid", path: "$", expected: "JSON" } };
    }
    const parsed = parseResponse(TokenResponse, decoded.value);
    if (!parsed.ok)
      return { ok: false, error: __spreadValues({ kind: "token_invalid" }, parsed.error) };
    const tokens = parsed.value;
    const expires_in = tokens.expires_in === null ? null : parseSeconds(String(tokens.expires_in));
    storeTokens(tokens.access_token, tokens.refresh_token, expires_in);
    log3.info("got new tokens", { grant, expires_in_seconds: expires_in });
    return { ok: true, value: { kind: "bearer", token: tokens.access_token } };
  }
  function storeTokens(access_token, refresh_token, expires_in_seconds) {
    const lifetime_seconds = expires_in_seconds === null ? TOKEN_LIFETIME_DEFAULT_SECONDS : Math.max(TOKEN_LIFETIME_MIN_SECONDS, expires_in_seconds - TOKEN_EXPIRY_MARGIN_SECONDS);
    writeTokens({
      access_token,
      // A refresh grant can answer without a new refresh token. Keep the one we have.
      refresh_token: refresh_token ?? readTokens().refresh_token,
      expires_at_ms: environment.now() + lifetime_seconds * 1e3
    });
  }
  function currentCredential() {
    const api_key = config.ignore_api_key === true ? null : deviceValue("x-api-key");
    if (api_key !== null && api_key.length > 0)
      return { kind: "api_key", key: api_key };
    const tokens = readTokens();
    if (tokens.access_token === null)
      return null;
    if (environment.now() >= tokens.expires_at_ms)
      return null;
    return { kind: "bearer", token: tokens.access_token };
  }
  async function credentialForRequest() {
    const current3 = currentCredential();
    if (current3 !== null)
      return current3;
    const result = await authorize();
    return result.ok ? result.value : null;
  }
  function rejected(status2, used) {
    const current3 = currentCredential();
    if (current3 !== null && !sameCredential(current3, used))
      return Promise.resolve(true);
    if (renewing !== null)
      return renewing;
    const attempt = renew(status2, used).finally(() => {
      renewing = null;
    });
    renewing = attempt;
    return attempt;
  }
  async function renew(status2, used) {
    if (used.kind === "api_key")
      return false;
    log3.warn("the server refused the credential", { status: status2 });
    invalidateToken();
    if (status2 === 511) {
      if (handle_login && authority !== null)
        redirect(loginUrl(authority));
      else
        failed({ kind: "login_required" });
      return false;
    }
    const renew_epoch = epoch;
    const reloaded = await loadAuthority();
    if (!reloaded.ok)
      return false;
    if (epoch !== renew_epoch)
      return false;
    const result = await authorize();
    return result.ok;
  }
  function loadAuthority() {
    if (loading_authority !== null)
      return loading_authority;
    const attempt = runLoadAuthority().finally(() => {
      loading_authority = null;
    });
    loading_authority = attempt;
    return attempt;
  }
  async function runLoadAuthority() {
    if (authority === null && status.kind !== "redirecting")
      setStatus({ kind: "loading" });
    log3.debug("loading the authority");
    let reason = "";
    for (let attempt = 0; attempt < AUTHORITY_ATTEMPTS_MAX; attempt += 1) {
      if (attempt > 0) {
        log3.warn("the authority did not load: trying again", { attempt, reason });
        await environment.wait(AUTHORITY_RETRY_MS * attempt);
      }
      const fetched = await fetchBody(environment.fetch, serverUrl(AUTHORITY_PATH), {
        method: "GET",
        headers: __spreadProps(__spreadValues({}, headers), { Accept: "application/json" }),
        credentials: "same-origin"
      }, limits);
      if (!fetched.ok) {
        reason = fetched.error.kind;
        continue;
      }
      if (!fetched.value.ok) {
        reason = `status ${fetched.value.status}`;
        continue;
      }
      const decoded = decodeJson(fetched.value.bytes);
      if (!decoded.ok) {
        reason = "the body is not JSON";
        continue;
      }
      const parsed = parseResponse(DomainAuthority, decoded.value);
      if (!parsed.ok)
        return failed(__spreadValues({ kind: "authority_invalid" }, parsed.error));
      authority = parsed.value;
      const { id, name, version, domain, session: session2, production } = parsed.value;
      log3.group("the authority is loaded", { id });
      log3.print(`name: ${name}`);
      log3.print(`version: ${version ?? "unknown"}`);
      log3.print(`domain: ${domain}`);
      log3.print(`session: ${session2}`);
      log3.print(`production: ${production ?? "unknown"}`);
      log3.groupEnd();
      return { ok: true, value: parsed.value };
    }
    log3.error("the authority is unavailable", { attempts: AUTHORITY_ATTEMPTS_MAX, reason });
    return failed({ kind: "authority_unavailable", reason });
  }
  function readRedirectParams() {
    const url = environment.currentUrl();
    const params = urlParams(url);
    for (const name of DEVICE_PARAMS) {
      const value = params.get(name);
      if (value !== void 0)
        storage.set(storageKey(name), value);
    }
    if (hasLoginParams(params) || params.has("x-api-key")) {
      environment.replaceUrl(withoutParams(url, LOGIN_PARAMS));
    }
    return applyLoginParams(hasLoginParams(params) ? params : readDeepLink());
  }
  function readDeepLink() {
    const text = environment.session_storage.get(DEEP_LINK_KEY);
    environment.session_storage.remove(DEEP_LINK_KEY);
    if (text === null)
      return /* @__PURE__ */ new Map();
    const decoded = decodeJson(new TextEncoder().encode(text));
    if (!decoded.ok)
      return /* @__PURE__ */ new Map();
    const parsed = parseResponse(record(string()), decoded.value);
    if (!parsed.ok)
      return /* @__PURE__ */ new Map();
    return new Map(Object.entries(parsed.value));
  }
  function applyLoginParams(params) {
    if (!hasLoginParams(params))
      return { kind: "none" };
    const nonce = (params.get("state") ?? "").split(";")[0] ?? "";
    const saved = storage.get(storageKey("nonce"));
    if (saved === null || saved !== nonce) {
      log3.warn("the state of the login parameters is not the nonce of this client");
      return { kind: "state_mismatch" };
    }
    storage.remove(storageKey("nonce"));
    const denial = params.get("error");
    if (denial !== void 0) {
      const description = params.get("error_description") ?? null;
      log3.warn("the server refused the login", { error: denial, description });
      return {
        kind: "denied",
        error: { kind: "authorization_denied", error: denial, description }
      };
    }
    const code = params.get("code");
    if (code !== void 0)
      pending_code = code;
    const access_token = params.get("access_token");
    const refresh_token = params.get("refresh_token") ?? null;
    log3.debug("got the login parameters", {
      code: code !== void 0,
      access_token: access_token !== void 0
    });
    if (access_token !== void 0) {
      storeTokens(access_token, refresh_token, parseSeconds(params.get("expires_in") ?? null));
    } else if (refresh_token !== null) {
      writeTokens(__spreadProps(__spreadValues({}, readTokens()), { refresh_token }));
    }
    if (status.kind === "redirecting")
      setStatus({ kind: "loading" });
    return { kind: "applied" };
  }
  function createAuthorizeUrl() {
    const nonce = randomString2(NONCE_LENGTH);
    storage.set(storageKey("nonce"), nonce);
    const response_type = isTrusted() || config.grant.kind === "code" ? "code" : "token";
    const params = new URLSearchParams({
      response_type,
      client_id,
      state: nonce,
      redirect_uri: config.redirect_uri,
      scope: config.scope
    });
    if (response_type === "code") {
      const verifier = randomString2(VERIFIER_LENGTH);
      environment.session_storage.set(storageKey("code_verifier"), verifier);
      const challenge = base64Url(sha256(new TextEncoder().encode(verifier)));
      params.set("code_challenge_method", "S256");
      params.set("code_challenge", challenge);
    }
    const base = serverUrl(config.authorize_path ?? AUTHORIZE_PATH_DEFAULT);
    return `${base}${base.includes("?") ? "&" : "?"}${params.toString()}`;
  }
  function loginUrl(current3) {
    const back = encodeURIComponent(environment.currentUrl());
    return serverUrl(current3.login_url.replace("{{url}}", back));
  }
  function serverUrl(path) {
    if (/^https?:\/\//.test(path))
      return path;
    return `${config.base_url}${path}`;
  }
  function redirect(url) {
    if (!isWebUrl(url, environment.currentUrl()))
      return failed({ kind: "navigation_refused" });
    log3.info("redirecting", { path: new URL(url, "http://base.invalid").pathname });
    setStatus({ kind: "redirecting", url });
    environment.navigate(url);
    return { ok: false, error: { kind: "redirecting", url } };
  }
  function signedIn(credential) {
    assert(credential.kind !== "none", "a session credential is a token or a key");
    if (status.kind !== "signed_in")
      log3.info("signed in", { credential: credential.kind });
    setStatus({ kind: "signed_in", credential: credential.kind });
    return { ok: true, value: credential };
  }
  function failed(error) {
    log3.warn("not signed in", { error });
    if (status.kind !== "redirecting")
      setStatus({ kind: "signed_out", error });
    return { ok: false, error };
  }
  async function handleRedirect(url) {
    const params = urlParams(url);
    if (!hasLoginParams(params))
      return { ok: false, error: { kind: "redirect_invalid" } };
    log3.debug("got a deep link");
    environment.session_storage.set(DEEP_LINK_KEY, JSON.stringify(Object.fromEntries(params)));
    if (authorizing !== null) {
      const link_epoch = epoch;
      const running = await authorizing;
      if (epoch !== link_epoch) {
        environment.session_storage.remove(DEEP_LINK_KEY);
        return { ok: false, error: { kind: "logged_out" } };
      }
      if (environment.session_storage.get(DEEP_LINK_KEY) === null)
        return running;
    }
    if (status.kind === "redirecting")
      setStatus({ kind: "loading" });
    halted = null;
    return authorize();
  }
  function onForeground() {
    if (foreground_check !== null)
      return;
    foreground_check = checkAfterForeground().finally(() => {
      foreground_check = null;
    });
  }
  async function checkAfterForeground() {
    if (authority === null)
      return;
    if (authority.session)
      return;
    if (currentCredential() !== null)
      return;
    log3.debug("the application is in the foreground without a session");
    if (status.kind === "redirecting")
      setStatus({ kind: "loading" });
    const has_new_credentials = environment.session_storage.get(DEEP_LINK_KEY) !== null || pending_code !== null || readTokens().refresh_token !== null;
    if (!has_new_credentials) {
      const check_epoch = epoch;
      const reloaded = await loadAuthority();
      if (!reloaded.ok)
        return;
      if (epoch !== check_epoch)
        return;
    }
    await authorize();
  }
  function useToken(token, expires_at_ms) {
    assert(token.length > 0, "the token is not empty");
    const expires_at = expires_at_ms ?? environment.now() + TOKEN_LIFETIME_DEFAULT_SECONDS * 1e3;
    writeTokens(__spreadProps(__spreadValues({}, readTokens()), { access_token: token, expires_at_ms: expires_at }));
    halted = null;
    log3.info("using a token of the application");
    setStatus({ kind: "signed_in", credential: "bearer" });
  }
  function useRefreshToken(refresh_token) {
    assert(refresh_token.length > 0, "the refresh token is not empty");
    writeTokens(__spreadProps(__spreadValues({}, readTokens()), { refresh_token }));
    halted = null;
    log3.info("using a refresh token of the application");
  }
  function useApiKey(key, options = {}) {
    assert(key.length > 0, "the API key is not empty");
    storage.set(storageKey("x-api-key"), key);
    storage.set(storageKey("trusted"), String(options.trusted ?? true));
    halted = null;
    log3.info("using an API key of the application");
    setStatus({ kind: "signed_in", credential: "api_key" });
  }
  function invalidateToken() {
    log3.debug("invalidating the access token");
    writeTokens(__spreadProps(__spreadValues({}, readTokens()), { access_token: null, expires_at_ms: 0 }));
  }
  async function logout() {
    const url = authority === null ? serverUrl(LOGOUT_PATH_DEFAULT) : serverUrl(authority.logout_url);
    log3.info("logging out");
    epoch += 1;
    logouts_pending += 1;
    const page = environment.currentUrl();
    const same_origin = URL.canParse(url, page) && new URL(url, page).origin === new URL(serverUrl("/"), page).origin;
    const request_headers = same_origin ? __spreadValues({}, headers) : {};
    const access_token = readTokens().access_token;
    if (access_token !== null && same_origin) {
      request_headers["Authorization"] = `Bearer ${access_token}`;
    }
    const fetched = await fetchBody(environment.fetch, url, { method: "GET", headers: request_headers, redirect: "manual" }, limits);
    const location2 = fetched.ok ? fetched.value.headers.get("location") : null;
    clearCredentials();
    logouts_pending -= 1;
    setStatus({ kind: "signed_out", error: null });
    const target = location2 ?? url;
    if (isWebUrl(target, page))
      environment.navigate(target);
    else
      log3.warn("the logout page is not an http or https URL");
  }
  function clearCredentials() {
    for (const store of [storage, environment.session_storage]) {
      for (const key of store.keys()) {
        if (key.includes(client_id))
          store.remove(key);
      }
    }
    environment.session_storage.remove(DEEP_LINK_KEY);
    memory_tokens = NO_TOKENS;
    pending_code = null;
  }
  function isTrusted() {
    return deviceValue("trust") === "true" || deviceValue("trusted") === "true";
  }
  function isFixedDevice() {
    const api_key = deviceValue("x-api-key");
    if (config.ignore_api_key !== true && api_key !== null && api_key.length > 0)
      return true;
    return deviceValue("fixed_device") === "true";
  }
  function deviceValue(name) {
    return storage.get(storageKey(name)) ?? storage.get(name);
  }
  function readTokens() {
    if (!isTrusted())
      return memory_tokens;
    return {
      access_token: storage.get(storageKey("access_token")),
      refresh_token: storage.get(storageKey("refresh_token")),
      expires_at_ms: parseStoredMs(storage.get(storageKey("expires_at")))
    };
  }
  function writeTokens(tokens) {
    if (!isTrusted()) {
      memory_tokens = tokens;
      return;
    }
    writeStored(storageKey("access_token"), tokens.access_token);
    writeStored(storageKey("refresh_token"), tokens.refresh_token);
    writeStored(storageKey("expires_at"), String(tokens.expires_at_ms));
  }
  function writeStored(key, value) {
    if (value === null) {
      storage.remove(key);
    } else {
      storage.set(key, value);
    }
  }
  function setStatus(next) {
    status = next;
    for (const listener of [...listeners])
      listener(next);
  }
  function subscribe(listener) {
    assert(listeners.size < LISTENERS_MAX, "the session has less than LISTENERS_MAX listeners");
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }
  function randomString2(length) {
    const limit = 256 - 256 % NONCE_ALPHABET.length;
    const bytes = new Uint8Array(length * 2);
    let text = "";
    for (let round = 0; round < RANDOM_ROUNDS_MAX && text.length < length; round += 1) {
      environment.randomValues(bytes);
      for (const byte of bytes) {
        if (byte < limit && text.length < length) {
          text += NONCE_ALPHABET.charAt(byte % NONCE_ALPHABET.length);
        }
      }
    }
    assert(text.length === length, "the random source gives enough values");
    return text;
  }
}
function isWebUrl(url, page) {
  if (!URL.canParse(url, page))
    return false;
  const protocol = new URL(url, page).protocol;
  return protocol === "http:" || protocol === "https:";
}
function urlParams(url) {
  const params = /* @__PURE__ */ new Map();
  if (url.length > URL_LENGTH_MAX)
    return params;
  if (!URL.canParse(url))
    return params;
  const parsed = new URL(url);
  const hash = parsed.hash.slice(1);
  const query_start = hash.indexOf("?");
  const hash_main = query_start >= 0 ? hash.slice(0, query_start) : hash;
  const hash_query = query_start >= 0 ? hash.slice(query_start + 1) : "";
  for (const part of [hash_main, hash_query, parsed.search.slice(1)]) {
    if (!part.includes("="))
      continue;
    for (const [key, value] of new URLSearchParams(part)) {
      if (value.length > 0)
        params.set(key, value);
    }
  }
  return params;
}
function withoutParams(url, names) {
  if (!URL.canParse(url))
    return url;
  const parsed = new URL(url);
  parsed.search = removeNames(parsed.search.slice(1), names);
  const hash = parsed.hash.slice(1);
  const query_start = hash.indexOf("?");
  let hash_main = query_start >= 0 ? hash.slice(0, query_start) : hash;
  const hash_query = removeNames(query_start >= 0 ? hash.slice(query_start + 1) : "", names);
  if (hash_main.includes("="))
    hash_main = removeNames(hash_main, names);
  parsed.hash = hash_query.length > 0 ? `${hash_main}?${hash_query}` : hash_main;
  return parsed.toString();
}
function removeNames(text, names) {
  if (text.length === 0)
    return "";
  const params = new URLSearchParams(text);
  for (const name of names)
    params.delete(name);
  return params.toString();
}
function hasLoginParams(params) {
  if (params.has("code") || params.has("access_token") || params.has("refresh_token")) {
    return true;
  }
  return params.has("error") && params.has("state");
}
function isRefusal(error) {
  if (error.kind !== "token_rejected")
    return false;
  if (error.status === 408 || error.status === 429)
    return false;
  return error.status >= 400 && error.status < 500;
}
function sameCredential(a, b) {
  if (a.kind === "bearer" && b.kind === "bearer")
    return a.token === b.token;
  if (a.kind === "api_key" && b.kind === "api_key")
    return a.key === b.key;
  return a.kind === b.kind;
}
function errorMessage(body) {
  if (!isRecord(body))
    return null;
  const description = body["error_description"];
  if (typeof description === "string")
    return description;
  const error = body["error"];
  return typeof error === "string" ? error : null;
}
function parseSeconds(text) {
  if (text === null)
    return null;
  const seconds = Number(text);
  if (!Number.isSafeInteger(seconds))
    return null;
  if (seconds < 0)
    return null;
  return seconds;
}
function parseStoredMs(text) {
  if (text === null)
    return 0;
  const milliseconds = Number(text);
  return Number.isSafeInteger(milliseconds) ? milliseconds : 0;
}

// node_modules/date-fns/addDays.js
function addDays(date, amount, options) {
  const _date = toDate(date, options?.in);
  if (isNaN(amount)) return constructFrom(options?.in || date, NaN);
  if (!amount) return _date;
  _date.setDate(_date.getDate() + amount);
  return _date;
}

// node_modules/date-fns/addMilliseconds.js
function addMilliseconds(date, amount, options) {
  return constructFrom(options?.in || date, +toDate(date) + amount);
}

// node_modules/date-fns/addHours.js
function addHours(date, amount, options) {
  return addMilliseconds(date, amount * millisecondsInHour, options);
}

// node_modules/date-fns/addMinutes.js
function addMinutes(date, amount, options) {
  const _date = toDate(date, options?.in);
  _date.setTime(_date.getTime() + amount * millisecondsInMinute);
  return _date;
}

// node_modules/date-fns/isSameDay.js
function isSameDay(laterDate, earlierDate, options) {
  const [dateLeft_, dateRight_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  return +startOfDay(dateLeft_) === +startOfDay(dateRight_);
}

// node_modules/date-fns/_lib/getRoundingMethod.js
function getRoundingMethod(method) {
  return (number2) => {
    const round = method ? Math[method] : Math.trunc;
    const result = round(number2);
    return result === 0 ? 0 : result;
  };
}

// node_modules/date-fns/differenceInMilliseconds.js
function differenceInMilliseconds(laterDate, earlierDate) {
  return +toDate(laterDate) - +toDate(earlierDate);
}

// node_modules/date-fns/differenceInMinutes.js
function differenceInMinutes(dateLeft, dateRight, options) {
  const diff = differenceInMilliseconds(dateLeft, dateRight) / millisecondsInMinute;
  return getRoundingMethod(options?.roundingMethod)(diff);
}

// node_modules/date-fns/formatDuration.js
var defaultFormat = [
  "years",
  "months",
  "weeks",
  "days",
  "hours",
  "minutes",
  "seconds"
];
function formatDuration(duration, options) {
  const defaultOptions2 = getDefaultOptions();
  const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
  const format3 = options?.format ?? defaultFormat;
  const zero = options?.zero ?? false;
  const delimiter = options?.delimiter ?? " ";
  if (!locale.formatDistance) {
    return "";
  }
  const result = format3.reduce((acc, unit) => {
    const token = `x${unit.replace(/(^.)/, (m) => m.toUpperCase())}`;
    const value = duration[unit];
    if (value !== void 0 && (zero || duration[unit])) {
      return acc.concat(locale.formatDistance(token, value));
    }
    return acc;
  }, []).join(delimiter);
  return result;
}

// node_modules/date-fns/getDefaultOptions.js
function getDefaultOptions2() {
  return Object.assign({}, getDefaultOptions());
}

// node_modules/date-fns/roundToNearestMinutes.js
function roundToNearestMinutes(date, options) {
  const nearestTo = options?.nearestTo ?? 1;
  if (nearestTo < 1 || nearestTo > 30) return constructFrom(date, NaN);
  const date_ = toDate(date, options?.in);
  const fractionalSeconds = date_.getSeconds() / 60;
  const fractionalMilliseconds = date_.getMilliseconds() / 1e3 / 60;
  const minutes = date_.getMinutes() + fractionalSeconds + fractionalMilliseconds;
  const method = options?.roundingMethod ?? "round";
  const roundingMethod = getRoundingMethod(method);
  const roundedMinutes = roundingMethod(minutes / nearestTo) * nearestTo;
  date_.setMinutes(roundedMinutes, 0, 0);
  return date_;
}

// node_modules/date-fns-tz/dist/esm/_lib/tzIntlTimeZoneName/index.js
function tzIntlTimeZoneName(length, date, options) {
  const defaultOptions2 = getDefaultOptions2();
  const dtf = getDTF(length, options.timeZone, options.locale ?? defaultOptions2.locale);
  return "formatToParts" in dtf ? partsTimeZone(dtf, date) : hackyTimeZone(dtf, date);
}
function partsTimeZone(dtf, date) {
  const formatted = dtf.formatToParts(date);
  for (let i = formatted.length - 1; i >= 0; --i) {
    if (formatted[i].type === "timeZoneName") {
      return formatted[i].value;
    }
  }
  return void 0;
}
function hackyTimeZone(dtf, date) {
  const formatted = dtf.format(date).replace(/\u200E/g, "");
  const tzNameMatch = / [\w-+ ]+$/.exec(formatted);
  return tzNameMatch ? tzNameMatch[0].substr(1) : "";
}
function getDTF(length, timeZone, locale) {
  return new Intl.DateTimeFormat(locale ? [locale.code, "en-US"] : void 0, {
    timeZone,
    timeZoneName: length
  });
}

// node_modules/date-fns-tz/dist/esm/_lib/tzTokenizeDate/index.js
function tzTokenizeDate(date, timeZone) {
  const dtf = getDateTimeFormat(timeZone);
  return "formatToParts" in dtf ? partsOffset(dtf, date) : hackyOffset(dtf, date);
}
var typeToPos = {
  year: 0,
  month: 1,
  day: 2,
  hour: 3,
  minute: 4,
  second: 5
};
function partsOffset(dtf, date) {
  try {
    const formatted = dtf.formatToParts(date);
    const filled = [];
    for (let i = 0; i < formatted.length; i++) {
      const pos = typeToPos[formatted[i].type];
      if (pos !== void 0) {
        filled[pos] = parseInt(formatted[i].value, 10);
      }
    }
    return filled;
  } catch (error) {
    if (error instanceof RangeError) {
      return [NaN];
    }
    throw error;
  }
}
function hackyOffset(dtf, date) {
  const formatted = dtf.format(date);
  const parsed = /(\d+)\/(\d+)\/(\d+),? (\d+):(\d+):(\d+)/.exec(formatted);
  return [
    parseInt(parsed[3], 10),
    parseInt(parsed[1], 10),
    parseInt(parsed[2], 10),
    parseInt(parsed[4], 10),
    parseInt(parsed[5], 10),
    parseInt(parsed[6], 10)
  ];
}
var dtfCache = {};
var testDateFormatted = new Intl.DateTimeFormat("en-US", {
  hourCycle: "h23",
  timeZone: "America/New_York",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
}).format(/* @__PURE__ */ new Date("2014-06-25T04:00:00.123Z"));
var hourCycleSupported = testDateFormatted === "06/25/2014, 00:00:00" || testDateFormatted === "\u200E06\u200E/\u200E25\u200E/\u200E2014\u200E \u200E00\u200E:\u200E00\u200E:\u200E00";
function getDateTimeFormat(timeZone) {
  if (!dtfCache[timeZone]) {
    dtfCache[timeZone] = hourCycleSupported ? new Intl.DateTimeFormat("en-US", {
      hourCycle: "h23",
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) : new Intl.DateTimeFormat("en-US", {
      hour12: false,
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
  return dtfCache[timeZone];
}

// node_modules/date-fns-tz/dist/esm/_lib/newDateUTC/index.js
function newDateUTC(fullYear, month, day, hour, minute, second, millisecond) {
  const utcDate = /* @__PURE__ */ new Date(0);
  utcDate.setUTCFullYear(fullYear, month, day);
  utcDate.setUTCHours(hour, minute, second, millisecond);
  return utcDate;
}

// node_modules/date-fns-tz/dist/esm/_lib/tzParseTimezone/index.js
var MILLISECONDS_IN_HOUR = 36e5;
var MILLISECONDS_IN_MINUTE = 6e4;
var patterns = {
  timezone: /([Z+-].*)$/,
  timezoneZ: /^(Z)$/,
  timezoneHH: /^([+-]\d{2})$/,
  timezoneHHMM: /^([+-])(\d{2}):?(\d{2})$/
};
function tzParseTimezone(timezoneString, date, isUtcDate) {
  if (!timezoneString) {
    return 0;
  }
  let token = patterns.timezoneZ.exec(timezoneString);
  if (token) {
    return 0;
  }
  let hours;
  let absoluteOffset;
  token = patterns.timezoneHH.exec(timezoneString);
  if (token) {
    hours = parseInt(token[1], 10);
    if (!validateTimezone(hours)) {
      return NaN;
    }
    return -(hours * MILLISECONDS_IN_HOUR);
  }
  token = patterns.timezoneHHMM.exec(timezoneString);
  if (token) {
    hours = parseInt(token[2], 10);
    const minutes = parseInt(token[3], 10);
    if (!validateTimezone(hours, minutes)) {
      return NaN;
    }
    absoluteOffset = Math.abs(hours) * MILLISECONDS_IN_HOUR + minutes * MILLISECONDS_IN_MINUTE;
    return token[1] === "+" ? -absoluteOffset : absoluteOffset;
  }
  if (isValidTimezoneIANAString(timezoneString)) {
    date = new Date(date || Date.now());
    const utcDate = isUtcDate ? date : toUtcDate(date);
    const offset = calcOffset(utcDate, timezoneString);
    const fixedOffset = isUtcDate ? offset : fixOffset(date, offset, timezoneString);
    return -fixedOffset;
  }
  return NaN;
}
function toUtcDate(date) {
  return newDateUTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds());
}
function calcOffset(date, timezoneString) {
  const tokens = tzTokenizeDate(date, timezoneString);
  const asUTC = newDateUTC(tokens[0], tokens[1] - 1, tokens[2], tokens[3] % 24, tokens[4], tokens[5], 0).getTime();
  let asTS = date.getTime();
  const over = asTS % 1e3;
  asTS -= over >= 0 ? over : 1e3 + over;
  return asUTC - asTS;
}
function fixOffset(date, offset, timezoneString) {
  const localTS = date.getTime();
  let utcGuess = localTS - offset;
  const o2 = calcOffset(new Date(utcGuess), timezoneString);
  if (offset === o2) {
    return offset;
  }
  utcGuess -= o2 - offset;
  const o3 = calcOffset(new Date(utcGuess), timezoneString);
  if (o2 === o3) {
    return o2;
  }
  return Math.max(o2, o3);
}
function validateTimezone(hours, minutes) {
  return -23 <= hours && hours <= 23 && (minutes == null || 0 <= minutes && minutes <= 59);
}
var validIANATimezoneCache = {};
function isValidTimezoneIANAString(timeZoneString) {
  if (validIANATimezoneCache[timeZoneString])
    return true;
  try {
    new Intl.DateTimeFormat(void 0, { timeZone: timeZoneString });
    validIANATimezoneCache[timeZoneString] = true;
    return true;
  } catch (error) {
    return false;
  }
}

// node_modules/date-fns-tz/dist/esm/format/formatters/index.js
var MILLISECONDS_IN_MINUTE2 = 60 * 1e3;
var formatters2 = {
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(date, token, options) {
    const timezoneOffset = getTimeZoneOffset(options.timeZone, date);
    if (timezoneOffset === 0) {
      return "Z";
    }
    switch (token) {
      // Hours and optional minutes
      case "X":
        return formatTimezoneWithOptionalMinutes2(timezoneOffset);
      // Hours, minutes and optional seconds without `:` delimeter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`
      case "XXXX":
      case "XX":
        return formatTimezone2(timezoneOffset);
      // Hours, minutes and optional seconds with `:` delimeter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XXX`
      case "XXXXX":
      case "XXX":
      // Hours and minutes with `:` delimeter
      default:
        return formatTimezone2(timezoneOffset, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(date, token, options) {
    const timezoneOffset = getTimeZoneOffset(options.timeZone, date);
    switch (token) {
      // Hours and optional minutes
      case "x":
        return formatTimezoneWithOptionalMinutes2(timezoneOffset);
      // Hours, minutes and optional seconds without `:` delimeter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`
      case "xxxx":
      case "xx":
        return formatTimezone2(timezoneOffset);
      // Hours, minutes and optional seconds with `:` delimeter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xxx`
      case "xxxxx":
      case "xxx":
      // Hours and minutes with `:` delimeter
      default:
        return formatTimezone2(timezoneOffset, ":");
    }
  },
  // Timezone (GMT)
  O: function(date, token, options) {
    const timezoneOffset = getTimeZoneOffset(options.timeZone, date);
    switch (token) {
      // Short
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + formatTimezoneShort2(timezoneOffset, ":");
      // Long
      case "OOOO":
      default:
        return "GMT" + formatTimezone2(timezoneOffset, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(date, token, options) {
    switch (token) {
      // Short
      case "z":
      case "zz":
      case "zzz":
        return tzIntlTimeZoneName("short", date, options);
      // Long
      case "zzzz":
      default:
        return tzIntlTimeZoneName("long", date, options);
    }
  }
};
function getTimeZoneOffset(timeZone, originalDate) {
  const timeZoneOffset = timeZone ? tzParseTimezone(timeZone, originalDate, true) / MILLISECONDS_IN_MINUTE2 : originalDate?.getTimezoneOffset() ?? 0;
  if (Number.isNaN(timeZoneOffset)) {
    throw new RangeError("Invalid time zone specified: " + timeZone);
  }
  return timeZoneOffset;
}
function addLeadingZeros2(number2, targetLength) {
  const sign = number2 < 0 ? "-" : "";
  let output = Math.abs(number2).toString();
  while (output.length < targetLength) {
    output = "0" + output;
  }
  return sign + output;
}
function formatTimezone2(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = addLeadingZeros2(Math.floor(absOffset / 60), 2);
  const minutes = addLeadingZeros2(Math.floor(absOffset % 60), 2);
  return sign + hours + delimiter + minutes;
}
function formatTimezoneWithOptionalMinutes2(offset, delimiter) {
  if (offset % 60 === 0) {
    const sign = offset > 0 ? "-" : "+";
    return sign + addLeadingZeros2(Math.abs(offset) / 60, 2);
  }
  return formatTimezone2(offset, delimiter);
}
function formatTimezoneShort2(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = Math.floor(absOffset / 60);
  const minutes = absOffset % 60;
  if (minutes === 0) {
    return sign + String(hours);
  }
  return sign + String(hours) + delimiter + addLeadingZeros2(minutes, 2);
}

// node_modules/date-fns-tz/dist/esm/_lib/getTimezoneOffsetInMilliseconds/index.js
function getTimezoneOffsetInMilliseconds2(date) {
  const utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()));
  utcDate.setUTCFullYear(date.getFullYear());
  return +date - +utcDate;
}

// node_modules/date-fns-tz/dist/esm/_lib/tzPattern/index.js
var tzPattern = /(Z|[+-]\d{2}(?::?\d{2})?| UTC| [a-zA-Z]+\/[a-zA-Z_]+(?:\/[a-zA-Z_]+)?)$/;

// node_modules/date-fns-tz/dist/esm/toDate/index.js
var MILLISECONDS_IN_HOUR2 = 36e5;
var MILLISECONDS_IN_MINUTE3 = 6e4;
var DEFAULT_ADDITIONAL_DIGITS = 2;
var patterns2 = {
  dateTimePattern: /^([0-9W+-]+)(T| )(.*)/,
  datePattern: /^([0-9W+-]+)(.*)/,
  plainTime: /:/,
  // year tokens
  YY: /^(\d{2})$/,
  YYY: [
    /^([+-]\d{2})$/,
    // 0 additional digits
    /^([+-]\d{3})$/,
    // 1 additional digit
    /^([+-]\d{4})$/
    // 2 additional digits
  ],
  YYYY: /^(\d{4})/,
  YYYYY: [
    /^([+-]\d{4})/,
    // 0 additional digits
    /^([+-]\d{5})/,
    // 1 additional digit
    /^([+-]\d{6})/
    // 2 additional digits
  ],
  // date tokens
  MM: /^-(\d{2})$/,
  DDD: /^-?(\d{3})$/,
  MMDD: /^-?(\d{2})-?(\d{2})$/,
  Www: /^-?W(\d{2})$/,
  WwwD: /^-?W(\d{2})-?(\d{1})$/,
  HH: /^(\d{2}([.,]\d*)?)$/,
  HHMM: /^(\d{2}):?(\d{2}([.,]\d*)?)$/,
  HHMMSS: /^(\d{2}):?(\d{2}):?(\d{2}([.,]\d*)?)$/,
  // time zone tokens (to identify the presence of a tz)
  timeZone: tzPattern
};
function toDate2(argument, options = {}) {
  if (arguments.length < 1) {
    throw new TypeError("1 argument required, but only " + arguments.length + " present");
  }
  if (argument === null) {
    return /* @__PURE__ */ new Date(NaN);
  }
  const additionalDigits = options.additionalDigits == null ? DEFAULT_ADDITIONAL_DIGITS : Number(options.additionalDigits);
  if (additionalDigits !== 2 && additionalDigits !== 1 && additionalDigits !== 0) {
    throw new RangeError("additionalDigits must be 0, 1 or 2");
  }
  if (argument instanceof Date || typeof argument === "object" && Object.prototype.toString.call(argument) === "[object Date]") {
    return new Date(argument.getTime());
  } else if (typeof argument === "number" || Object.prototype.toString.call(argument) === "[object Number]") {
    return new Date(argument);
  } else if (!(Object.prototype.toString.call(argument) === "[object String]")) {
    return /* @__PURE__ */ new Date(NaN);
  }
  const dateStrings = splitDateString(argument);
  const { year, restDateString } = parseYear(dateStrings.date, additionalDigits);
  const date = parseDate(restDateString, year);
  if (date === null || isNaN(date.getTime())) {
    return /* @__PURE__ */ new Date(NaN);
  }
  if (date) {
    const timestamp = date.getTime();
    let time = 0;
    let offset;
    if (dateStrings.time) {
      time = parseTime(dateStrings.time);
      if (time === null || isNaN(time)) {
        return /* @__PURE__ */ new Date(NaN);
      }
    }
    if (dateStrings.timeZone || options.timeZone) {
      offset = tzParseTimezone(dateStrings.timeZone || options.timeZone, new Date(timestamp + time));
      if (isNaN(offset)) {
        return /* @__PURE__ */ new Date(NaN);
      }
    } else {
      offset = getTimezoneOffsetInMilliseconds2(new Date(timestamp + time));
      offset = getTimezoneOffsetInMilliseconds2(new Date(timestamp + time + offset));
    }
    return new Date(timestamp + time + offset);
  } else {
    return /* @__PURE__ */ new Date(NaN);
  }
}
function splitDateString(dateString) {
  const dateStrings = {};
  let parts = patterns2.dateTimePattern.exec(dateString);
  let timeString;
  if (!parts) {
    parts = patterns2.datePattern.exec(dateString);
    if (parts) {
      dateStrings.date = parts[1];
      timeString = parts[2];
    } else {
      dateStrings.date = null;
      timeString = dateString;
    }
  } else {
    dateStrings.date = parts[1];
    timeString = parts[3];
  }
  if (timeString) {
    const token = patterns2.timeZone.exec(timeString);
    if (token) {
      dateStrings.time = timeString.replace(token[1], "");
      dateStrings.timeZone = token[1].trim();
    } else {
      dateStrings.time = timeString;
    }
  }
  return dateStrings;
}
function parseYear(dateString, additionalDigits) {
  if (dateString) {
    const patternYYY = patterns2.YYY[additionalDigits];
    const patternYYYYY = patterns2.YYYYY[additionalDigits];
    let token = patterns2.YYYY.exec(dateString) || patternYYYYY.exec(dateString);
    if (token) {
      const yearString = token[1];
      return {
        year: parseInt(yearString, 10),
        restDateString: dateString.slice(yearString.length)
      };
    }
    token = patterns2.YY.exec(dateString) || patternYYY.exec(dateString);
    if (token) {
      const centuryString = token[1];
      return {
        year: parseInt(centuryString, 10) * 100,
        restDateString: dateString.slice(centuryString.length)
      };
    }
  }
  return {
    year: null
  };
}
function parseDate(dateString, year) {
  if (year === null) {
    return null;
  }
  let date;
  let month;
  let week;
  if (!dateString || !dateString.length) {
    date = /* @__PURE__ */ new Date(0);
    date.setUTCFullYear(year);
    return date;
  }
  let token = patterns2.MM.exec(dateString);
  if (token) {
    date = /* @__PURE__ */ new Date(0);
    month = parseInt(token[1], 10) - 1;
    if (!validateDate(year, month)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    date.setUTCFullYear(year, month);
    return date;
  }
  token = patterns2.DDD.exec(dateString);
  if (token) {
    date = /* @__PURE__ */ new Date(0);
    const dayOfYear = parseInt(token[1], 10);
    if (!validateDayOfYearDate(year, dayOfYear)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    date.setUTCFullYear(year, 0, dayOfYear);
    return date;
  }
  token = patterns2.MMDD.exec(dateString);
  if (token) {
    date = /* @__PURE__ */ new Date(0);
    month = parseInt(token[1], 10) - 1;
    const day = parseInt(token[2], 10);
    if (!validateDate(year, month, day)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    date.setUTCFullYear(year, month, day);
    return date;
  }
  token = patterns2.Www.exec(dateString);
  if (token) {
    week = parseInt(token[1], 10) - 1;
    if (!validateWeekDate(week)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return dayOfISOWeekYear(year, week);
  }
  token = patterns2.WwwD.exec(dateString);
  if (token) {
    week = parseInt(token[1], 10) - 1;
    const dayOfWeek = parseInt(token[2], 10) - 1;
    if (!validateWeekDate(week, dayOfWeek)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return dayOfISOWeekYear(year, week, dayOfWeek);
  }
  return null;
}
function parseTime(timeString) {
  let hours;
  let minutes;
  let token = patterns2.HH.exec(timeString);
  if (token) {
    hours = parseFloat(token[1].replace(",", "."));
    if (!validateTime(hours)) {
      return NaN;
    }
    return hours % 24 * MILLISECONDS_IN_HOUR2;
  }
  token = patterns2.HHMM.exec(timeString);
  if (token) {
    hours = parseInt(token[1], 10);
    minutes = parseFloat(token[2].replace(",", "."));
    if (!validateTime(hours, minutes)) {
      return NaN;
    }
    return hours % 24 * MILLISECONDS_IN_HOUR2 + minutes * MILLISECONDS_IN_MINUTE3;
  }
  token = patterns2.HHMMSS.exec(timeString);
  if (token) {
    hours = parseInt(token[1], 10);
    minutes = parseInt(token[2], 10);
    const seconds = parseFloat(token[3].replace(",", "."));
    if (!validateTime(hours, minutes, seconds)) {
      return NaN;
    }
    return hours % 24 * MILLISECONDS_IN_HOUR2 + minutes * MILLISECONDS_IN_MINUTE3 + seconds * 1e3;
  }
  return null;
}
function dayOfISOWeekYear(isoWeekYear, week, day) {
  week = week || 0;
  day = day || 0;
  const date = /* @__PURE__ */ new Date(0);
  date.setUTCFullYear(isoWeekYear, 0, 4);
  const fourthOfJanuaryDay = date.getUTCDay() || 7;
  const diff = week * 7 + day + 1 - fourthOfJanuaryDay;
  date.setUTCDate(date.getUTCDate() + diff);
  return date;
}
var DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var DAYS_IN_MONTH_LEAP_YEAR = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function isLeapYearIndex(year) {
  return year % 400 === 0 || year % 4 === 0 && year % 100 !== 0;
}
function validateDate(year, month, date) {
  if (month < 0 || month > 11) {
    return false;
  }
  if (date != null) {
    if (date < 1) {
      return false;
    }
    const isLeapYear = isLeapYearIndex(year);
    if (isLeapYear && date > DAYS_IN_MONTH_LEAP_YEAR[month]) {
      return false;
    }
    if (!isLeapYear && date > DAYS_IN_MONTH[month]) {
      return false;
    }
  }
  return true;
}
function validateDayOfYearDate(year, dayOfYear) {
  if (dayOfYear < 1) {
    return false;
  }
  const isLeapYear = isLeapYearIndex(year);
  if (isLeapYear && dayOfYear > 366) {
    return false;
  }
  if (!isLeapYear && dayOfYear > 365) {
    return false;
  }
  return true;
}
function validateWeekDate(week, day) {
  if (week < 0 || week > 52) {
    return false;
  }
  if (day != null && (day < 0 || day > 6)) {
    return false;
  }
  return true;
}
function validateTime(hours, minutes, seconds) {
  if (hours < 0 || hours >= 25) {
    return false;
  }
  if (minutes != null && (minutes < 0 || minutes >= 60)) {
    return false;
  }
  if (seconds != null && (seconds < 0 || seconds >= 60)) {
    return false;
  }
  return true;
}

// node_modules/date-fns-tz/dist/esm/format/index.js
var tzFormattingTokensRegExp = /([xXOz]+)|''|'(''|[^'])+('|$)/g;
function format2(date, formatStr, options = {}) {
  formatStr = String(formatStr);
  const matches = formatStr.match(tzFormattingTokensRegExp);
  if (matches) {
    const d = toDate2(options.originalDate || date, options);
    formatStr = matches.reduce(function(result, token) {
      if (token[0] === "'") {
        return result;
      }
      const pos = result.indexOf(token);
      const precededByQuotedSection = result[pos - 1] === "'";
      const replaced = result.replace(token, "'" + formatters2[token[0]](d, token, options) + "'");
      return precededByQuotedSection ? replaced.substring(0, pos - 1) + replaced.substring(pos + 1) : replaced;
    }, formatStr);
  }
  return format(date, formatStr, options);
}

// node_modules/date-fns-tz/dist/esm/toZonedTime/index.js
function toZonedTime(date, timeZone, options) {
  date = toDate2(date, options);
  const offsetMilliseconds = tzParseTimezone(timeZone, date, true);
  const d = new Date(date.getTime() - offsetMilliseconds);
  const resultDate = /* @__PURE__ */ new Date(0);
  resultDate.setFullYear(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  resultDate.setHours(d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds(), d.getUTCMilliseconds());
  return resultDate;
}

// node_modules/date-fns-tz/dist/esm/formatInTimeZone/index.js
function formatInTimeZone(date, timeZone, formatStr, options) {
  options = __spreadProps(__spreadValues({}, options), {
    timeZone,
    originalDate: date
  });
  return format2(toZonedTime(date, timeZone, { timeZone: options.timeZone }), formatStr, options);
}

// node_modules/date-fns-tz/dist/esm/fromZonedTime/index.js
function fromZonedTime(date, timeZone, options) {
  if (typeof date === "string" && !date.match(tzPattern)) {
    return toDate2(date, __spreadProps(__spreadValues({}, options), { timeZone }));
  }
  date = toDate2(date, options);
  const utc = newDateUTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()).getTime();
  const offsetMilliseconds = tzParseTimezone(timeZone, new Date(utc));
  return new Date(utc + offsetMilliseconds);
}

// node_modules/date-fns-tz/dist/esm/getTimezoneOffset/index.js
function getTimezoneOffset(timeZone, date) {
  return -tzParseTimezone(timeZone, date);
}

// libs/common/src/lib/timezone-helpers.ts
var LOCAL_TIMEZONE = Intl?.DateTimeFormat()?.resolvedOptions()?.timeZone || "Australia/Sydney";
function localToTimezone(date, tz = LOCAL_TIMEZONE) {
  const offset_diff = getTimezoneOffset(tz) - getTimezoneOffset(LOCAL_TIMEZONE);
  return addMilliseconds(date, offset_diff).valueOf();
}
function zonedDayStart(day, timezone, offset_days = 0) {
  return zonedHourStart(day, timezone, offset_days * 24);
}
function zonedHourStart(day, timezone, hour) {
  const minute = 6e4;
  const wall = Date.parse(day) / minute + Math.round(hour * 60);
  const offset = (time) => getTimezoneOffsetInMinutes(timezone || LOCAL_TIMEZONE, new Date(time * minute));
  const before = offset(wall - 1440);
  const after = offset(wall + 1440);
  const first2 = wall - before;
  if (before === after || offset(first2) === before)
    return new Date(first2 * minute);
  const second = wall - after;
  if (offset(second) === after)
    return new Date(second * minute);
  let low = second;
  let high = first2;
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (offset(mid) === before)
      low = mid;
    else
      high = mid;
  }
  return new Date(high * minute);
}
function startOfDayInTimezone(date, tz = LOCAL_TIMEZONE) {
  if (!tz)
    return startOfDay(date).valueOf();
  return fromZonedTime(startOfDay(toZonedTime(date, tz)), tz).valueOf();
}
function endOfDayInTimezone(date, tz = LOCAL_TIMEZONE) {
  if (!tz)
    return endOfDay(date).valueOf();
  return fromZonedTime(endOfDay(toZonedTime(date, tz)), tz).valueOf();
}
var TIMEZONE_OFFSET_STRINGS = {};
function getTimezoneOffsetString(tz, date = /* @__PURE__ */ new Date()) {
  const offset = getTimezoneOffsetInMinutes(tz, date);
  const cache_key = `${tz}:${offset}`;
  if (TIMEZONE_OFFSET_STRINGS[cache_key]) {
    return TIMEZONE_OFFSET_STRINGS[cache_key];
  }
  const hours = Math.floor(Math.abs(offset) / 60);
  const minutes = Math.abs(offset) % 60;
  const output = `${offset >= 0 ? "+" : "-"}${padLength(hours, 2)}${padLength(minutes, 2)}`;
  TIMEZONE_OFFSET_STRINGS[cache_key] = output;
  return output;
}
function getTimezoneOffsetInMinutes(timeZone, date = /* @__PURE__ */ new Date()) {
  const options = {
    timeZone,
    hour12: false,
    timeZoneName: "shortOffset"
  };
  let formatter;
  try {
    formatter = new Intl.DateTimeFormat("en-US", options);
  } catch (e) {
    if (e instanceof RangeError) {
      return getTimezoneOffset(timeZone, date) / 60 / 1e3;
    }
    throw e;
  }
  const parts = formatter.formatToParts(date);
  const tzOffsetPart = parts.find((part) => part.type === "timeZoneName");
  const tzOffsetString = tzOffsetPart ? tzOffsetPart.value : "GMT";
  const offsetMatch = tzOffsetString.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
  if (!offsetMatch) {
    return 0;
  }
  const sign = offsetMatch[1] === "+" ? 1 : -1;
  const hours = parseInt(offsetMatch[2], 10);
  const minutes = offsetMatch[3] ? parseInt(offsetMatch[3], 10) : 0;
  return sign * (hours * 60 + minutes);
}
function getTimeInTimezone(date, tz) {
  if (!tz) {
    const d = new Date(date);
    return { hours: d.getHours(), minutes: d.getMinutes() };
  }
  const [hours, minutes] = formatTimeInTimezone(date, tz).split(":").map(Number);
  return { hours, minutes };
}
function sameDayInTimezone(date, from_tz, to_tz) {
  const day = toZonedTime(date, from_tz || LOCAL_TIMEZONE);
  const noon = set(day, {
    hours: 12,
    minutes: 0,
    seconds: 0,
    milliseconds: 0
  });
  return fromZonedTime(noon, to_tz || LOCAL_TIMEZONE).valueOf();
}
var clock;
function formatTimeInTimezone(date, tz) {
  if (!tz) {
    const local = new Date(date);
    return `${padLength(local.getHours(), 2)}:${padLength(local.getMinutes(), 2)}`;
  }
  if (clock?.zone !== tz) {
    clock = {
      zone: tz,
      formatter: new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hourCycle: "h23",
        hour: "2-digit",
        minute: "2-digit"
      })
    };
  }
  return clock.formatter.format(date);
}
function setTimeInTimezone(date, hours, minutes, tz) {
  if (!tz) {
    const d = set(new Date(date), { hours, minutes });
    return startOfMinute(d).valueOf();
  }
  const day = formatInTimeZone(date, tz, "yyyy-MM-dd");
  return zonedHourStart(day, tz, hours + minutes / 60).valueOf();
}

// libs/common/src/lib/general.ts
var _user_date_change = false;
var _user_date_change_timeout;
function markUserDateChange() {
  _user_date_change = true;
  if (_user_date_change_timeout)
    clearTimeout(_user_date_change_timeout);
  _user_date_change_timeout = setTimeout(() => _user_date_change = false, 300);
}
var _app_name = "APP";
var _debug_logging = false;
function setAppName(name) {
  _app_name = name;
}
function appName() {
  return _app_name;
}
function setDebugLogging(enabled) {
  _debug_logging = enabled;
}
function log2(type, msg, args, stream = "debug", force = false, app_name = _app_name) {
  if (window.jest)
    return;
  if (window.debug || force || _debug_logging) {
    const colors = [
      "color: #E91E63",
      "color: #3F51B5",
      "color: default"
    ];
    if (args) {
      console[stream](`%c[${app_name}]%c[${type}] %c${msg}`, ...colors, args);
    } else {
      console[stream](`%c[${app_name}]%c[${type}] %c${msg}`, ...colors);
    }
  }
}
function scoped_log(scope) {
  const logger = (msg, ...args) => log2(scope, msg, args, "debug");
  logger.debug = (msg, ...args) => log2(scope, msg, args, "debug"), logger.info = (msg, ...args) => log2(scope, msg, args, "info");
  logger.error = (msg, ...args) => log2(scope, msg, args, "error");
  logger.warn = (msg, ...args) => log2(scope, msg, args, "warn");
  logger.log = (msg, ...args) => log2(scope, msg, args, "log");
  return logger;
}
function padLength(value, length = 2, character = "0") {
  return `${value}`.padStart(length, character);
}
function getItemWithKeys(keys, map) {
  const key = keys[0];
  if (map && typeof map === "object" && key in map) {
    return keys.length > 1 ? getItemWithKeys(keys.slice(1), map[key] || {}) : map[key];
  }
  return null;
}
function toggleListItem(list, item) {
  return list.includes(item) ? list.filter((_) => _ !== item) : [...list, item];
}
function cleanObject(object2, remove) {
  for (const key of Object.keys(object2)) {
    if (remove.includes(object2[key]))
      delete object2[key];
  }
  return object2;
}
function unique(array2 = [], key = "") {
  const keys = /* @__PURE__ */ new Set();
  return array2.filter((el) => {
    const id = key ? el[key] : el;
    if (keys.has(id))
      return false;
    keys.add(id);
    return true;
  });
}
function randomInt(ceil, floor = 0) {
  return Math.floor(Math.random() * (ceil - floor)) + floor;
}
function randomString(length, chars = "abcdefghijklmnopqrstwvxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") {
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[randomInt(chars.length)];
  }
  return str;
}
function csvToJson(csv, delimiter = ",") {
  if (!csv)
    return [];
  const escaped_delimiter = delimiter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const objPattern = new RegExp(`(${escaped_delimiter}|\\r?\\n|\\r|^)(?:"([^"]*(?:""[^"]*)*)"|([^${escaped_delimiter}\\r\\n]*))`, "gi");
  let arrMatches = null;
  const arrData = [[]];
  while (arrMatches = objPattern.exec(csv)) {
    if (arrMatches[1].length && arrMatches[1] !== delimiter)
      arrData.push([]);
    arrData[arrData.length - 1].push(arrMatches[2] ? arrMatches[2]?.replace(new RegExp('""', "g"), '"') : arrMatches[3]);
  }
  const headers = (arrData.splice(0, 1)[0] || []).map((header, index) => {
    const value = header || "";
    return index === 0 ? value.replace(/^\uFEFF/, "") : value;
  });
  const elements = arrData.map((row) => {
    const element = {};
    for (let i = 0; i < row.length; i++) {
      const key = (headers[i] || "").split(" ").join("_").toLowerCase();
      try {
        element[key] = JSON.parse(row[i]?.replace("|", ","));
      } catch {
        element[key] = row[i] || "";
      }
      if (element[key] === "TRUE" || element[key] === "FALSE")
        element[key] = element[key] === "TRUE";
    }
    return element;
  });
  return elements;
}
function loadTextFileFromInputEvent(event) {
  return new Promise((resolve, reject) => {
    if (event.target) {
      const element = event.target;
      const file = element.files[0];
      if (file) {
        const reader = new FileReader();
        reader.readAsText(file, "UTF-8");
        reader.addEventListener("load", (evt) => {
          resolve(evt.srcElement.result);
          element.value = "";
        });
        reader.addEventListener("error", (_) => {
          this.loading = "";
          reject(["Error loading file", _]);
        });
      }
    }
  });
}
function jsonToCsv(json2, seperator = ",") {
  if (json2 instanceof Array && json2.length > 0) {
    const valid_keys = [
      ...new Set(json2.flatMap((item) => Object.keys(item || {})))
    ];
    const map_cell = (value) => {
      if (value === null || value === void 0)
        return "";
      if (typeof value === "object")
        return JSON.stringify(value);
      return `${value}`;
    };
    const escape_cell = (value) => {
      const escaped_value = value.replace(/"/g, '""');
      const should_wrap = escaped_value.includes(seperator) || escaped_value.includes('"') || escaped_value.includes("\n") || escaped_value.includes("\r");
      return should_wrap ? `"${escaped_value}"` : escaped_value;
    };
    const header_row = valid_keys.map((key) => escape_cell(key)).join(seperator);
    const rows = json2.map((item) => valid_keys.map((key) => escape_cell(map_cell(item[key]))).join(seperator));
    return [header_row, ...rows].join("\r\n");
  }
  return "";
}
function textFileType(filename) {
  if (filename.endsWith(".csv"))
    return "text/csv";
  if (filename.endsWith(".tsv"))
    return "text/tab-separated-values";
  return "text/plain";
}
function downloadFile(filename, contents) {
  const lower_filename = filename.toLowerCase();
  const file_type = textFileType(lower_filename);
  const should_prefix_bom = lower_filename.endsWith(".csv") || lower_filename.endsWith(".tsv");
  const data = `${should_prefix_bom ? "\uFEFF" : ""}${contents}`;
  const element = document.createElement("a");
  const use_blob_url = !!window.URL?.createObjectURL;
  if (use_blob_url) {
    const blob = new Blob([data], { type: `${file_type};charset=utf-8` });
    const object_url = window.URL.createObjectURL(blob);
    element.setAttribute("href", object_url);
    setTimeout(() => window.URL.revokeObjectURL(object_url), 0);
  } else {
    element.setAttribute("href", `data:${file_type};charset=utf-8,${encodeURIComponent(data)}`);
  }
  element.setAttribute("download", filename);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
function flatten(an_array) {
  return an_array.flat(Infinity);
}
function timePeriodsIntersect(s1, e1, s2, e2) {
  return s1 >= s2 && s1 < e2 || s2 >= s1 && s2 < e1 || // Check start time
  e1 > s2 && e1 <= e2 || e2 > s1 && e2 <= e1;
}
var seed = xmur3("PlaceOS");
var rand = sfc32(2654435769, 608135816, 3084996962, seed());
function predictableRandomInt(ceil = 100, floor = 0) {
  return Math.floor(rand() * (ceil - floor)) + floor;
}
function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++)
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353), h = h << 13 | h >>> 19;
  return function() {
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}
function sfc32(a, b, c, d) {
  return function() {
    a >>>= 0;
    b >>>= 0;
    c >>>= 0;
    d >>>= 0;
    let t = a + b | 0;
    a = b ^ b >>> 9;
    b = c + (c << 3) | 0;
    c = c << 21 | c >>> 11;
    d = d + 1 | 0;
    t = t + d | 0;
    c = c + t | 0;
    return (t >>> 0) / 4294967296;
  };
}
function isFormGroup(control) {
  const controls = control.controls;
  return !!controls && typeof controls === "object" && !Array.isArray(controls);
}
function getInvalidFields(form, mappings = {}, prefix = "") {
  let invalid = [];
  for (const key in form.controls) {
    if (isFormGroup(form.controls[key])) {
      invalid = [
        ...invalid,
        ...getInvalidFields(form.controls[key], mappings, `${key}.`)
      ];
    } else if (form.controls[key].invalid) {
      invalid.push(`${prefix}${key}`);
    }
  }
  return invalid.map((field) => mappings[field] || field);
}
function removeEmptyFields(obj) {
  for (const key in obj) {
    if (obj[key] === void 0 || obj[key] === null || obj[key] === "") {
      delete obj[key];
    }
  }
}
function capitalizeFirstLetter(word) {
  return `${word[0].toUpperCase()}${word.substring(1)}`;
}
function isMobileSafari2() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || // iPad on iOS 13 detection
  navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function calculateDistance(lat1, lon1, lat2, lon2) {
  const radius = 6371;
  const dLat = degreesToRadians(lat2 - lat1);
  const dLon = degreesToRadians(lon2 - lon1);
  lat1 = degreesToRadians(lat1);
  lat2 = degreesToRadians(lat2);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return radius * c;
}
function degreesToRadians(degrees) {
  return degrees * (Math.PI / 180);
}
function parseWebUrl(url, base) {
  try {
    const parsed = new URL(url, base);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed : null;
  } catch {
    return null;
  }
}
function extractTextFromHTML(html_string) {
  const doc = new DOMParser().parseFromString(html_string, "text/html");
  return doc.body.textContent || "";
}
function formatDuration2({ days, hours, minutes, seconds }, { zero } = {}) {
  if (!i18nAvailable()) {
    return formatDuration({ days, hours, minutes, seconds }, { zero });
  }
  const value = [];
  if (days || zero && days === 0)
    value.push(`${i18n(days === 1 ? "COMMON.TIME_DAY" : "COMMON.TIME_DAYS", { days })}`);
  if (hours || zero && hours === 0)
    value.push(`${i18n(hours === 1 ? "COMMON.TIME_HOUR" : "COMMON.TIME_HOURS", { hours })}`);
  if (minutes || zero && minutes === 0)
    value.push(`${i18n(minutes === 1 ? "COMMON.TIME_MINUTE" : "COMMON.TIME_MINUTES", { minutes })}`);
  if (seconds || zero && seconds === 0)
    value.push(`${i18n(seconds === 1 ? "COMMON.TIME_SECOND" : "COMMON.TIME_SECONDS", { seconds })}`);
  return value.join(" ");
}
function nextValueFrom(obs) {
  return obs ? lastValueFrom(obs.pipe(take(1))) : Promise.resolve(null);
}
function firstTruthyValueFrom(obs) {
  return obs ? lastValueFrom(obs.pipe(first((_) => !!_))) : Promise.resolve(null);
}
function withTimeout(promise, timeout_ms, message2 = "Operation timed out.", on_timeout) {
  if (timeout_ms <= 0)
    return promise;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      on_timeout?.();
      reject(new Error(message2));
    }, timeout_ms);
    promise.then((value) => {
      clearTimeout(timer);
      resolve(value);
    }, (error) => {
      clearTimeout(timer);
      reject(error);
    });
  });
}
async function mapWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  };
  const count = Math.max(1, Math.min(limit, items.length));
  await Promise.all(Array.from({ length: count }, worker));
  return results;
}
function getAllDayTimeRange(date, timezone = "", start3, end) {
  const day_start = startOfDayInTimezone(date, timezone);
  if (start3 == null || end == null) {
    const period_end2 = endOfDayInTimezone(day_start, timezone);
    return {
      date: day_start,
      duration: Math.max(0, differenceInMinutes(period_end2, day_start)),
      date_end: period_end2
    };
  }
  const range_start = Math.max(0, Math.min(23, start3));
  const range_end = Math.max(range_start + 1, Math.min(24, end));
  const period_end = addHours(day_start, range_end).valueOf();
  const period_start = addHours(day_start, range_start).valueOf();
  return {
    date: period_start,
    duration: Math.max(0, differenceInMinutes(period_end, period_start)),
    date_end: period_end
  };
}
function getNextBookableTime(bookable_hours, now = Date.now(), timezone = "", min_duration = 0) {
  if (!bookable_hours)
    return void 0;
  const { start: start3, end } = bookable_hours;
  if (start3 == null || end == null)
    return void 0;
  const start_minutes = start3 * 60;
  const end_minutes = end * 60;
  const effective_end = min_duration > 0 ? end_minutes - min_duration : end_minutes;
  const time = timezone ? toZonedTime(now, timezone) : new Date(now);
  const current_minutes = time.getHours() * 60 + time.getMinutes();
  const within_window = current_minutes >= start_minutes && (current_minutes < effective_end || min_duration > 0 && current_minutes === effective_end);
  if (within_window) {
    return roundToNearestMinutes(now, {
      nearestTo: 5,
      roundingMethod: "ceil"
    }).valueOf();
  }
  const base_day = current_minutes < start_minutes ? startOfDay(time) : addDays(startOfDay(time), 1);
  const wall_clock_ms = base_day.getTime() + start_minutes * 60 * 1e3;
  return timezone ? fromZonedTime(wall_clock_ms, timezone).valueOf() : wall_clock_ms;
}
function alignDateToBookableHours(date, bookable_hours, fallback_date, timezone = "", min_duration = 0) {
  if (!date || !bookable_hours)
    return date;
  const { start: start3, end } = bookable_hours;
  if (start3 == null || end == null)
    return date;
  const start_minutes = start3 * 60;
  const end_minutes = end * 60;
  const effective_end = min_duration > 0 ? end_minutes - min_duration : end_minutes;
  const base_date = timezone ? toZonedTime(date, timezone) : new Date(date);
  const timestamp = (local) => timezone ? fromZonedTime(local, timezone).valueOf() : local.valueOf();
  const reference = timezone ? toZonedTime(fallback_date || date, timezone) : new Date(fallback_date || date);
  const adjusted_time = set(base_date, {
    hours: reference.getHours(),
    minutes: reference.getMinutes(),
    seconds: reference.getSeconds(),
    milliseconds: reference.getMilliseconds()
  });
  const adjusted_date = !fallback_date || fallback_date === date ? date : timestamp(adjusted_time);
  const adjusted_minutes = adjusted_time.getHours() * 60 + adjusted_time.getMinutes();
  const within_window = adjusted_minutes >= start_minutes && (adjusted_minutes < effective_end || min_duration > 0 && adjusted_minutes === effective_end);
  if (within_window) {
    return adjusted_date;
  }
  if (adjusted_minutes >= effective_end && adjusted_date <= Date.now()) {
    return getNextBookableTime(bookable_hours, adjusted_date, timezone, min_duration) || adjusted_date;
  }
  return timestamp(set(base_date, {
    hours: Math.floor(start3),
    minutes: Math.round(start_minutes % 60),
    seconds: 0,
    milliseconds: 0
  }));
}
function isWithinBookableHours(date, bookable_hours, timezone = "") {
  if (!bookable_hours)
    return true;
  const { start: start3, end } = bookable_hours;
  if (start3 == null || end == null)
    return true;
  const time = timezone ? toZonedTime(date, timezone) : new Date(date);
  const minutes = time.getHours() * 60 + time.getMinutes();
  return minutes >= start3 * 60 && minutes < end * 60;
}
function guardModelUndefinedWrites(model, defaults) {
  const sanitize = (value) => {
    for (const key of Object.keys(defaults)) {
      const default_value = defaults[key];
      const current_value = value[key];
      if (current_value === void 0 || current_value === null && default_value !== null) {
        value[key] = default_value;
      }
    }
    return value;
  };
  const set2 = model.set.bind(model);
  const update14 = model.update.bind(model);
  model.set = (value) => set2(sanitize(__spreadValues({}, value)));
  model.update = (fn) => update14((current3) => sanitize(__spreadValues({}, fn(current3))));
}
function onFieldChange(model, select, handler, injector) {
  let previous = select(untracked(model));
  const body = () => {
    const current3 = select(model());
    if (Object.is(current3, previous))
      return;
    const prior = previous;
    previous = current3;
    handler(current3, prior);
  };
  try {
    const ref = injector ? effect(body, { injector }) : effect(body);
    return { destroy: () => ref.destroy() };
  } catch {
    return { destroy: () => {
    } };
  }
}
function getInvalidSignalFields(form, model, mappings = {}) {
  const value = untracked(model);
  const invalid = [];
  for (const key of Object.keys(value || {})) {
    const field = form?.[key];
    try {
      if (typeof field === "function" && field()?.invalid?.()) {
        invalid.push(key);
      }
    } catch {
    }
  }
  return invalid.map((field) => mappings[field] || field);
}
function patchSignalModel(model, partial) {
  if (!partial)
    return;
  model.update((current3) => {
    const next = __spreadValues({}, current3);
    for (const key of Object.keys(partial)) {
      if (key in current3)
        next[key] = partial[key];
    }
    return next;
  });
}
function setupFormTimeSync(model, options = {}, injector) {
  let min_duration = options.min_duration ?? 30;
  let max_duration = options.max_duration ?? 0;
  let default_duration = options.default_duration ?? 60;
  let custom_duration_options = [
    ...new Set((options.custom_duration_options || []).map((_) => Math.round(+_ || 0)).filter((_) => _ > 0))
  ].sort((a, b) => a - b);
  let bookable_hours = options.bookable_hours ?? null;
  let timezone = options.timezone ?? "";
  let all_day_start = options.all_day_start;
  let all_day_end = options.all_day_end;
  const round_to = options.round_to ?? 5;
  const on_change = options.on_time_change;
  const snap = () => untracked(model);
  const finiteNumber = (value) => {
    const number2 = Number(value);
    return Number.isFinite(number2) ? number2 : void 0;
  };
  const sameValue = (a, b) => Object.is(a, b);
  const normaliseTimeValue = (value) => finiteNumber(value) ?? 0;
  const prev = {
    date: finiteNumber(snap().date),
    duration: finiteNumber(snap().duration),
    date_end: finiteNumber(snap().date_end),
    all_day: snap().all_day
  };
  let timed_window;
  const refreshPrev = () => {
    const s = snap();
    prev.date = finiteNumber(s.date);
    prev.duration = finiteNumber(s.duration);
    prev.date_end = finiteNumber(s.date_end);
    prev.all_day = s.all_day;
  };
  const MAX_SYNC_PATCHES = 12;
  let sync_patches = 0;
  let reset_scheduled = false;
  const applyPatch = (patch) => {
    const current3 = snap();
    const safe_patch = __spreadValues({}, patch);
    for (const key of ["date", "duration", "date_end"]) {
      if (key in safe_patch) {
        safe_patch[key] = normaliseTimeValue(safe_patch[key]);
      }
    }
    const keys = Object.keys(safe_patch);
    if (keys.every((key) => sameValue(current3[key], safe_patch[key]))) {
      refreshPrev();
      return false;
    }
    if (sync_patches >= MAX_SYNC_PATCHES) {
      console.warn("setupFormTimeSync: aborting runaway time-sync corrections", safe_patch);
      refreshPrev();
      return false;
    }
    sync_patches++;
    if (!reset_scheduled) {
      reset_scheduled = true;
      setTimeout(() => {
        sync_patches = 0;
        reset_scheduled = false;
      });
    }
    model.update((value) => __spreadValues(__spreadValues({}, value), safe_patch));
    refreshPrev();
    return true;
  };
  const effective_min_duration = () => Math.min(min_duration, ...custom_duration_options);
  const is_custom_duration = (dur) => custom_duration_options.includes(Math.round(+dur || 0));
  const roundCeil = (date) => roundToNearestMinutes(date, {
    nearestTo: round_to,
    roundingMethod: "ceil"
  }).valueOf();
  const bookableWindowRemaining = (start3) => {
    start3 = normaliseTimeValue(start3);
    if (!bookable_hours || !start3 || snap().id)
      return Number.POSITIVE_INFINITY;
    const time = timezone ? toZonedTime(start3, timezone) : new Date(start3);
    const start_minutes = time.getHours() * 60 + time.getMinutes();
    const end_minutes = bookable_hours.end * 60;
    const remaining = Math.max(0, end_minutes - start_minutes);
    return Math.floor(remaining / round_to) * round_to;
  };
  const clampDuration = (dur, start3) => {
    dur = normaliseTimeValue(dur);
    start3 = normaliseTimeValue(start3);
    if (is_custom_duration(dur)) {
      const window3 = bookableWindowRemaining(start3);
      if (window3 <= 0)
        return dur;
      return Math.min(dur, window3);
    }
    let clamped = Math.max(dur, min_duration);
    if (max_duration > 0)
      clamped = Math.min(clamped, max_duration);
    const window2 = bookableWindowRemaining(start3);
    if (window2 > 0)
      clamped = Math.min(clamped, window2);
    return clamped;
  };
  const alignToBookableHours = (date, preserve_calendar_day = false) => {
    date = normaliseTimeValue(date);
    if (!bookable_hours || !date || snap().id)
      return date;
    if (preserve_calendar_day) {
      return alignDateToBookableHours(date, bookable_hours, date, timezone, effective_min_duration());
    }
    const next = getNextBookableTime(bookable_hours, date, timezone, effective_min_duration());
    if (next != null && next !== date && _user_date_change) {
      notifyWarn(i18n("COMMON.BOOKABLE_HOURS_ERROR"));
      _user_date_change = false;
    }
    return next ?? date;
  };
  const isMultiday = (date, date_end) => {
    date = normaliseTimeValue(date);
    date_end = normaliseTimeValue(date_end);
    if (!date || !date_end)
      return false;
    const d = timezone ? toZonedTime(date, timezone) : new Date(date);
    const e = timezone ? toZonedTime(date_end, timezone) : new Date(date_end);
    return !isSameDay(d, e);
  };
  const alignEndToBookableHours = (date_end) => {
    date_end = normaliseTimeValue(date_end);
    if (!bookable_hours || !date_end || snap().id)
      return date_end;
    const time = timezone ? toZonedTime(date_end, timezone) : new Date(date_end);
    const end_minutes = time.getHours() * 60 + time.getMinutes();
    const bh_start_minutes = bookable_hours.start * 60;
    const bh_end_minutes = bookable_hours.end * 60;
    if (end_minutes >= bh_start_minutes && end_minutes <= bh_end_minutes) {
      return date_end;
    }
    if (end_minutes > bh_end_minutes) {
      const snapped2 = set(time, {
        hours: bookable_hours.end,
        minutes: 0,
        seconds: 0,
        milliseconds: 0
      });
      return timezone ? fromZonedTime(snapped2, timezone).valueOf() : snapped2.valueOf();
    }
    const snapped = set(time, {
      hours: bookable_hours.start,
      minutes: 0,
      seconds: 0,
      milliseconds: 0
    });
    return timezone ? fromZonedTime(snapped, timezone).valueOf() : snapped.valueOf();
  };
  const subscriptions = [];
  const fieldEffect = (select, handler) => {
    const body = () => {
      const current3 = select(model());
      if (sameValue(current3, select(prev)))
        return;
      try {
        handler();
      } finally {
        refreshPrev();
      }
    };
    try {
      const ref = injector ? effect(body, { injector }) : effect(body);
      subscriptions.push({
        unsubscribe: () => ref.destroy()
      });
    } catch {
    }
  };
  fieldEffect((v) => v.duration, () => {
    const s = snap();
    if (s.all_day)
      return;
    const dur = normaliseTimeValue(s.duration);
    const date = normaliseTimeValue(s.date);
    if (!date)
      return;
    const new_end = roundCeil(addMinutes(date, dur));
    const multiday = isMultiday(date, new_end);
    if (multiday) {
      const aligned_end = alignEndToBookableHours(new_end);
      const actual_dur = differenceInMinutes(aligned_end, date);
      const patch = {
        date_end: aligned_end
      };
      if (actual_dur !== dur)
        patch.duration = actual_dur;
      applyPatch(patch);
    } else {
      const clamped = clampDuration(dur, date);
      const clamped_end = roundCeil(addMinutes(date, clamped));
      const patch = {
        date_end: clamped_end
      };
      if (clamped !== dur)
        patch.duration = clamped;
      applyPatch(patch);
    }
    on_change?.();
  });
  fieldEffect((v) => v.date_end, () => {
    const s = snap();
    if (s.all_day)
      return;
    const end = normaliseTimeValue(s.date_end);
    const date = normaliseTimeValue(s.date);
    if (!date || !end)
      return;
    const raw = differenceInMinutes(end, date);
    const multiday = isMultiday(date, end);
    if (multiday) {
      const aligned_end = alignEndToBookableHours(end);
      const actual_dur = differenceInMinutes(aligned_end, date);
      if (aligned_end !== end) {
        applyPatch({
          date_end: aligned_end,
          duration: actual_dur
        });
      } else {
        applyPatch({ duration: raw });
      }
    } else {
      const clamped = clampDuration(raw, date);
      if (clamped !== raw) {
        applyPatch({
          date_end: roundCeil(addMinutes(date, clamped)),
          duration: clamped
        });
      } else {
        applyPatch({ duration: raw });
      }
    }
    on_change?.();
  });
  fieldEffect((v) => v.date, () => {
    const date = normaliseTimeValue(snap().date);
    const last_date = normaliseTimeValue(prev.date);
    const previous_time = timezone ? toZonedTime(last_date, timezone) : new Date(last_date);
    const next_time = timezone ? toZonedTime(date, timezone) : new Date(date);
    const calendar_day_changed = !!last_date && !!date && !isSameDay(previous_time, next_time);
    const aligned = alignToBookableHours(date, calendar_day_changed);
    let effective = aligned !== date ? aligned : date;
    const is_all_day = snap().all_day;
    const has_id = !!snap().id;
    if (is_all_day && effective < Date.now() && !has_id) {
      const snapped = roundCeil(Date.now());
      effective = alignToBookableHours(snapped) || snapped;
    }
    if (is_all_day) {
      applyPatch(getAllDayTimeRange(effective, timezone, all_day_start, all_day_end));
      on_change?.();
      return;
    }
    const expected_end = roundCeil(addMinutes(effective, normaliseTimeValue(snap().duration)));
    const multiday = isMultiday(effective, expected_end);
    if (multiday) {
      const current_end = normaliseTimeValue(snap().date_end);
      if (current_end <= effective) {
        const new_end = alignEndToBookableHours(expected_end) || expected_end;
        applyPatch({
          date_end: new_end,
          duration: differenceInMinutes(new_end, effective)
        });
      } else {
        const aligned_end = alignEndToBookableHours(current_end);
        if (aligned_end !== current_end) {
          applyPatch({
            date_end: aligned_end,
            duration: differenceInMinutes(aligned_end, effective)
          });
        } else {
          applyPatch({
            duration: differenceInMinutes(current_end, effective)
          });
        }
      }
    } else {
      const duration = normaliseTimeValue(snap().duration);
      const capped = clampDuration(duration, effective);
      const capped_end = capped === duration ? expected_end : roundCeil(addMinutes(effective, capped));
      const patch = {
        date_end: capped_end
      };
      if (capped !== duration)
        patch.duration = capped;
      applyPatch(patch);
    }
    if (effective < Date.now() && !has_id) {
      const snapped = roundCeil(Date.now());
      applyPatch({
        date: alignToBookableHours(snapped) || snapped
      });
    } else if (aligned !== date) {
      applyPatch({ date: aligned });
    }
    on_change?.();
  });
  fieldEffect((v) => v.all_day, () => {
    const all_day = snap().all_day;
    if (all_day) {
      timed_window = {
        date: normaliseTimeValue(snap().date),
        duration: normaliseTimeValue(snap().duration),
        date_end: normaliseTimeValue(snap().date_end)
      };
      applyPatch(getAllDayTimeRange(normaliseTimeValue(snap().date), timezone, all_day_start, all_day_end));
    } else if (timed_window && !isMultiday(timed_window.date, normaliseTimeValue(snap().date))) {
      applyPatch(timed_window);
      timed_window = void 0;
    } else {
      timed_window = void 0;
      const date = normaliseTimeValue(snap().date);
      const duration = normaliseTimeValue(snap().duration);
      const date_end = normaliseTimeValue(snap().date_end);
      const explicit_window = !sameValue(duration, normaliseTimeValue(prev.duration)) || !sameValue(date_end, normaliseTimeValue(prev.date_end));
      if (explicit_window)
        return;
      const dur = clampDuration(default_duration, date);
      applyPatch({
        duration: dur,
        date_end: roundCeil(addMinutes(date, dur))
      });
    }
    on_change?.();
  });
  const handle = {
    subscriptions,
    updateOptions(patch) {
      if (patch.min_duration != null)
        min_duration = patch.min_duration;
      if (patch.max_duration != null)
        max_duration = patch.max_duration;
      if (patch.default_duration != null)
        default_duration = patch.default_duration;
      if (patch.custom_duration_options != null) {
        custom_duration_options = [
          ...new Set((patch.custom_duration_options || []).map((_) => Math.round(+_ || 0)).filter((_) => _ > 0))
        ].sort((a, b) => a - b);
      }
      if (patch.bookable_hours !== void 0)
        bookable_hours = patch.bookable_hours ?? null;
      if (patch.timezone != null)
        timezone = patch.timezone;
      if (patch.all_day_start !== void 0)
        all_day_start = patch.all_day_start;
      if (patch.all_day_end !== void 0)
        all_day_end = patch.all_day_end;
      if (snap().all_day && snap().date) {
        applyPatch(getAllDayTimeRange(normaliseTimeValue(snap().date), timezone, all_day_start, all_day_end));
        on_change?.();
        return;
      }
      if (!snap().all_day) {
        const date = normaliseTimeValue(snap().date);
        const date_end = normaliseTimeValue(snap().date_end);
        const multiday = isMultiday(date, date_end);
        if (!multiday) {
          const current3 = normaliseTimeValue(snap().duration);
          const clamped = clampDuration(current3, date);
          if (clamped !== current3) {
            applyPatch({
              duration: clamped,
              date_end: roundCeil(addMinutes(date, clamped))
            });
            on_change?.();
          }
        }
      }
      if (bookable_hours && !snap().all_day) {
        const date = normaliseTimeValue(snap().date);
        const date_end = normaliseTimeValue(snap().date_end);
        const multiday = isMultiday(date, date_end);
        const aligned = alignToBookableHours(date);
        if (aligned !== date) {
          if (multiday) {
            const aligned_end = alignEndToBookableHours(date_end);
            applyPatch({
              date: aligned,
              date_end: aligned_end,
              duration: differenceInMinutes(aligned_end, aligned)
            });
          } else {
            applyPatch({
              date: aligned,
              date_end: roundCeil(addMinutes(aligned, normaliseTimeValue(snap().duration)))
            });
          }
          on_change?.();
        } else if (multiday) {
          const aligned_end = alignEndToBookableHours(date_end);
          if (aligned_end !== date_end) {
            applyPatch({
              date_end: aligned_end,
              duration: differenceInMinutes(aligned_end, date)
            });
            on_change?.();
          }
        }
      }
    }
  };
  return handle;
}
function getFormTimeSyncHandle(form) {
  return form?._time_sync;
}
function errorMessage2(error) {
  if (typeof error === "string")
    return error;
  if (error instanceof Error)
    return error.message || "";
  const value = error;
  if (typeof value?.error === "string")
    return value.error;
  if (typeof value?.message === "string")
    return value.message;
  if (typeof value?.error?.message === "string")
    return value.error.message;
  return "";
}
function loggableError(error) {
  if (!(error instanceof CallFailed))
    return error;
  return { kind: error.error.kind, status: error.status };
}
async function responseErrorMessage(error) {
  if (error instanceof CallFailed && error.error.kind === "http") {
    const { body: body2, text, status } = error.error;
    const plain = text?.trim() ?? "";
    const readable = plain && !plain.startsWith("<") ? plain : "";
    return errorMessage2(body2) || readable || `${status}`;
  }
  if (!(error instanceof Response))
    return errorMessage2(error);
  const type = (error.headers.get("content-type") || "").toLowerCase();
  const body = await error.clone().text().catch(() => "");
  let message2 = "";
  if (type.includes("json")) {
    try {
      message2 = errorMessage2(JSON.parse(body));
    } catch {
      message2 = "";
    }
  } else if (type.includes("text/plain")) {
    message2 = body.trim();
  }
  return message2 || `${error.status} ${error.statusText}`.trim();
}

// libs/common/src/lib/locale.service.ts
var _service;
function setTranslationService(service) {
  _service = service;
}
function i18nAvailable() {
  return !!_service;
}
function i18n(key, args = {}, plural = 0) {
  if (!_service)
    return key;
  return _service.get(key, args, plural);
}
function removeNesting(value, path = "") {
  let out_object = {};
  for (const key in value) {
    const out_key = path ? [path, key].join(".") : key;
    if (value[key] instanceof Object) {
      out_object = __spreadValues(__spreadValues({}, out_object), removeNesting(value[key], out_key));
    } else {
      out_object[out_key] = `${value[key]}`;
    }
  }
  return out_object;
}
function removeLocalStorageKeysWithSubstring(substring) {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.includes(substring)) {
      localStorage.removeItem(key);
    }
  }
}
var STORE_KEY = "APP.locale";
var LocaleService = class _LocaleService {
  constructor() {
    this._default_locale = "en-AU";
    this._current_locale = this._default_locale;
    this._current_locale_short = this._current_locale.split("-")[0];
    this._max_cache_age = 7 * 24 * 60 * 60 * 1e3;
    this._load_promises = {};
    this._loaded_locales = {};
    this._changes = signal(
      0,
      ...ngDevMode ? [{ debugName: "_changes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._locale_mappings = {};
    this.locale_folder = "assets/locale";
    this.changes = this._changes.asReadonly();
    this._current_locale = localStorage.getItem(`${STORE_KEY}`) || this._default_locale;
    for (const locale of [this._current_locale, this._default_locale]) {
      const cached = this._cachedMappings(locale);
      if (cached)
        this._locale_mappings[locale] = cached;
    }
  }
  /** Resolves when the locales that are loading have finished */
  async loaded() {
    await Promise.allSettled(Object.values(this._load_promises));
  }
  init() {
    this.setLocale(localStorage.getItem(`${STORE_KEY}`) || this._default_locale);
    if (window.debug) {
      window.clearLocaleDataStore = () => {
        removeLocalStorageKeysWithSubstring(STORE_KEY);
        location.reload();
      };
      window.i18n = i18n;
    }
  }
  get(key, args = {}, plural = 0) {
    this.changes();
    let key_value = key;
    let value = key;
    const map = this._locale_mappings[this._current_locale] || {};
    const map_short = this._locale_mappings[this._current_locale_short] || {};
    const map_default = this._locale_mappings[this._default_locale] || {};
    if (plural) {
      key_value = `${key}_${plural}`;
      const any_key_value = `${key}_N`;
      value = // Check for exact plural
      map[key_value] || map_short[key_value] || map_default[key_value] || // Check for catch-all plural
      map[any_key_value] || map_short[any_key_value] || map_default[any_key_value] || // Check for key
      map[key] || map_short[key] || map_default[key] || key;
    } else {
      value = map[key_value] || map_short[key_value] || map_default[key_value] || key;
    }
    for (const id in args) {
      value = value.replace(`{{ ${id} }}`, args[id]).replace(`{{ ${id} }}`, args[id]);
    }
    return value || "";
  }
  get default_locale() {
    return this._default_locale;
  }
  get locale() {
    return this._current_locale;
  }
  getLocaleShort() {
    return this._current_locale_short;
  }
  setLocale(locale) {
    this._current_locale = locale;
    this._current_locale_short = this._current_locale.split("-")[0];
    this._changes.update((value) => value + 1);
    for (const id of [locale, this._default_locale]) {
      if (!this._loaded_locales[id] && !this._load_promises[id]) {
        this._load_promises[id] = this._loadLocale(id);
      }
    }
    localStorage.setItem(`${STORE_KEY}`, locale);
    document.documentElement.lang = locale;
    log2("LOCALE", `Locale set to "${locale}"`);
  }
  /**
   * Load the locale files bundled with the app, without zone overrides.
   * PlaceOS_Service calls this at startup so text shown before the server
   * connects is translated. `init()` loads the overrides later.
   */
  async preload() {
    const ids = /* @__PURE__ */ new Set([this._current_locale, this._default_locale]);
    const pending = [...ids].filter((id) => !this._locale_mappings[id]).map(async (id) => {
      const resp = await fetch(`${this.locale_folder}/${id}.json`);
      if (!resp.ok)
        return;
      const values = removeNesting(await resp.json());
      if (this._locale_mappings[id])
        return;
      this._locale_mappings[id] = values;
      this._changes.update((value) => value + 1);
    });
    await Promise.allSettled(pending);
  }
  async _loadLocale(locale) {
    const cached = this._cachedMappings(locale);
    if (cached && !this._locale_mappings[locale]) {
      this._locale_mappings[locale] = cached;
      this._changes.update((value) => value + 1);
    }
    let locale_data;
    try {
      const resp = await fetch(`${this.locale_folder}/${locale}.json`);
      if (!resp.ok)
        throw resp;
      locale_data = await resp.json();
    } catch (error) {
      delete this._load_promises[locale];
      return console.error(`Failed to load locale file for "${locale}".`, error);
    }
    const base_locale_values = removeNesting(locale_data);
    const override_locale_values = removeNesting(await this._loadOverrides(locale));
    this._locale_mappings[locale] = __spreadValues(__spreadValues({}, base_locale_values), override_locale_values);
    if (!window.debug) {
      const store = {
        cached_at: Date.now(),
        locale,
        mappings: this._locale_mappings[locale]
      };
      localStorage.setItem(`${STORE_KEY}.${locale}`, JSON.stringify(store));
    }
    this._loaded_locales[locale] = true;
    this._changes.update((value) => value + 1);
    delete this._load_promises[locale];
  }
  /**
   * Zone metadata values that replace the locale file values.
   * Returns no values when the request fails, so the locale file still loads.
   */
  async _loadOverrides(locale) {
    if (!this.zone_id)
      return {};
    try {
      const name = `locale_${locale}`;
      const map = await metadata_exports.show({ id: this.zone_id, name }).then(orThrow);
      return map[name]?.details ?? {};
    } catch (error) {
      console.error(`Failed to load locale overrides for "${locale}".`, error);
      return {};
    }
  }
  /** Mappings stored by the last load of the locale, if still usable */
  _cachedMappings(locale) {
    const key = `${STORE_KEY}.${locale}`;
    try {
      const store = JSON.parse(localStorage.getItem(key) || "null");
      if (!store?.cached_at || store.cached_at + this._max_cache_age < Date.now()) {
        localStorage.removeItem(key);
        return null;
      }
      return store.mappings;
    } catch {
      localStorage.removeItem(key);
      return null;
    }
  }
  static {
    this.\u0275fac = function LocaleService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocaleService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LocaleService, factory: _LocaleService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocaleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  millisecondsInMinute,
  millisecondsInHour,
  millisecondsInSecond,
  minutesInMonth,
  minutesInDay,
  constructFrom,
  toDate,
  addDays,
  addHours,
  getDefaultOptions,
  startOfWeek,
  startOfISOWeek,
  getTimezoneOffsetInMilliseconds,
  normalizeDates,
  startOfDay,
  differenceInCalendarDays,
  addMinutes,
  isSameDay,
  isValid,
  getRoundingMethod,
  differenceInMilliseconds,
  differenceInMinutes,
  endOfDay,
  enUS,
  getISOWeek,
  getWeekYear,
  getWeek,
  longFormatters,
  isProtectedDayOfYearToken,
  isProtectedWeekYearToken,
  warnOrThrowProtectedError,
  format,
  getDefaultOptions2,
  startOfMinute,
  roundToNearestMinutes,
  set,
  EncryptionLevel,
  consoleLog,
  registerMockEndpoint,
  mockFetch,
  string,
  literal,
  integer,
  boolean,
  json,
  nullable,
  array,
  record,
  object,
  parameters,
  union,
  parseResponse,
  checkRequest,
  configure,
  operation,
  call,
  splitModuleSlug,
  createRealtime,
  registerSystem,
  mockSystem,
  mockRealtimeEnvironment,
  CallFailed,
  orThrow,
  orThrowPage,
  toZonedTime,
  formatInTimeZone,
  fromZonedTime,
  browserEnvironment,
  createAuthSession,
  AssetCategory,
  Zone,
  asset_categories_exports,
  asset_purchase_orders_exports,
  asset_types_exports,
  assets_exports,
  groups_exports,
  metadata_exports,
  modules_exports,
  settings_exports,
  short_url_exports,
  signage_templates_exports,
  systems_exports,
  users_exports,
  zones_exports,
  setTranslationService,
  i18n,
  LocaleService,
  LOCAL_TIMEZONE,
  localToTimezone,
  zonedDayStart,
  zonedHourStart,
  startOfDayInTimezone,
  endOfDayInTimezone,
  getTimezoneOffsetString,
  getTimezoneOffsetInMinutes,
  getTimeInTimezone,
  sameDayInTimezone,
  formatTimeInTimezone,
  setTimeInTimezone,
  markUserDateChange,
  setAppName,
  appName,
  setDebugLogging,
  log2 as log,
  scoped_log,
  padLength,
  getItemWithKeys,
  toggleListItem,
  cleanObject,
  unique,
  randomInt,
  randomString,
  csvToJson,
  loadTextFileFromInputEvent,
  jsonToCsv,
  downloadFile,
  flatten,
  timePeriodsIntersect,
  predictableRandomInt,
  getInvalidFields,
  removeEmptyFields,
  capitalizeFirstLetter,
  isMobileSafari2 as isMobileSafari,
  calculateDistance,
  parseWebUrl,
  extractTextFromHTML,
  formatDuration2 as formatDuration,
  nextValueFrom,
  firstTruthyValueFrom,
  withTimeout,
  mapWithLimit,
  getAllDayTimeRange,
  getNextBookableTime,
  alignDateToBookableHours,
  isWithinBookableHours,
  guardModelUndefinedWrites,
  onFieldChange,
  getInvalidSignalFields,
  patchSignalModel,
  setupFormTimeSync,
  getFormTimeSyncHandle,
  errorMessage2 as errorMessage,
  loggableError,
  responseErrorMessage
};
//# debugId=385f94c6-b49b-5996-9710-fc0030a8b9a4
//# sourceMappingURL=chunk-D4WGAXOH.js.map
