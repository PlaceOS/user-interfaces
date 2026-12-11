// libs/components/src/lib/controls/overlay.ts
var VIEWPORT_MARGIN = 4;
var PANEL_GAP = 2;
function positions(align) {
  return [
    {
      originX: align,
      originY: "bottom",
      overlayX: align,
      overlayY: "top",
      offsetY: PANEL_GAP
    },
    {
      originX: align,
      originY: "top",
      overlayX: align,
      overlayY: "bottom",
      offsetY: -PANEL_GAP
    }
  ];
}
var PANEL_POSITIONS = positions("start");
var MENU_POSITIONS = [
  ...positions("start"),
  ...positions("end")
];
var MENU_POSITIONS_END = [
  ...positions("end"),
  ...positions("start")
];
var MENU_POSITIONS_ABOVE = [
  MENU_POSITIONS[1],
  MENU_POSITIONS[0],
  MENU_POSITIONS[3],
  MENU_POSITIONS[2]
];

export {
  VIEWPORT_MARGIN,
  PANEL_POSITIONS,
  MENU_POSITIONS_END,
  MENU_POSITIONS_ABOVE
};
//# debugId=ee34e647-aed6-5fbc-9994-e6c5cadf12e5
//# sourceMappingURL=chunk-GTFL6VP5.js.map
