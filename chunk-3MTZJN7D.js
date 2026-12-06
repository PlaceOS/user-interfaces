import {
  i18n,
  metadata_exports,
  orThrow
} from "./chunk-IGONIOV7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/wayfinding/src/lib/geo.ts
var EARTH_M = 63710088e-1;
var RAD = Math.PI / 180;
function parseLatLng(text) {
  const parts = (text || "").split(",");
  if (parts.length !== 2)
    return null;
  const [lat, lng] = parts.map((part) => part.trim() ? Number(part) : NaN);
  if (!Number.isFinite(lat) || !Number.isFinite(lng))
    return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180)
    return null;
  if (lat === 0 && lng === 0)
    return null;
  return { lat, lng };
}
function mapToGeo(position, size, placement) {
  const right = (position.x - 0.5) * size.width_m;
  const up = (0.5 - position.y) * size.height_m;
  const turn = placement.bearing * RAD;
  const east = right * Math.cos(turn) + up * Math.sin(turn);
  const north = up * Math.cos(turn) - right * Math.sin(turn);
  return {
    lat: placement.lat + north / EARTH_M / RAD,
    lng: placement.lng + east / (EARTH_M * Math.cos(placement.lat * RAD)) / RAD
  };
}
function mapCorners(size, placement) {
  const corner = (x, y) => mapToGeo({ x, y }, size, placement);
  return [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)];
}
function geoDistance(a, b) {
  const d_lat = (b.lat - a.lat) * RAD;
  const d_lng = (b.lng - a.lng) * RAD;
  const h = Math.sin(d_lat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(d_lng / 2) ** 2;
  return 2 * EARTH_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

// libs/wayfinding/src/lib/types.ts
var WAYFINDING_METADATA = "wayfinding";
var WAYFINDING_VERSION = 1;
var MAX_GRID_SIDE = 1024;
var MAX_POINTS = 256;
var MAX_NAME_LENGTH = 64;
var SNAP_M = 5;
var POINT_KINDS = ["exit", "fire-exit", "lift", "stairs"];
var CONNECTOR_KINDS = /* @__PURE__ */ new Set([
  "lift",
  "stairs"
]);
function isPointKind(value) {
  return POINT_KINDS.includes(value);
}
function finite(value, min, max) {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max ? value : null;
}
function parsePlacement(value) {
  if (!value || typeof value !== "object")
    return null;
  const item = value;
  const lat = finite(item["lat"], -90, 90);
  const lng = finite(item["lng"], -180, 180);
  const bearing = finite(item["bearing"] ?? 0, -360, 360);
  if (lat === null || lng === null || bearing === null)
    return null;
  return { lat, lng, bearing };
}
function parsePoint(value) {
  if (!value || typeof value !== "object")
    return null;
  const item = value;
  const x = finite(item["x"], 0, 1);
  const y = finite(item["y"], 0, 1);
  const { kind, id, name } = item;
  if (x === null || y === null || !isPointKind(kind) || typeof id !== "string" || typeof name !== "string") {
    return null;
  }
  return {
    id: id.slice(0, MAX_NAME_LENGTH),
    kind,
    name: name.trim().slice(0, MAX_NAME_LENGTH),
    x,
    y
  };
}
function parseLevelNavData(value) {
  if (!value || typeof value !== "object")
    return null;
  const data = value;
  if (data["version"] !== WAYFINDING_VERSION)
    return null;
  const cols = finite(data["cols"], 1, MAX_GRID_SIDE);
  const rows = finite(data["rows"], 1, MAX_GRID_SIDE);
  const width_m = finite(data["width_m"], 0.01, 1e5);
  const height_m = finite(data["height_m"], 0.01, 1e5);
  const floor = finite(data["floor"], -1e3, 1e3);
  if (cols === null || rows === null || width_m === null || height_m === null || floor === null || !Number.isInteger(cols) || !Number.isInteger(rows) || typeof data["cells"] !== "string") {
    return null;
  }
  const geo = parsePlacement(data["geo"]);
  const points = Array.isArray(data["points"]) ? data["points"].slice(0, MAX_POINTS).map(parsePoint).filter((point) => !!point) : [];
  return __spreadValues(__spreadValues({
    version: WAYFINDING_VERSION,
    floor: Math.round(floor),
    width_m,
    height_m,
    cols,
    rows,
    cells: data["cells"],
    points
  }, typeof data["map_id"] === "string" ? { map_id: data["map_id"] } : {}), geo ? { geo } : {});
}

// libs/wayfinding/src/lib/grid.ts
var ORTHOGONAL = 2;
var DIAGONAL = 3;
var MAX_CLEARANCE = 65535;
var COMFORT_M = 0.6;
var WALL_PENALTY = 2;
function encodeCells(walkable) {
  const runs = [];
  let value = 0;
  let length = 0;
  for (let i = 0; i < walkable.length; i++) {
    const cell = walkable[i] ? 1 : 0;
    if (cell === value) {
      length++;
      continue;
    }
    runs.push(length.toString(36));
    value = cell;
    length = 1;
  }
  runs.push(length.toString(36));
  return runs.join(".");
}
function decodeCells(text, count) {
  const cells = new Uint8Array(count);
  const runs = text.split(".");
  if (runs.length > count + 1)
    return null;
  let offset = 0;
  let value = 0;
  for (const run of runs) {
    const length = parseInt(run, 36);
    if (!Number.isInteger(length) || length < 0)
      return null;
    if (offset + length > count)
      return null;
    if (value)
      cells.fill(1, offset, offset + length);
    offset += length;
    value = 1 - value;
  }
  return offset === count ? cells : null;
}
var NavGrid = class _NavGrid {
  constructor(cols, rows, width_m, height_m, walkable) {
    this.cols = cols;
    this.rows = rows;
    this.width_m = width_m;
    this.height_m = height_m;
    this.walkable = walkable;
    this._clearance = null;
    this._walk_cost = null;
    this._main_area = null;
    if (!(cols > 0 && rows > 0) || cols > MAX_GRID_SIDE || rows > MAX_GRID_SIDE || walkable.length !== cols * rows || !(width_m > 0 && height_m > 0)) {
      throw new Error("Wayfinding grid size is out of bounds");
    }
    this.cell_w = width_m / cols;
    this.cell_h = height_m / rows;
  }
  /** Grid of saved data, or `null` when its cells do not decode */
  static fromData(data) {
    const cells = decodeCells(data.cells, data.cols * data.rows);
    if (!cells)
      return null;
    return new _NavGrid(data.cols, data.rows, data.width_m, data.height_m, cells);
  }
  get size() {
    return this.cols * this.rows;
  }
  /** Index of the cell that holds a map position, clamped to the grid */
  cellAt(position) {
    const col = Math.min(this.cols - 1, Math.max(0, Math.floor(position.x * this.cols)));
    const row = Math.min(this.rows - 1, Math.max(0, Math.floor(position.y * this.rows)));
    return row * this.cols + col;
  }
  /** Map position of the centre of a cell */
  centre(cell) {
    return {
      x: (cell % this.cols + 0.5) / this.cols,
      y: (Math.floor(cell / this.cols) + 0.5) / this.rows
    };
  }
  /** Distance in metres between two map positions */
  metres(a, b) {
    return Math.hypot((a.x - b.x) * this.width_m, (a.y - b.y) * this.height_m);
  }
  /**
   * Distance from each cell to the nearest blocked cell or grid edge, in
   * half cells. Blocked cells are 0. Worked out once, on first use.
   */
  clearance() {
    if (!this._clearance)
      this._clearance = this._chamfer(true);
    return this._clearance;
  }
  /**
   * Chamfer distance from each cell to the nearest blocked cell, in half
   * cells. With `edge_blocked`, outside the grid counts as blocked.
   */
  _chamfer(edge_blocked) {
    const { cols, rows, walkable } = this;
    const out = new Uint16Array(this.size);
    for (let i = 0; i < out.length; i++) {
      out[i] = walkable[i] ? MAX_CLEARANCE : 0;
    }
    const edge = (col, row) => col < 0 || row < 0 || col >= cols || row >= rows;
    const relax = (i, col, row, cost) => {
      if (!edge_blocked && edge(col, row))
        return;
      const value = edge(col, row) ? 0 : out[row * cols + col];
      if (value + cost < out[i])
        out[i] = value + cost;
    };
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        if (!out[i])
          continue;
        relax(i, col - 1, row, ORTHOGONAL);
        relax(i, col, row - 1, ORTHOGONAL);
        relax(i, col - 1, row - 1, DIAGONAL);
        relax(i, col + 1, row - 1, DIAGONAL);
      }
    }
    for (let row = rows - 1; row >= 0; row--) {
      for (let col = cols - 1; col >= 0; col--) {
        const i = row * cols + col;
        if (!out[i])
          continue;
        relax(i, col + 1, row, ORTHOGONAL);
        relax(i, col, row + 1, ORTHOGONAL);
        relax(i, col + 1, row + 1, DIAGONAL);
        relax(i, col - 1, row + 1, DIAGONAL);
      }
    }
    return out;
  }
  /**
   * Cost of each metre walked into each cell: 1 in the open, up to
   * `1 + WALL_PENALTY` beside a wall. Worked out once, on first use.
   */
  walkCost() {
    if (this._walk_cost)
      return this._walk_cost;
    const clearance = this.clearance();
    const unit = Math.min(this.cell_w, this.cell_h) / ORTHOGONAL;
    const out = new Float32Array(this.size);
    for (let i = 0; i < out.length; i++) {
      const clear_m = clearance[i] * unit;
      out[i] = clear_m >= COMFORT_M ? 1 : 1 + WALL_PENALTY * (1 - clear_m / COMFORT_M);
    }
    this._walk_cost = out;
    return out;
  }
  /** Clearance of a cell in metres */
  clearanceMetres(cell) {
    return this.clearance()[cell] / ORTHOGONAL * Math.min(this.cell_w, this.cell_h);
  }
  /**
   * The walkable cell nearest a position, searched in square rings out to
   * `max_m` metres. Answers -1 when there is none that close.
   */
  nearestWalkable(position, max_m = SNAP_M) {
    const start = this.cellAt(position);
    if (this.walkable[start])
      return start;
    const col0 = start % this.cols;
    const row0 = Math.floor(start / this.cols);
    const max_ring = Math.min(Math.max(this.cols, this.rows), Math.ceil(max_m / Math.min(this.cell_w, this.cell_h)));
    let best = -1;
    let best_m = Infinity;
    for (let ring = 1; ring <= max_ring; ring++) {
      const ring_m = (ring - 1) * Math.min(this.cell_w, this.cell_h);
      if (best >= 0 && ring_m > best_m)
        break;
      for (let row = row0 - ring; row <= row0 + ring; row++) {
        if (row < 0 || row >= this.rows)
          continue;
        const step = row === row0 - ring || row === row0 + ring ? 1 : ring * 2;
        for (let col = col0 - ring; col <= col0 + ring; col += step) {
          if (col < 0 || col >= this.cols)
            continue;
          const cell = row * this.cols + col;
          if (!this.walkable[cell])
            continue;
          const distance = this.metres(position, this.centre(cell));
          if (distance < best_m && distance <= max_m) {
            best = cell;
            best_m = distance;
          }
        }
      }
    }
    return best;
  }
  /** Set cells in a circle around a position, for painting corrections */
  paint(position, radius_m, walkable) {
    const col0 = position.x * this.cols;
    const row0 = position.y * this.rows;
    const rx = radius_m / this.cell_w;
    const ry = radius_m / this.cell_h;
    const value = walkable ? 1 : 0;
    for (let row = Math.max(0, Math.floor(row0 - ry)); row <= Math.min(this.rows - 1, Math.floor(row0 + ry)); row++) {
      for (let col = Math.max(0, Math.floor(col0 - rx)); col <= Math.min(this.cols - 1, Math.floor(col0 + rx)); col++) {
        const dx = (col + 0.5 - col0) / rx;
        const dy = (row + 0.5 - row0) / ry;
        if (dx * dx + dy * dy <= 1) {
          this.walkable[row * this.cols + col] = value;
        }
      }
    }
    this._clearCaches();
  }
  /**
   * Block the open area around a position, such as the outside of a
   * building. The area is every place a circle `gap_m` wide can reach
   * from the position, so it does not go through doors or other narrower
   * gaps. Map edges count as open, as the outside often runs off the map.
   * Answers the number of cells blocked, 0 when the position has less room
   * than `gap_m`.
   */
  blockArea(position, gap_m = 2) {
    const { cols, rows, size, walkable } = this;
    const start = this.cellAt(position);
    const clearance = this._chamfer(false);
    const needed = Math.ceil(gap_m / Math.min(this.cell_w, this.cell_h)) + 1;
    if (!walkable[start] || clearance[start] < needed)
      return 0;
    const next = new Int32Array(4);
    const sides = new Int32Array(4);
    const region = new Uint8Array(size);
    const queue = new Int32Array(size);
    let head = 0;
    let tail = 0;
    region[start] = 1;
    queue[tail++] = start;
    while (head < tail) {
      const cell = queue[head++];
      this._sides(cell, next);
      for (const other of next) {
        if (other < 0 || region[other] || clearance[other] < needed) {
          continue;
        }
        region[other] = 1;
        queue[tail++] = other;
      }
    }
    const chamfer_error = DIAGONAL / (ORTHOGONAL * Math.SQRT2);
    const root = new Int32Array(size);
    for (let i = 0; i < tail; i++)
      root[queue[i]] = queue[i];
    head = 0;
    while (head < tail) {
      const cell = queue[head++];
      const centre = root[cell];
      const radius = clearance[centre] / chamfer_error - 1;
      const centre_col = centre % cols;
      const centre_row = (centre - centre_col) / cols;
      const col = cell % cols;
      const row = (cell - col) / cols;
      for (let dy = -1; dy <= 1; dy++) {
        const r = row + dy;
        if (r < 0 || r >= rows)
          continue;
        for (let dx = -1; dx <= 1; dx++) {
          const c = col + dx;
          if (c < 0 || c >= cols)
            continue;
          const other = r * cols + c;
          if (region[other] || !walkable[other])
            continue;
          const x = (c - centre_col) * ORTHOGONAL;
          const y = (r - centre_row) * ORTHOGONAL;
          if (x * x + y * y >= radius * radius)
            continue;
          region[other] = 1;
          root[other] = centre;
          queue[tail++] = other;
        }
      }
    }
    const open = (cell) => walkable[cell] && !region[cell];
    const grown = tail;
    for (let i = 0; i < grown; i++) {
      const cell = queue[i];
      this._sides(cell, next);
      for (const speck of next) {
        if (speck < 0 || !open(speck))
          continue;
        this._sides(speck, sides);
        if (sides.some((side) => side >= 0 && open(side)))
          continue;
        region[speck] = 1;
        queue[tail++] = speck;
      }
    }
    for (let i = 0; i < tail; i++)
      walkable[queue[i]] = 0;
    this._clearCaches();
    return tail;
  }
  /**
   * 1 for each cell of the largest joined walkable area, 0 for the others.
   * Places outside it, such as a closed room or the steps of stairs drawn
   * as lines, cannot be reached from most of the level. Worked out once,
   * on first use.
   */
  mainArea() {
    if (this._main_area)
      return this._main_area;
    const { size, walkable } = this;
    const label = new Int32Array(size);
    const queue = new Int32Array(size);
    const sides = new Int32Array(4);
    let best_label = 0;
    let best_size = 0;
    let next_label = 0;
    for (let first = 0; first < size; first++) {
      if (!walkable[first] || label[first])
        continue;
      next_label++;
      let head = 0;
      let tail = 0;
      label[first] = next_label;
      queue[tail++] = first;
      while (head < tail) {
        this._sides(queue[head++], sides);
        for (const other of sides) {
          if (other < 0 || !walkable[other] || label[other])
            continue;
          label[other] = next_label;
          queue[tail++] = other;
        }
      }
      if (tail > best_size) {
        best_size = tail;
        best_label = next_label;
      }
    }
    const out = new Uint8Array(size);
    for (let i = 0; i < size; i++)
      out[i] = label[i] === best_label ? 1 : 0;
    this._main_area = out;
    return out;
  }
  /**
   * True when a position, snapped to the grid as routes snap it, is in
   * the largest joined walkable area.
   */
  inMainArea(position, snap_m = SNAP_M) {
    const cell = this.nearestWalkable(position, snap_m);
    return cell >= 0 && this.mainArea()[cell] === 1;
  }
  _clearCaches() {
    this._clearance = null;
    this._walk_cost = null;
    this._main_area = null;
  }
  /** Write the 4 cells beside a cell to `out`, -1 where off the map */
  _sides(cell, out) {
    const { cols, size } = this;
    const col = cell % cols;
    out[0] = col > 0 ? cell - 1 : -1;
    out[1] = col < cols - 1 ? cell + 1 : -1;
    out[2] = cell >= cols ? cell - cols : -1;
    out[3] = cell < size - cols ? cell + cols : -1;
    return out;
  }
  /** Data to save, with the given points and floor */
  toData(floor, points) {
    return {
      version: WAYFINDING_VERSION,
      floor,
      width_m: this.width_m,
      height_m: this.height_m,
      cols: this.cols,
      rows: this.rows,
      cells: encodeCells(this.walkable),
      points
    };
  }
};

