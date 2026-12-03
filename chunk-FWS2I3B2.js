import {
  numberValue
} from "./chunk-ONDFPZMH.js";
import {
  FLOOR_KINDS,
  LINEAR_KINDS,
  MAP_3D_KINDS,
  clearAnnotations,
  setAnnotation,
  setMapUnit
} from "./chunk-IRVSBOFO.js";

// libs/map-3d/src/lib/detect.ts
var WORDS = {
  label: [
    "label",
    "labels",
    "name",
    "names",
    "text",
    "texts",
    "signage",
    "signages",
    "sigange",
    "signanges",
    "sign",
    "signs",
    "icon",
    "icons",
    "tag",
    "tags",
    "title",
    "titles",
    "words",
    "annotation",
    "annotations",
    "legend",
    "logo"
  ],
  wall: [
    "wall",
    "walls",
    "skeleton",
    "outline",
    "outlines",
    "outliine",
    "boundary",
    "boundry",
    "boundaries",
    "perimeter",
    "structure",
    "column",
    "columns",
    "pillar",
    "pillars",
    "stroke",
    "strokes",
    "core",
    "shell",
    "facade"
  ],
  glass: ["glass", "glazing", "window", "windows"],
  partition: ["partition", "partitions", "divider", "dividers"],
  desk: [
    "desk",
    "desks",
    "table",
    "tables",
    "workstation",
    "workstations",
    "workpoint",
    "workpoints",
    "bench",
    "benches"
  ],
  seat: [
    "chair",
    "chairs",
    "seat",
    "seats",
    "seating",
    "stool",
    "stools",
    "sofa",
    "sofas",
    "couch",
    "couches",
    "lounge",
    "lounges",
    "armchair",
    "armchairs",
    "ottoman",
    "ottomans",
    "booth",
    "booths"
  ],
  furniture: [
    "furniture",
    "furn",
    "storage",
    "cabinet",
    "cabinets",
    "cupboard",
    "cupboards",
    "locker",
    "lockers",
    "shelf",
    "shelves",
    "shelving",
    "joinery",
    "kitchen",
    "kitchenette",
    "counter",
    "counters",
    "plant",
    "plants",
    "planter",
    "planters",
    "rack",
    "racks",
    "appliance",
    "appliances",
    "fixtures",
    "equipment",
    "printer",
    "printers",
    "fridge"
  ]
};
var FLAT_WORDS = [
  "base",
  "background",
  "bg",
  "floor",
  "flooring",
  "blank",
  "blanks",
  "highlight",
  "highlights",
  "higlights",
  "zone",
  "zones",
  "booking",
  "bookings",
  "area",
  "areas",
  "space",
  "spaces",
  "room",
  "rooms",
  "rm",
  "status",
  "shadow",
  "shadows",
  "neighbourhood",
  "neighbourhoods",
  "neighborhood",
  "neighborhoods",
  "carpet",
  "parking",
  "stair",
  "stairs",
  "lift",
  "lifts",
  "elevator",
  "elevators",
  "void",
  "atrium",
  "grass",
  "road",
  "roads"
];
var WORD_PRIORITY = [
  "label",
  "glass",
  "partition",
  "wall",
  "desk",
  "seat",
  "furniture"
];
var WORD_KIND = /* @__PURE__ */ new Map();
for (const word of FLAT_WORDS)
  WORD_KIND.set(word, "flat");
