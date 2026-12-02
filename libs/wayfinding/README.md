# wayfinding

Routes between places in a PlaceOS building, and step by step directions
for them. Framework-free, with no dependencies. Angular hosts wrap it.

Each level keeps its data in the zone metadata entry `wayfinding`
(`LevelNavData`):

- A grid of walkable cells that covers the whole map. Each side has 1024
  cells or fewer.
- Points: exits, fire exits, lifts and stairs, in the 0 to 1 map coordinates
  that the map viewers use. A lift or stairs joins the levels where a point
  of the same kind has the same name.
- The floor number, which sets the order of the levels.

Files:

- `types.ts`: the saved data, and `parseLevelNavData` to check data read from the server.
- `grid.ts`: `NavGrid`, the decoded grid. Encoding, wall clearance, painting, and blocking the outside of a building.
- `generate.ts`: makes a grid from the walls and furniture of a map.
- `path.ts`: A\* over a grid, and straightening of the result.
- `route.ts`: `NavBuilding` finds routes across levels, and evacuation routes
  to the nearest fire exit by stairs.
- `directions.ts`: turns a route into steps.

Users:

- Concierge Map Management (`apps/concierge/src/app/map-manager/wayfinding-*`):
  the editor that makes and saves the level data.
- Explore (`libs/explore/src/lib/explore-wayfinding.service.ts`): directions
  and evacuation routes in Workplace and the kiosks. The start is the kiosk
  location, the location service result, or a place that the user taps on
  the map. The map draws the route as a dotted line in screen pixels, so the
  line is the same in 2D and 3D (`libs/components/src/lib/map-line-layer.ts`).
  Arrows on the line show the direction of travel. For a route on many
  levels, an overview shows the levels as a stack, joined by the lifts and
  stairs (`libs/explore/src/lib/route-stack.ts`). Levels that a lift or stairs
  only passes are faint.
- Concierge marks parking bays as blocked when it makes the grid, so routes
  keep to the aisles.

The setting `explore.wayfinding` turns on both users.

## Running unit tests

Run `nx test wayfinding` to execute the unit tests.
