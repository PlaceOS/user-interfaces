// apps/signage-manager/src/app/shared/video-wall.util.ts
var VIDEO_WALL_MAX_DIMENSION = 32;
function normaliseVideoWallLayout(layout) {
  return (layout || "").replace(/\r/g, "").trim();
}
function videoWallLayoutError(layout) {
  const normalised = normaliseVideoWallLayout(layout);
  if (!normalised)
    return "";
  const rows = normalised.split("\n");
  if (!rows.every((row) => /^[01]+$/.test(row)))
    return "characters";
  const width = rows[0].length;
  if (!rows.every((row) => row.length === width))
    return "width";
  if (rows.length > VIDEO_WALL_MAX_DIMENSION || width > VIDEO_WALL_MAX_DIMENSION) {
    return "size";
  }
  if (!normalised.includes("1"))
    return "empty";
  return "";
}
function videoWallGrid(layout) {
  const normalised = normaliseVideoWallLayout(layout);
  const rows = normalised && !videoWallLayoutError(normalised) ? normalised.split("\n") : ["1"];
  const cells = [];
  let index = 0;
  rows.forEach((line, row) => {
    for (let column = 0; column < line.length; column++) {
      const display = line[column] === "1";
      cells.push({
        row,
        column,
        display,
        index: display ? index++ : -1
      });
    }
  });
  return {
    rows: rows.length,
    columns: rows[0].length,
    cells,
    displays: index
  };
}
function videoWallDisplayCount(layout) {
  return videoWallGrid(layout).displays;
}
function isVideoWall(zone) {
  return !!normaliseVideoWallLayout(zone?.sign_layout);
}
function videoWallLayout(grid) {
  return grid.map((row) => row.map((display) => display ? "1" : "0").join("")).join("\n");
}
function videoWallCells(layout) {
  const { rows, columns, cells } = videoWallGrid(layout);
  const grid = [];
  for (let row = 0; row < rows; row++) {
    grid.push(cells.slice(row * columns, (row + 1) * columns).map((cell) => cell.display));
  }
  return grid;
}
function resizeVideoWallCells(grid, rows, columns) {
  const size = (value) => Math.min(VIDEO_WALL_MAX_DIMENSION, Math.max(1, Math.floor(value) || 1));
  const next_rows = size(rows);
  const next_columns = size(columns);
  const result = [];
  for (let row = 0; row < next_rows; row++) {
    const cells = [];
    for (let column = 0; column < next_columns; column++) {
      cells.push(grid[row]?.[column] ?? true);
    }
    result.push(cells);
  }
  return result;
}

export {
  VIDEO_WALL_MAX_DIMENSION,
  normaliseVideoWallLayout,
  videoWallGrid,
  videoWallDisplayCount,
  isVideoWall,
  videoWallLayout,
  videoWallCells,
  resizeVideoWallCells
};
//# debugId=9f311d7b-f820-50c0-a1b2-fba821b209dd
//# sourceMappingURL=chunk-WRJCFM2M.js.map