// libs/wayfinding/src/lib/path.ts
var CellHeap = class {
  constructor() {
    this._cells = new Int32Array(1024);
    this._costs = new Float64Array(1024);
    this.size = 0;
  }
  push(cell, cost) {
    if (this.size === this._cells.length) {
      const cells2 = new Int32Array(this.size * 2);
      const costs2 = new Float64Array(this.size * 2);
      cells2.set(this._cells);
      costs2.set(this._costs);
      this._cells = cells2;
      this._costs = costs2;
    }
    const cells = this._cells;
    const costs = this._costs;
    let i = this.size++;
    while (i > 0) {
      const parent = i - 1 >> 1;
      if (costs[parent] <= cost)
        break;
      cells[i] = cells[parent];
      costs[i] = costs[parent];
      i = parent;
    }
    cells[i] = cell;
    costs[i] = cost;
  }
  /** Remove and answer the cell with the lowest cost */
  pop() {
    const cells = this._cells;
    const costs = this._costs;
    const top = cells[0];
    const size = --this.size;
    if (!size)
      return top;
    const last_cell = cells[size];
    const last_cost = costs[size];
    let i = 0;
    while (true) {
      const left = i * 2 + 1;
      if (left >= size)
        break;
      const right = left + 1;
      const child = right < size && costs[right] < costs[left] ? right : left;
      if (costs[child] >= last_cost)
        break;
      cells[i] = cells[child];
      costs[i] = costs[child];
      i = child;
    }
    cells[i] = last_cell;
    costs[i] = last_cost;
    return top;
  }
};
function searchGrid(grid, start, options = {}) {
  const { cols, rows, walkable, cell_w, cell_h } = grid;
  const size = grid.size;
  const cost = new Float64Array(size).fill(Infinity);
  const from = new Int32Array(size).fill(-1);
  const done = new Uint8Array(size);
  const walk_cost = options.by_distance ? null : grid.walkCost();
  const diagonal_m = Math.hypot(cell_w, cell_h);
  const { goal } = options;
  const targets = new Set(options.targets || []);
  let remaining = targets.size;
  const goal_col = goal !== void 0 ? goal % cols : 0;
  const goal_row = goal !== void 0 ? Math.floor(goal / cols) : 0;
  const heuristic = (cell) => {
    if (goal === void 0)
      return 0;
    const col = cell % cols;
    const row = (cell - col) / cols;
    return Math.hypot((col - goal_col) * cell_w, (row - goal_row) * cell_h);
  };
  if (start < 0 || start >= size || !walkable[start])
    return { cost, from };
  const heap = new CellHeap();
  cost[start] = 0;
  heap.push(start, heuristic(start));
  let budget = size * 8 + 1;
  while (heap.size && budget-- > 0) {
    const cell = heap.pop();
    if (done[cell])
      continue;
    done[cell] = 1;
    if (cell === goal)
      break;
    if (remaining && targets.has(cell) && --remaining <= 0)
      break;
    const col = cell % cols;
    const row = (cell - col) / cols;
    for (let dy = -1; dy <= 1; dy++) {
      const r = row + dy;
      if (r < 0 || r >= rows)
        continue;
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy)
          continue;
        const c = col + dx;
        if (c < 0 || c >= cols)
          continue;
        const next = r * cols + c;
        if (!walkable[next] || done[next])
          continue;
        if (dx && dy) {
          if (!walkable[row * cols + c] || !walkable[r * cols + col])
            continue;
        }
        const step = dx && dy ? diagonal_m : dx ? cell_w : cell_h;
        const next_cost = cost[cell] + step * (walk_cost ? walk_cost[next] : 1);
        if (next_cost < cost[next]) {
          cost[next] = next_cost;
          from[next] = cell;
          heap.push(next, next_cost + heuristic(next));
        }
      }
    }
  }
  return { cost, from };
}
function cellsTo(search, cell) {
  if (!Number.isFinite(search.cost[cell]))
    return [];
  const cells = [];
  for (let current = cell; current >= 0 && cells.length <= search.from.length; current = search.from[current]) {
    cells.push(current);
  }
  return cells.reverse();
}
function lineOfSight(grid, a, b, min_clearance) {
  const { cols, rows } = grid;
  const clearance = grid.clearance();
  const open = (col2, row2) => col2 >= 0 && col2 < cols && row2 >= 0 && row2 < rows && clearance[row2 * cols + col2] >= min_clearance;
  const x = a.x * cols;
  const y = a.y * rows;
  const dx = b.x * cols - x;
  const dy = b.y * rows - y;
  let col = Math.min(cols - 1, Math.floor(x));
  let row = Math.min(rows - 1, Math.floor(y));
  const end_col = Math.min(cols - 1, Math.floor(x + dx));
  const end_row = Math.min(rows - 1, Math.floor(y + dy));
  const step_col = Math.sign(dx);
  const step_row = Math.sign(dy);
  const t_col = step_col ? 1 / Math.abs(dx) : Infinity;
  const t_row = step_row ? 1 / Math.abs(dy) : Infinity;
  let next_col = step_col ? (step_col > 0 ? col + 1 - x : x - col) * t_col : Infinity;
  let next_row = step_row ? (step_row > 0 ? row + 1 - y : y - row) * t_row : Infinity;
  if (!open(col, row))
    return false;
  let moves = Math.abs(end_col - col) + Math.abs(end_row - row);
  while (moves > 0) {
    if (Math.abs(next_col - next_row) < 1e-9 && moves > 1) {
      if (!open(col + step_col, row) || !open(col, row + step_row)) {
        return false;
      }
      col += step_col;
      row += step_row;
      next_col += t_col;
      next_row += t_row;
      moves -= 2;
    } else if (next_col < next_row) {
      col += step_col;
      next_col += t_col;
      moves--;
    } else {
      row += step_row;
      next_row += t_row;
      moves--;
    }
    if (!open(col, row))
      return false;
  }
  return true;
}
function smoothPath(grid, cells) {
  if (!cells.length)
    return [];
  const clearance = grid.clearance();
  const comfort = Math.ceil(COMFORT_M / Math.min(grid.cell_w, grid.cell_h) * 2);
  const points = cells.map((cell) => grid.centre(cell));
  const out = [points[0]];
  let anchor = 0;
  while (anchor < points.length - 1) {
    let next = anchor + 1;
    let lowest = Math.min(clearance[cells[anchor]], clearance[cells[next]]);
    for (let j = anchor + 2; j < points.length; j++) {
      const room = Math.min(lowest, clearance[cells[j]]);
      if (!lineOfSight(grid, points[anchor], points[j], Math.min(comfort, room))) {
        break;
      }
      lowest = room;
      next = j;
    }
    out.push(points[next]);
    anchor = next;
  }
  return out;
}
function pathLength(grid, points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += grid.metres(points[i - 1], points[i]);
  }
  return total;
}
function findPath(grid, start, end, by_distance = false) {
  const from = grid.nearestWalkable(start);
  const to = grid.nearestWalkable(end);
  if (from < 0 || to < 0)
    return null;
  const search = searchGrid(grid, from, { goal: to, by_distance });
  const cells = cellsTo(search, to);
  if (!cells.length)
    return null;
  const points = smoothPath(grid, cells);
  if (points.length === 1)
    points.push(points[0]);
  if (from === grid.cellAt(start) && lineOfSight(grid, start, points[1], 1)) {
    points[0] = start;
  } else {
    points.unshift(start);
  }
  const last = points.length - 1;
  if (to === grid.cellAt(end) && lineOfSight(grid, points[last - 1], end, 1)) {
    points[last] = end;
  } else {
    points.push(end);
  }
  return points;
}

