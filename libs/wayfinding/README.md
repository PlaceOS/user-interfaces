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
- Optional: the place of the map on the earth (`geo`): the latitude and
  longitude of the map centre, and the bearing of the top of the map. A
  level without it gets the building `location` (`"lat,lng"`), with the top
  of the map to the north.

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
- `geo.ts`: building locations, map positions on the earth, and distances.
- `campus.ts`: `campusRoute` finds routes between two buildings. It finds
  the routes from the start to the nearest exits of its building, and from
  the end to the nearest exits of the other building, in one search each.
  The pair of exits with the shortest walk in all wins. With an
  `OutdoorNetwork`, the walk outside follows the walkways. Without one, or
  when the walkways do not join the exits, the walk is a straight line. Exits
  more than `MAX_OUTDOOR_M` apart in a straight line are not used.
- `tiles.ts`: `loadWalkways` reads the walkways of an area from the
  OpenFreeMap vector tiles (the `transportation` layer of the OpenMapTiles
  schema, at zoom 14). Walkways are footpaths, steps, streets that people
  can walk along, and the edges of pedestrian areas. Motorways, slip roads
  and roads closed to people on foot are left out. An area is at most
  `MAX_TILES` tiles, about 4 km square. The tile decoders
  (`@mapbox/vector-tile` and `pbf`) load on first use.
- `outdoor.ts`: `OutdoorNetwork` joins walkways into a network and finds the
  shortest walk between exits with A\*. The tiles do not join all lines that
  meet, so the network also joins:
  - the ends of lines cut at tile edges, within 2 m
  - a dead end to a line within 1 m, where a path meets the side of a street
  - paths at a pedestrian area to its edge, as people walk across the area
  An exit joins the nearest line of each of the 3 nearest parts of the
  network, within `WALKWAY_SNAP_M`. Exits within 60 m also have a straight
  walk between them. A step free route does not use steps. A network has at
  most `MAX_WALKWAY_NODES` points.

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
- Routes between buildings: Explore uses `campusRoute` when the place is in
  another building than the start. The steps have an "Outside" group. It
  shows a street map (`libs/components/src/lib/outdoor-map.component.ts`,
  MapLibre GL JS with OpenFreeMap tiles) with the plans of the levels the
  route leaves and enters by, the route on them, and the walk outside as a
  dashed line. MapLibre loads only when the street map opens. Its worker is
  copied to `assets/maplibre/` by the build of each app that shows the map.
  Explore loads the walkways for 250 m around the levels of the two
  buildings, and keeps the network for the next route between them. When the
  walkways do not load in 5 seconds, the walk outside is a straight line.
  Tests and other apps can give other walkways with the `WAYFINDING_WALKWAYS`
  token.
  In Concierge, the wayfinding page of a level sets its place. Type the
  latitude, longitude and bearing, or show the level on the street map:
  drag the plan to move it, and drag the round handle to turn it. "Put the
  plan at the map centre" places a level that has no place yet. Each drag is
  one step for Undo.

The setting `explore.wayfinding` turns on both users.

## Running unit tests

Run `nx test wayfinding` to execute the unit tests.
