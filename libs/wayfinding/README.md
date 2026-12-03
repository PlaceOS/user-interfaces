# wayfinding

Routes between places in a PlaceOS building, and step by step directions
for them. The routing code is framework-free and has no dependencies, so
it does not pull in three.js. `metadata.ts` loads and saves the data with
the PlaceOS client. Angular hosts wrap it.

Each level keeps its data in the zone metadata entry `wayfinding`
(`LevelNavData`):

- A grid of walkable cells that covers the whole map. Each side has 1024
  cells or fewer.
- Points: exits, fire exits, lifts and stairs, in the 0 to 1 map coordinates
  that the map viewers use. A lift or stairs joins the levels where a point
  of the same kind has the same name.
- The floor number, which sets the order of the levels.
- The URL of the map that the grid was made from. Explore does not use the
  grid of a level when the zone has a different map URL. Only making the
  grid again in Concierge changes this URL.

Files:

- `types.ts`: the saved data, and `parseLevelNavData` to check data read from the server.
- `grid.ts`: `NavGrid`, the decoded grid. Encoding, wall clearance, painting, and blocking the outside of a building.
- `generate.ts`: makes a grid from the walls and furniture of a map.
- `path.ts`: A\* over a grid, and straightening of the result.
- `route.ts`: `NavBuilding` finds routes across levels, and evacuation routes
  by stairs to the fire exits that are nearest by metres walked, nearest first.
  One A\* search goes over the cells of all levels, joined at the lifts and
  stairs, so it looks only at the parts of the building that can be on the
  route.
- `directions.ts`: turns a route into steps.

Users:

- Concierge Map Management (`apps/concierge/src/app/map-manager/wayfinding-*`):
  the editor that makes and saves the level data.
- Explore (`libs/explore/src/lib/explore-wayfinding.service.ts`): directions
  in Workplace and the kiosks, and evacuation routes in the kiosks. Explore
  loads the data again for each route, so changes apply at once. The start
  is the kiosk location, the location service result, or a place that the
  user taps on the map. The map draws the route as a dotted line in screen pixels, so the
  line is the same in 2D and 3D (`libs/components/src/lib/map-line-layer.ts`).
  Arrows on the line show the direction of travel. An evacuation also shows
  faded routes to the next two nearest fire exits, for when the nearest is
  blocked. The steps are for the nearest fire exit only. For a route on many
  levels, an overview shows the levels as a stack, joined by the lifts and
  stairs (`libs/explore/src/lib/route-stack.ts`). Levels that a lift or stairs
  only passes are faint.
- Concierge marks parking bays as blocked when it makes the grid, so routes
  keep to the aisles.

The setting `explore.wayfinding` turns on both users.

## Running unit tests

Run `nx test wayfinding` to execute the unit tests.