// libs/wayfinding/src/lib/route.ts
var STAIRS_FLOOR_COST = 10;
var LIFT_WAIT_COST = 25;
var LIFT_FLOOR_COST = 2;
var LEVEL_STRIDE = MAX_GRID_SIDE * MAX_GRID_SIDE;
var MAX_LEVELS = Math.floor(2 ** 31 / LEVEL_STRIDE) - 1;
function cellMetres(grid, cell) {
  const col = cell % grid.cols;
  const row = (cell - col) / grid.cols;
  return [(col + 0.5) * grid.cell_w, (row + 0.5) * grid.cell_h];
}
function estimate(level, cell) {
  const { cols, cell_w, cell_h } = level.grid;
  const col = cell % cols;
  const x = (col + 0.5) * cell_w;
  const y = ((cell - col) / cols + 0.5) * cell_h;
  let best = Infinity;
  const goals = level.goal_xy;
  for (let i = 0; i < goals.length; i += 2) {
    const d = Math.sqrt((goals[i] - x) ** 2 + (goals[i + 1] - y) ** 2);
    if (d < best)
      best = d;
  }
  const exits = level.exit_xy;
  for (let i = 0; i < exits.length; i += 2) {
    const d = Math.sqrt((exits[i] - x) ** 2 + (exits[i + 1] - y) ** 2) + level.away;
    if (d < best)
      best = d;
  }
  return best;
}
var NavBuilding = class {
  constructor(levels) {
    this._levels = /* @__PURE__ */ new Map();
    this._grids = /* @__PURE__ */ new Map();
    for (const level of levels)
      this._levels.set(level.id, level);
  }
  level(id) {
    return this._levels.get(id);
  }
  get levels() {
    return [...this._levels.values()];
  }
  grid(level_id) {
    if (!this._grids.has(level_id)) {
      const level = this._levels.get(level_id);
      this._grids.set(level_id, level ? level.grid || NavGrid.fromData(level.data) : null);
    }
    return this._grids.get(level_id) || null;
  }
  /**
   * Route between two positions, on one level or across levels. The route
   * has the lowest cost: the metres walked, plus a cost for each lift or
   * stairs trip, plus a small cost for walking within `COMFORT_M` of a
   * wall. Thus a slightly longer route along the middle of a corridor can
   * win.
   * Answers `null` when there is no way, or a level has no data.
   */
  route(from, to, options = {}) {
    const grid = this.grid(to.level_id);
    if (!grid)
      return null;
    const cell = grid.nearestWalkable(to.position, SNAP_M);
    if (cell < 0)
      return null;
    const goal = {
      level_id: to.level_id,
      cell,
      position: to.position,
      point: null,
      goal: true
    };
    return this._search(from, [goal], options, 1)[0] ?? null;
  }
  /**
   * Routes from a position to the nearest fire exits, by stairs, never by
   * lift, nearest first. Nearest is by the metres walked, plus the cost of
   * the stairs. Answers no routes when no fire exit can be reached.
   * @param limit Most routes to give, one for each fire exit
   */
  evacuationRoutes(from, limit = 1) {
    return this._toMatches(from, (point) => point.kind === "fire-exit", { avoid_lifts: true, by_distance: true }, limit);
  }
  /** Route from a position to the point that matches with the lowest cost, see `route` */
  routeToNearest(from, match, options = {}) {
    return this._toMatches(from, match, options, 1)[0] ?? null;
  }
  /**
   * Routes from a position to the `limit` points that match with the lowest
   * cost, lowest first, in one search. See `route`.
   */
  routesToNearest(from, match, options, limit) {
    return this._toMatches(from, match, options, limit);
  }
  /** Routes to the `limit` points that match with the lowest cost, lowest first */
  _toMatches(from, match, options, limit) {
    const goals = [];
    for (const level of this._levels.values()) {
      for (const point of level.data.points) {
        if (!match(point, level))
          continue;
        const node = this._pointNode(level, point);
        if (node)
          goals.push(__spreadProps(__spreadValues({}, node), { goal: true }));
      }
    }
    return goals.length ? this._search(from, goals, options, limit) : [];
  }
  _pointNode(level, point) {
    const grid = this.grid(level.id);
    const cell = grid ? grid.nearestWalkable(point, SNAP_M) : -1;
    if (cell < 0)
      return null;
    return {
      level_id: level.id,
      cell,
      position: point,
      point,
      goal: false
    };
  }
  /** Cost of a ride over a number of floors, `Infinity` when not usable */
  _ride(kind, floors, options) {
    if (kind === "lift") {
      return options.avoid_lifts ? Infinity : LIFT_WAIT_COST + LIFT_FLOOR_COST * floors;
    }
    return options.avoid_stairs ? Infinity : STAIRS_FLOOR_COST * Math.max(1, floors);
  }
  _usable(point, options) {
    if (!CONNECTOR_KINDS.has(point.kind) || !point.name)
      return false;
    if (point.kind === "stairs" && options.avoid_stairs)
      return false;
    if (point.kind === "lift" && options.avoid_lifts)
      return false;
    return true;
  }
  /**
   * A* over the cells of all levels at once. A lift or stairs joins its
   * cell to the same lift or stairs on the other levels. The search stops
   * at the `limit`th goal, and `estimate` keeps it to cells that can be on
   * a route that costs less. Levels get their cells when the search first
   * gets to them, at 9 bytes for each cell.
   * Answers routes to the first `limit` goals it reaches, lowest cost first.
   */
  _search(from, goals, options, limit) {
    const start_grid = this.grid(from.level_id);
    const start_cell = start_grid?.nearestWalkable(from.position, SNAP_M) ?? -1;
    if (start_cell < 0 || this._levels.size > MAX_LEVELS)
      return [];
    const nodes = [
      {
        level_id: from.level_id,
        cell: start_cell,
        position: from.position,
        point: null,
        goal: false
      },
      ...goals
    ];
    const connectors = /* @__PURE__ */ new Map();
    for (const level of this._levels.values()) {
      for (const point of level.data.points) {
        if (!this._usable(point, options))
          continue;
        const node = this._pointNode(level, point);
        if (!node)
          continue;
        const key = `${point.kind}:${point.name.toLowerCase()}`;
        const list = connectors.get(key) || [];
        list.push(nodes.length);
        connectors.set(key, list);
        nodes.push(node);
      }
    }
    const floorOf = (level_id) => this._levels.get(level_id)?.data.floor ?? 0;
    const arrive = /* @__PURE__ */ new Map();
    for (const goal of goals) {
      for (const node of nodes) {
        if (node.goal || !node.point)
          continue;
        if (node.level_id !== goal.level_id)
          continue;
        const grid = this.grid(goal.level_id);
        const [gx, gy] = cellMetres(grid, goal.cell);
        const [nx, ny] = cellMetres(grid, node.cell);
        const walk = Math.hypot(gx - nx, gy - ny);
        if (walk < (arrive.get(goal.level_id) ?? Infinity)) {
          arrive.set(goal.level_id, walk);
        }
      }
    }
    const metresOf = (grid, list) => Float64Array.from(list.flatMap((node) => cellMetres(grid, node.cell)));
    const levels = /* @__PURE__ */ new Map();
    const by_index = [];
    const searchLevel = (level_id) => {
      const known = levels.get(level_id);
      if (known)
        return known;
      const grid = this.grid(level_id);
      if (!grid)
        return null;
      const at = /* @__PURE__ */ new Map();
      nodes.forEach((node, i) => {
        if (node.level_id !== level_id)
          return;
        at.set(node.cell, [...at.get(node.cell) || [], i]);
      });
      const here = nodes.filter((node) => node.level_id === level_id);
      let away = Infinity;
      for (const [goal_level, walk] of arrive) {
        if (goal_level === level_id)
          continue;
        const floors = Math.abs(floorOf(goal_level) - floorOf(level_id));
        const ride = Math.min(this._ride("lift", floors, options), this._ride("stairs", floors, options));
        away = Math.min(away, ride + walk);
      }
      const level = {
        index: by_index.length,
        grid,
        walk_cost: options.by_distance ? null : grid.walkCost(),
        cost: new Float32Array(grid.size).fill(Infinity),
        origin: new Int32Array(grid.size).fill(-1),
        done: new Uint8Array(grid.size),
        nodes: at,
        goal_xy: metresOf(grid, here.filter((node) => node.goal)),
        exit_xy: Number.isFinite(away) ? metresOf(grid, here.filter((node) => !node.goal && node.point)) : new Float64Array(0),
        away
      };
      levels.set(level_id, level);
      by_index.push(level);
      return level;
    };
    const heap = new CellHeap();
    const reach = (level, cell, cost, origin) => {
      const rounded = Math.fround(cost);
      if (level.done[cell] || rounded >= level.cost[cell])
        return false;
      const left = estimate(level, cell);
      if (left === Infinity)
        return false;
      level.cost[cell] = rounded;
      level.origin[cell] = origin;
      heap.push(level.index * LEVEL_STRIDE + cell, rounded + left);
      return true;
    };
    const previous = new Int32Array(nodes.length).fill(-1);
    const ridden_from = new Int32Array(nodes.length).fill(-1);
    reach(searchLevel(from.level_id), start_cell, 0, 0);
    const found = [];
    let budget = nodes.length * nodes.length + 1;
    for (const level of this._levels.values()) {
      budget += (this.grid(level.id)?.size ?? 0) * 8;
    }
    while (heap.size && found.length < limit && budget-- > 0) {
      const index = heap.pop();
      const level = by_index[Math.floor(index / LEVEL_STRIDE)];
      const cell = index % LEVEL_STRIDE;
      if (level.done[cell])
        continue;
      level.done[cell] = 1;
      const here = level.cost[cell];
      const origin = level.origin[cell];
      for (const i of level.nodes.get(cell) || []) {
        previous[i] = i === origin ? ridden_from[i] : origin;
        const node = nodes[i];
        if (node.goal) {
          found.push(i);
          continue;
        }
        const point = node.point;
        if (i === origin || !point || !this._usable(point, options)) {
          continue;
        }
        const key = `${point.kind}:${point.name.toLowerCase()}`;
        const floor = this._levels.get(node.level_id)?.data.floor ?? 0;
        for (const j of connectors.get(key) || []) {
          const other = nodes[j];
          if (other.level_id === node.level_id)
            continue;
          const target = searchLevel(other.level_id);
          if (!target)
            continue;
          const floors = Math.abs((this._levels.get(other.level_id)?.data.floor ?? 0) - floor);
          const ride = this._ride(point.kind, floors, options);
          if (reach(target, other.cell, here + ride, j)) {
            ridden_from[j] = i;
          }
        }
      }
      const { cols, rows, walkable, cell_w, cell_h } = level.grid;
      const { walk_cost, cost, done } = level;
      const base = level.index * LEVEL_STRIDE;
      const diagonal_m = Math.hypot(cell_w, cell_h);
      const col = cell % cols;
      const row = (cell - col) / cols;
      for (let dy = -1; dy <= 1; dy++) {
        const r = row + dy;
        if (r < 0 || r >= rows)
          continue;
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy)
            continue;
          const c = col + dx;
          if (c < 0 || c >= cols)
            continue;
          const next = r * cols + c;
          if (!walkable[next])
            continue;
          if (dx && dy && (!walkable[row * cols + c] || !walkable[r * cols + col])) {
            continue;
          }
          if (done[next])
            continue;
          const step = dx && dy ? diagonal_m : dx ? cell_w : cell_h;
          const next_cost = Math.fround(here + step * (walk_cost ? walk_cost[next] : 1));
          if (next_cost >= cost[next])
            continue;
          const left = estimate(level, next);
          if (left === Infinity)
            continue;
          cost[next] = next_cost;
          level.origin[next] = origin;
          heap.push(base + next, next_cost + left);
        }
      }
    }
    return found.flatMap((goal) => {
      const chain = [];
      for (let i = goal; i >= 0 && chain.length <= nodes.length; i = previous[i]) {
        chain.push(i);
      }
      chain.reverse();
      const route = this._build(chain.map((i) => nodes[i]), !!options.by_distance);
      return route ? [route] : [];
    });
  }
  /** Turn the nodes a search passed into legs and transfers, by the same cost */
  _build(chain, by_distance) {
    const legs = [];
    const transfers = [];
    let leg = null;
    for (let i = 0; i < chain.length; i++) {
      const node = chain[i];
      const before = chain[i - 1];
      if (!leg || !before) {
        leg = {
          level_id: node.level_id,
          points: [node.position],
          distance_m: 0
        };
        legs.push(leg);
        continue;
      }
      if (before.level_id !== node.level_id) {
        const point = before.point;
        transfers.push({
          kind: point.kind,
          name: point.name,
          from_level_id: before.level_id,
          to_level_id: node.level_id,
          floors: (this._levels.get(node.level_id)?.data.floor ?? 0) - (this._levels.get(before.level_id)?.data.floor ?? 0)
        });
        leg = {
          level_id: node.level_id,
          points: [node.position],
          distance_m: 0
        };
        legs.push(leg);
        continue;
      }
      const grid = this.grid(node.level_id);
      const path = grid ? findPath(grid, before.position, node.position, by_distance) : null;
      if (!grid || !path)
        return null;
      leg.points.push(...path.slice(1));
      leg.distance_m = pathLength(grid, leg.points);
    }
    const last = chain[chain.length - 1];
    return {
      legs,
      transfers,
      distance_m: legs.reduce((sum, item) => sum + item.distance_m, 0),
      end_point: last?.point || null
    };
  }
};
function reverseRoute(route) {
  return {
    legs: [...route.legs].reverse().map((leg) => __spreadProps(__spreadValues({}, leg), {
      points: [...leg.points].reverse()
    })),
    transfers: [...route.transfers].reverse().map((transfer) => transfer.kind === "outdoor" ? __spreadProps(__spreadValues({}, transfer), {
      name: transfer.to_name,
      to_name: transfer.name,
      from_level_id: transfer.to_level_id,
      to_level_id: transfer.from_level_id,
      path: [...transfer.path].reverse()
    }) : __spreadProps(__spreadValues({}, transfer), {
      from_level_id: transfer.to_level_id,
      to_level_id: transfer.from_level_id,
      floors: -transfer.floors
    })),
    distance_m: route.distance_m,
    end_point: null
  };
}

