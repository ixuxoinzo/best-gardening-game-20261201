// Sunpetal Hollow — layout with all hit areas.
// One clear job: every rectangle on the 1280x800 canvas and the hit tests.

export const VIEW_W = 1280;
export const VIEW_H = 800;

export const HEADER = { x: 0, y: 0, w: 1280, h: 64 };

export const LEFT_PANEL = { x: 16, y: 76, w: 224, h: 708 };
export const SEED_LIST_TOP = 118;
export const SEED_ROW_H = 58;
export const SEED_ROW_GAP = 8;
export const TOOLS_TOP = 474;
export const TOOL_H = 56;
export const TOOL_GAP = 8;

export const BEDS_ORIGIN = { x: 256, y: 88 };
export const BED_W = 176;
export const BED_H = 164;
export const BED_GAP_X = 16;
export const BED_GAP_Y = 16;
export const BED_COLS = 4;
export const BED_ROWS = 3;

export const RIGHT_PANEL = { x: 1024, y: 76, w: 240, h: 708 };
export const CAL_TOP = 118;
export const CAL_CELL = 40;
export const CAL_GAP = 6;
export const CAL_COLS = 5;
export const BASKET_TOP = 268;
export const SELL_BUTTON = { x: 1040, y: 560, w: 208, h: 48 };

export const END_DAY_BUTTON = { x: 256, y: 640, w: 752, h: 56 };
export const MESSAGE_BAR = { x: 256, y: 712, w: 752, h: 72 };

export function bedRect(index) {
  const col = index % BED_COLS;
  const row = Math.floor(index / BED_COLS);
  return {
    x: BEDS_ORIGIN.x + col * (BED_W + BED_GAP_X),
    y: BEDS_ORIGIN.y + row * (BED_H + BED_GAP_Y),
    w: BED_W,
    h: BED_H,
  };
}

export function seedRowRect(index) {
  return {
    x: LEFT_PANEL.x + 8,
    y: SEED_LIST_TOP + index * (SEED_ROW_H + SEED_ROW_GAP),
    w: LEFT_PANEL.w - 16,
    h: SEED_ROW_H,
  };
}

export function buyButtonRect(index) {
  const row = seedRowRect(index);
  return { x: row.x + row.w - 56, y: row.y + 12, w: 48, h: 34 };
}

export function toolRect(index) {
  return {
    x: LEFT_PANEL.x + 8,
    y: TOOLS_TOP + index * (TOOL_H + TOOL_GAP),
    w: LEFT_PANEL.w - 16,
    h: TOOL_H,
  };
}

export const TOOL_NAMES = ['hand', 'water', 'compost'];

export function calendarCellRect(dayIndex) {
  const col = dayIndex % CAL_COLS;
  const row = Math.floor(dayIndex / CAL_COLS);
  return {
    x: RIGHT_PANEL.x + 16 + col * (CAL_CELL + CAL_GAP),
    y: CAL_TOP + row * (CAL_CELL + CAL_GAP),
    w: CAL_CELL,
    h: CAL_CELL,
  };
}

export function inRect(x, y, rect) {
  return x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h;
}

export function hitBed(x, y) {
  for (let i = 0; i < BED_ROWS * BED_COLS; i++) {
    if (inRect(x, y, bedRect(i))) return i;
  }
  return -1;
}

export function hitSeedRow(x, y) {
  for (let i = 0; i < 5; i++) {
    if (inRect(x, y, seedRowRect(i))) return i;
  }
  return -1;
}

export function hitBuyButton(x, y) {
  for (let i = 0; i < 5; i++) {
    if (inRect(x, y, buyButtonRect(i))) return i;
  }
  return -1;
}

export function hitTool(x, y) {
  for (let i = 0; i < TOOL_NAMES.length; i++) {
    if (inRect(x, y, toolRect(i))) return TOOL_NAMES[i];
  }
  return null;
}