for (const kind of [...WORD_PRIORITY].reverse()) {
  for (const word of WORDS[kind])
    WORD_KIND.set(word, kind);
}
var SPACE_ID = /^area-.+-status$/i;
var FURNITURE_MISSPELT = /^fu[a-z]{3,7}ture$/;
var DESK_LENGTH = 1.6;
var SEAT_SIZE = 0.55;
var FALLBACK_SPAN = 45;
var MAX_CUE_RATIO = 2.5;
var BUILDING_TRIM = 0.01;
var MIN_SPAN = 8;
var MAX_SPAN = 600;
var MIN_OPACITY = 0.5;
var FLOOR_COVERAGE = 0.4;
var LABEL_SPAN = 0.12;
var MARK_SIZE_RANGE = 4;
var BOX_TOLERANCE = 0.1;
var PEN_TOLERANCE = 0.1;
var GENERIC_NAME = /^(layer|group|g)?[\s_-]*[\d_.-]*$/i;
function kindFromName(name) {
  if (!name)
    return null;
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z]+/).filter(Boolean);
  let found = null;
  for (const word of words) {
    const kind = WORD_KIND.get(FURNITURE_MISSPELT.test(word) ? "furniture" : word);
    if (!kind)
      continue;
    if (!found || found === "flat" || kind !== "flat" && WORD_PRIORITY.indexOf(kind) < WORD_PRIORITY.indexOf(found)) {
      found = kind;
    }
  }
  return found;
}
function namesOf(element) {
  return [
    element.getAttribute("id"),
    element.getAttribute("data-name"),
    element.getAttribute("inkscape:label"),
    element.getAttribute("aria-label")
  ].filter((_) => !!_);
}
function median(values) {
  if (!values.length)
    return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}