// libs/wayfinding/src/lib/directions.ts
var STRAIGHT_DEG = 30;
var SLIGHT_DEG = 60;
var SHARP_DEG = 135;
var SIMPLIFY_M = 1.5;
var LANDMARK_M = 4;
function simplify(points, tolerance) {
  if (points.length < 3)
    return points.map((_, i) => i);
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    const [ax, ay] = points[first];
    const [bx, by] = points[last];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    let furthest = -1;
    let furthest_d = tolerance;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = points[i];
      const d = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length;
      if (d > furthest_d) {
        furthest = i;
        furthest_d = d;
      }
    }
    if (furthest < 0)
      continue;
    keep[furthest] = 1;
    stack.push([first, furthest], [furthest, last]);
  }
  return points.flatMap((_, i) => keep[i] ? [i] : []);
}
function turnDirection(a, b) {
  const angle = Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI;
  const size = Math.abs(angle);
  if (size < STRAIGHT_DEG)
    return null;
  const side = angle > 0 ? "right" : "left";
  if (size < SLIGHT_DEG)
    return `slight-${side}`;
  if (size > SHARP_DEG)
    return `sharp-${side}`;
  return side;
}
function nearestLandmark(landmarks, level_id, at, size) {
  let best = null;
  let best_m = LANDMARK_M;
  for (const item of landmarks) {
    if (item.level_id !== level_id || !item.name)
      continue;
    const distance = Math.hypot(item.x * size.width_m - at[0], item.y * size.height_m - at[1]);
    if (distance <= best_m) {
      best = item.name;
      best_m = distance;
    }
  }
  return best;
}
function routeDirections(route, sizes, landmarks = []) {
  const steps = [];
  route.legs.forEach((leg, index) => {
    const size = sizes.get(leg.level_id) || { width_m: 1, height_m: 1 };
    const toMetres = (p) => [
      p.x * size.width_m,
      p.y * size.height_m
    ];
    const toPosition = (p) => ({
      x: p[0] / size.width_m,
      y: p[1] / size.height_m
    });
    const line = leg.points.map(toMetres);
    const walked = [0];
    for (let i = 1; i < line.length; i++) {
      walked.push(walked[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    }
    const kept = simplify(line, SIMPLIFY_M);
    const points = kept.map((i) => line[i]);
    const segment = (i) => [
      points[i + 1][0] - points[i][0],
      points[i + 1][1] - points[i][1]
    ];
    const length = (i) => walked[kept[i + 1]] - walked[kept[i]];
    let current = {
      kind: "depart",
      level_id: leg.level_id,
      position: toPosition(points[0]),
      distance_m: points.length > 1 ? length(0) : 0
    };
    steps.push(current);
    for (let i = 1; i < points.length - 1; i++) {
      const direction = turnDirection(segment(i - 1), segment(i));
      if (!direction) {
        current.distance_m += length(i);
        continue;
      }
      current = {
        kind: "turn",
        direction,
        landmark: nearestLandmark(landmarks, leg.level_id, points[i], size),
        level_id: leg.level_id,
        position: toPosition(points[i]),
        distance_m: length(i)
      };
      steps.push(current);
    }
    const end = toPosition(points[points.length - 1]);
    const transfer = route.transfers[index];
    steps.push(transfer ? {
      kind: "transfer",
      transfer,
      level_id: leg.level_id,
      position: end,
      distance_m: transfer.kind === "outdoor" ? transfer.distance_m : 0
    } : {
      kind: "arrive",
      level_id: leg.level_id,
      position: end,
      distance_m: 0
    });
  });
  return steps;
}

// libs/wayfinding/src/lib/metadata.ts
async function loadBuildingNav(building_id, options = {}) {
  const items = await metadata_exports.childrenMetadata({ id: building_id, name: WAYFINDING_METADATA }, { signal: options.signal }).then(orThrow);
  const levels = [];
  for (const item of items) {
    const data = parseLevelNavData(item.metadata?.[WAYFINDING_METADATA]?.details);
    if (!data || !item.zone?.id)
      continue;
    levels.push({ id: item.zone.id, data, map_id: item.zone.map_id || "" });
  }
  return levels;
}
function fitsMap(level) {
  return !level.data.map_id || level.data.map_id === level.map_id;
}
async function saveLevelNav(level_id, data) {
  const details = JSON.parse(JSON.stringify(data));
  await metadata_exports.update({
    id: level_id,
    body: {
      name: WAYFINDING_METADATA,
      details,
      description: "Wayfinding grid and points of the level"
    }
  }).then(orThrow);
}

// libs/components/src/lib/wayfinding-steps.ts
var TURN_KEYS = {
  "slight-left": "EXPLORE.WAYFINDING_TURN_SLIGHT_LEFT",
  left: "EXPLORE.WAYFINDING_TURN_LEFT",
  "sharp-left": "EXPLORE.WAYFINDING_TURN_SHARP_LEFT",
  "slight-right": "EXPLORE.WAYFINDING_TURN_SLIGHT_RIGHT",
  right: "EXPLORE.WAYFINDING_TURN_RIGHT",
  "sharp-right": "EXPLORE.WAYFINDING_TURN_SHARP_RIGHT"
};
var TRANSFER_ICONS = {
  lift: "elevator",
  stairs: "stairs",
  outdoor: "exit_to_app"
};
function directionIcon(step) {
  switch (step.kind) {
    case "depart":
      return "directions_walk";
    case "arrive":
      return "flag";
    case "transfer":
      return TRANSFER_ICONS[step.transfer.kind];
    case "turn":
      return step.direction.endsWith("left") ? "turn_left" : "turn_right";
  }
}
function distanceText(metres) {
  const rounded = metres < 10 ? Math.max(1, Math.round(metres)) : Math.round(metres / 5) * 5;
  return i18n("EXPLORE.WAYFINDING_METRES", { count: rounded });
}
function directionTexts(steps, level_name, destination = "", building_name = () => "") {
  return steps.map((step, index) => {
    const distance = distanceText(step.distance_m);
    const previous = steps[index - 1];
    switch (step.kind) {
      case "depart":
        if (previous?.kind !== "transfer") {
          return i18n("EXPLORE.WAYFINDING_STEP_START", { distance });
        }
        return previous.transfer.kind === "outdoor" ? i18n("EXPLORE.WAYFINDING_STEP_ENTER", {
          name: previous.transfer.to_name,
          distance
        }) : i18n("EXPLORE.WAYFINDING_STEP_LEAVE", {
          name: previous.transfer.name,
          distance
        });
      case "turn": {
        const turn = i18n(TURN_KEYS[step.direction]);
        return step.landmark ? i18n("EXPLORE.WAYFINDING_STEP_TURN_AT", {
          turn,
          landmark: step.landmark,
          distance
        }) : i18n("EXPLORE.WAYFINDING_STEP_TURN", { turn, distance });
      }
      case "transfer": {
        if (step.transfer.kind === "outdoor") {
          const key2 = step.transfer.straight ? "EXPLORE.WAYFINDING_STEP_OUTDOOR_STRAIGHT" : "EXPLORE.WAYFINDING_STEP_OUTDOOR";
          return i18n(key2, {
            name: step.transfer.name,
            distance,
            building: building_name(step.transfer.to_level_id)
          });
        }
        const { floors, name, to_level_id } = step.transfer;
        const key = floors > 0 ? "EXPLORE.WAYFINDING_STEP_UP" : floors < 0 ? "EXPLORE.WAYFINDING_STEP_DOWN" : "EXPLORE.WAYFINDING_STEP_ACROSS";
        return i18n(key, { name, level: level_name(to_level_id) });
      }
      case "arrive":
        return destination ? i18n("EXPLORE.WAYFINDING_STEP_ARRIVE_AT", {
          name: destination
        }) : i18n("EXPLORE.WAYFINDING_STEP_ARRIVE");
    }
  });
}

export {
  parseLatLng,
  mapToGeo,
  mapCorners,
  geoDistance,
  WAYFINDING_VERSION,
  MAX_GRID_SIDE,
  MAX_POINTS,
  MAX_NAME_LENGTH,
  POINT_KINDS,
  parsePlacement,
  NavGrid,
  CellHeap,
  NavBuilding,
  reverseRoute,
  routeDirections,
  loadBuildingNav,
  fitsMap,
  saveLevelNav,
  directionIcon,
  directionTexts
};
//# debugId=dd94a1f9-e784-5090-81aa-59c34c9513be
//# sourceMappingURL=chunk-3MTZJN7D.js.map