function overlaps(a, b) {
  return a.bbox[0] < b.bbox[2] && a.bbox[2] > b.bbox[0] && a.bbox[1] < b.bbox[3] && a.bbox[3] > b.bbox[1];
}
function covers(outer, inner) {
  const x = (inner.bbox[0] + inner.bbox[2]) / 2;
  const y = (inner.bbox[1] + inner.bbox[3]) / 2;
  return x > outer.bbox[0] && x < outer.bbox[2] && y > outer.bbox[1] && y < outer.bbox[3];
}
function holds(outer, inner) {
  return inner.bbox[0] >= outer.bbox[0] && inner.bbox[1] >= outer.bbox[1] && inner.bbox[2] <= outer.bbox[2] && inner.bbox[3] <= outer.bbox[3];
}
function sameBox(a, b) {
  const tolerance = Math.min(a.bbox[2] - a.bbox[0], a.bbox[3] - a.bbox[1]) * BOX_TOLERANCE;
  return a.bbox.every((side, i) => Math.abs(side - b.bbox[i]) <= tolerance);
}
function boxArea(shape) {
  return (shape.bbox[2] - shape.bbox[0]) * (shape.bbox[3] - shape.bbox[1]);
}
function spanOf(shape) {
  return Math.max(shape.bbox[2] - shape.bbox[0], shape.bbox[3] - shape.bbox[1]);
}
function detectMap3D(map, options = {}) {
  const { svg, shapes, view_box } = map;
  clearAnnotations(svg);
  const desk_ids = new Set(options.desk_ids || []);
  const space_ids = new Set(options.space_ids || []);
  const area_ids = new Set(options.area_ids || []);
  const map_area = view_box.width * view_box.height;
  const diagonal = Math.hypot(view_box.width, view_box.height);
  const named = /* @__PURE__ */ new Map();
  const flat_names = /* @__PURE__ */ new Set();
  const ownKind = (element) => {
    let kind = named.get(element);
    if (kind !== void 0)
      return kind;
    kind = null;
    const id = element.getAttribute("id") || "";
    if (desk_ids.has(id))
      kind = "desk";
    else if (space_ids.has(id) || SPACE_ID.test(id))
      kind = "space";
    else if (area_ids.has(id))
      kind = "flat";
    else {
      for (const name of namesOf(element)) {
        kind = kindFromName(name);
        if (kind)
          break;
      }
      if (kind === "flat" && element.children.length) {
        flat_names.add(element);
      }
    }
    named.set(element, kind);
    return kind;
  };
  const nameKind = (element) => {
    let found = null;
    let current = element;
    while (current && current !== svg) {
      const kind = ownKind(current);
      if (!found && kind) {
        if (kind !== "flat" || !flat_names.has(current))
          return kind;
        found = kind;
      } else if (found && kind === "label") {
        return kind;
      }
      current = current.parentElement;
    }
    return found;
  };
  const kinds = /* @__PURE__ */ new Map();
  const parts = /* @__PURE__ */ new Set();
  for (const shape of shapes) {
    const named2 = nameKind(shape.element) || "flat";
    let kind = named2;
    const coverage = shape.area / map_area;
    const is_tint = kind !== "label" && kind !== "space";
    if (is_tint && shape.opacity < MIN_OPACITY)
      kind = "flat";
    else if (LINEAR_KINDS.has(kind)) {
      if (shape.has_fill && coverage > FLOOR_COVERAGE)
        kind = "flat";
    } else if (!FLOOR_KINDS.has(kind)) {
      const is_block = shape.polygons.length > 0 && (shape.has_fill || shape.subpaths.every((_) => _.closed));
      if (!is_block || coverage > FLOOR_COVERAGE)
        kind = "flat";
    }
    if (kind !== named2)
      parts.add(shape.element);
    kinds.set(shape.element, kind);
  }
  if (![...kinds.values()].some((kind) => kind === "wall")) {
    for (const shape of wallsByStroke(shapes, diagonal)) {
      if (kinds.get(shape.element) === "flat") {
        kinds.set(shape.element, "wall");
      }
    }
  }
  const raised = [];
  const fillOpacity = (shape) => shape.opacity * (numberValue(map.styles.inherited(shape.element, "fill-opacity", "1")) ?? 1);
  const isOverlay = (shape) => kinds.get(shape.element) === "flat" && !parts.has(shape.element) && shape.has_fill && shape.polygons.length > 0 && !area_ids.has(shape.element.getAttribute("id") || "") && fillOpacity(shape) < 1;
  const label_parents = /* @__PURE__ */ new Map();
  const isMark = (shape) => kinds.get(shape.element) === "flat" && shape.has_fill && shape.opacity >= MIN_OPACITY && spanOf(shape) < diagonal * LABEL_SPAN && !area_ids.has(shape.element.getAttribute("id") || "");
  for (const shape of shapes) {
    const kind = kinds.get(shape.element);
    if (kind && !FLOOR_KINDS.has(kind)) {
      if (!LINEAR_KINDS.has(kind))
        raised.push(shape);
      continue;
    }
    const size = boxArea(shape);
    if (isOverlay(shape) && raised.some((other) => size > boxArea(other) && covers(shape, other))) {
      kinds.set(shape.element, "space");
      continue;
    }
    if (!isMark(shape))
      continue;
    if (raised.some((other) => covers(other, shape) && size <= boxArea(other))) {
      kinds.set(shape.element, "label");
      const parent = shape.element.parentElement;
      label_parents.set(parent, Math.max(label_parents.get(parent) || 0, size));
    }
  }
  for (const shape of shapes) {
    const largest = label_parents.get(shape.element.parentElement);
    if (largest && isMark(shape) && boxArea(shape) <= largest * MARK_SIZE_RANGE) {
      kinds.set(shape.element, "label");
    }
  }
  const desks = raised.filter((shape) => kinds.get(shape.element) === "desk");
  const seat_parents = /* @__PURE__ */ new Map();
  for (const shape of shapes) {
    if (!isMark(shape))
      continue;
    const size = boxArea(shape);
    if (desks.some((desk) => overlaps(shape, desk) && size <= boxArea(desk)) && !raised.some((other) => covers(other, shape))) {
      kinds.set(shape.element, "seat");
      const parent = shape.element.parentElement;
      seat_parents.set(parent, Math.max(seat_parents.get(parent) || 0, size));
    }
  }
  seat_parents.delete(svg);
  for (const shape of shapes) {
    const largest = seat_parents.get(shape.element.parentElement);
    if (largest && isMark(shape) && boxArea(shape) <= largest * MARK_SIZE_RANGE) {
      kinds.set(shape.element, "seat");
    }
  }
  const fillOf = (shape) => map.styles.inherited(shape.element, "fill", "black");
  const label_fills = /* @__PURE__ */ new Set();
  for (const shape of shapes) {
    if (kinds.get(shape.element) === "label" && shape.has_fill && fillOpacity(shape) >= MIN_OPACITY) {
      label_fills.add(fillOf(shape));
    }
  }
  const unnamed_groups = /* @__PURE__ */ new Map();
  for (const shape of shapes) {
    const group = shape.element.parentElement;
    if (!group || group === svg || nameKind(group) || !namesOf(group).every((name) => GENERIC_NAME.test(name))) {
      continue;
    }
    const members = unnamed_groups.get(group);
    if (members)
      members.push(shape);
    else
      unnamed_groups.set(group, [shape]);
  }
  for (const members of unnamed_groups.values()) {
    const is_text = members.every((shape) => kinds.get(shape.element) === "label" || isMark(shape) && !shape.has_stroke && label_fills.has(fillOf(shape)));
    if (!is_text)
      continue;
    for (const shape of members)
      kinds.set(shape.element, "label");
  }
  const labels = shapes.filter((shape) => kinds.get(shape.element) === "label");
  const backdrops = labels.filter((shape) => shape.has_fill && shape.polygons.length > 0 && fillOpacity(shape) < MIN_OPACITY && labels.some((other) => other.has_fill && fillOpacity(other) >= MIN_OPACITY && boxArea(other) < boxArea(shape) && covers(shape, other)));
  for (const shape of labels) {
    const is_frame = !shape.has_fill && shape.has_stroke;
    if (backdrops.includes(shape) || is_frame && backdrops.some((backdrop) => sameBox(backdrop, shape))) {
      kinds.set(shape.element, "flat");
    }
  }
  const filled_labels = labels.filter((shape) => kinds.get(shape.element) === "label" && shape.has_fill && fillOpacity(shape) >= MIN_OPACITY);
  const penOf = (shape) => map.styles.inherited(shape.element, "stroke", "");
  const wall_pens = shapes.filter((shape) => kinds.get(shape.element) === "wall" && shape.has_stroke);
  const samePen = (a, b) => penOf(a) === penOf(b) && Math.abs(a.stroke_width - b.stroke_width) <= Math.max(a.stroke_width, b.stroke_width) * PEN_TOLERANCE;
  for (const shape of labels) {
    if (kinds.get(shape.element) !== "label" || shape.has_fill || !shape.has_stroke || filled_labels.some((label) => holds(label, shape)) || !wall_pens.some((wall) => samePen(wall, shape))) {
      continue;
    }
    kinds.set(shape.element, "wall");
  }
  for (const text of Array.from(svg.querySelectorAll("text"))) {
    kinds.set(text, "label");
  }
  const { unit, unit_source } = estimateUnit(map, kinds, desk_ids);
  setMapUnit(svg, unit);
  const tally = /* @__PURE__ */ new Map();
  for (const [element, kind] of kinds) {
    let current = element;
    while (current && current !== svg) {
      let counts2 = tally.get(current);
      if (!counts2)
        tally.set(current, counts2 = /* @__PURE__ */ new Map());
      counts2.set(kind, (counts2.get(kind) || 0) + 1);
      current = current.parentElement;
    }
  }
  const heights = options.heights || {};
  const annotate = (element, inherited) => {
    const own = kinds.get(element);
    if (own) {
      if (own !== inherited) {
        setAnnotation(element, { kind: own, height: heights[own] });
      }
      return;
    }
    const counts2 = tally.get(element);
    if (!counts2)
      return;
    let major = inherited;
    let total = 0;
    for (const [kind, count] of counts2) {
      total += count;
      if (count > (counts2.get(major) || 0))
        major = kind;
    }
    if ((counts2.get(major) || 0) * 2 <= total)
      major = inherited;
    if (major !== inherited) {
      setAnnotation(element, { kind: major, height: heights[major] });
    }
    for (const child of Array.from(element.children)) {
      annotate(child, major);
    }
  };
  for (const child of Array.from(svg.children))
    annotate(child, "flat");
  const counts = Object.fromEntries(MAP_3D_KINDS.map((kind) => [kind, 0]));
  for (const kind of kinds.values())
    counts[kind]++;
  return { unit, unit_source, counts };
}
function wallsByStroke(shapes, diagonal) {
  const lines = shapes.filter((shape) => !shape.has_fill && shape.has_stroke && shape.opacity >= MIN_OPACITY && shape.length > diagonal * 0.01);
  if (lines.length < 4)
    return [];
  const widths = [];
  for (const line of lines) {
    const weight = Math.max(1, Math.round(line.length / (diagonal * 0.01)));
    for (let i = 0; i < Math.min(weight, 200); i++) {
      widths.push(line.stroke_width);
    }
  }
  const typical = median(widths);
  const widest = Math.max(...lines.map((_) => _.stroke_width));
  if (!(widest >= typical * 1.5))
    return [];
  const threshold = Math.max(typical * 1.5, widest * 0.5);
  return lines.filter((line) => line.stroke_width >= threshold);
}
function estimateUnit(map, kinds, desk_ids) {
  const { svg, shapes, view_box } = map;
  const span = Math.max(view_box.width, view_box.height);
  const clamp = (unit) => Math.max(span / MAX_SPAN, Math.min(span / MIN_SPAN, unit));
  const by_kind = (kind) => shapes.filter((shape) => kinds.get(shape.element) === kind);
  const building = buildingSpan(shapes.filter((shape) => LINEAR_KINDS.has(kinds.get(shape.element) || "flat"))) || span;
  const desk_spans = /* @__PURE__ */ new Map();
  for (const shape of by_kind("desk")) {
    let owner = shape.element;
    let current = shape.element;
    while (current && current !== svg) {
      const id = current.getAttribute("id") || "";
      if (desk_ids.has(id) || /^(desk|table)[-_.]/i.test(id)) {
        owner = current;
        break;
      }
      current = current.parentElement;
    }
    const box = desk_spans.get(owner);
    if (!box)
      desk_spans.set(owner, [...shape.bbox]);
    else {
      box[0] = Math.min(box[0], shape.bbox[0]);
      box[1] = Math.min(box[1], shape.bbox[1]);
      box[2] = Math.max(box[2], shape.bbox[2]);
      box[3] = Math.max(box[3], shape.bbox[3]);
    }
  }
  const fallback = building / FALLBACK_SPAN;
  const blend = (cue) => clamp(Math.max(fallback / MAX_CUE_RATIO, Math.min(fallback * MAX_CUE_RATIO, Math.sqrt(cue * fallback))));
  const seats = by_kind("seat").map(spanOf);
  if (seats.length >= 4) {
    return { unit: blend(median(seats) / SEAT_SIZE), unit_source: "seats" };
  }
  const desk_lengths = [...desk_spans.values()].map((box) => Math.max(box[2] - box[0], box[3] - box[1]));
  if (desk_lengths.length >= 3) {
    return {
      unit: blend(median(desk_lengths) / DESK_LENGTH),
      unit_source: "desks"
    };
  }
  return { unit: clamp(fallback), unit_source: "size" };
}
function buildingSpan(walls) {
  const xs = [];
  const ys = [];
  let total = 0;
  for (const wall of walls) {
    for (const { points, closed } of wall.subpaths) {
      const count = closed ? points.length : points.length - 1;
      for (let i = 0; i < count; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];
        const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (!length)
          continue;
        xs.push([(a[0] + b[0]) / 2, length]);
        ys.push([(a[1] + b[1]) / 2, length]);
        total += length;
      }
    }
  }
  if (!total)
    return 0;
  const extent = (values) => {
    values.sort((a, b) => a[0] - b[0]);
    const trim = total * BUILDING_TRIM;
    let low = values[0][0];
    let high = values[values.length - 1][0];
    let sum = 0;
    for (const [position, length] of values) {
      sum += length;
      if (sum >= trim) {
        low = position;
        break;
      }
    }
    sum = 0;
    for (let i = values.length - 1; i >= 0; i--) {
      sum += values[i][1];
      if (sum >= trim) {
        high = values[i][0];
        break;
      }
    }
    return high - low;
  };
  return Math.max(extent(xs), extent(ys));
}

export {
  detectMap3D
};
//# debugId=495fea52-c906-55a5-b057-8824ec753184
//# sourceMappingURL=chunk-FWS2I3B2.js.map
