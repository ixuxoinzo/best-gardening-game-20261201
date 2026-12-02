// Sunpetal Hollow — mouse and keyboard input.
// One clear job: turn clicks and keys into game actions.

import { CROPS } from './crops.js';
import { plantSeed, waterBed, harvestBed, compostBed, buySeed, sellAll, endDay, isReady } from './state.js';
import { hitBed, hitSeedRow, hitBuyButton, hitTool, inRect, SELL_BUTTON, END_DAY_BUTTON } from './layout.js';

export function bedClicked(state, bedIndex) {
  const bed = state.beds[bedIndex];
  if (state.tool === 'water') return waterBed(state, bedIndex);
  if (state.tool === 'compost') return compostBed(state, bedIndex);
  // Hand tool: harvest a ripe crop, otherwise plant the selected seed.
  if (bed.cropId && isReady(bed)) return harvestBed(state, bedIndex);
  return plantSeed(state, bedIndex);
}

export function canvasClicked(state, x, y) {
  const buy = hitBuyButton(x, y);
  if (buy >= 0) return buySeed(state, CROPS[buy].id);
  const row = hitSeedRow(x, y);
  if (row >= 0) {
    state.selectedSeed = CROPS[row].id;
    state.tool = 'hand';
    state.message = `${CROPS[row].name} selected — click a bed to plant it.`;
    return { ok: true };
  }
  const tool = hitTool(x, y);
  if (tool) {
    state.tool = tool;
    state.message = tool === 'water'
      ? 'Watering can in hand — click a planted bed to water it.'
      : tool === 'compost'
        ? 'Compost in hand — click a bed to restore its soil.'
        : 'Hand ready — click a bed to plant or harvest.';
    return { ok: true };
  }
  if (inRect(x, y, SELL_BUTTON)) return sellAll(state);
  if (inRect(x, y, END_DAY_BUTTON)) {
    endDay(state);
    return { ok: true };
  }
  const bed = hitBed(x, y);
  if (bed >= 0) return bedClicked(state, bed);
  return { ok: false, why: 'Nothing there.' };
}

export function keyPressed(state, key) {
  const k = key.toLowerCase();
  if (k >= '1' && k <= '5') {
    const crop = CROPS[Number(k) - 1];
    state.selectedSeed = crop.id;
    state.tool = 'hand';
    state.message = `${crop.name} selected — click a bed to plant it.`;
    return { ok: true };
  }
  if (k === 'w') {
    state.tool = 'water';
    state.message = 'Watering can in hand — click a planted bed to water it.';
    return { ok: true };
  }
  if (k === 'h') {
    state.tool = 'hand';
    state.message = 'Hand ready — click a bed to plant or harvest.';
    return { ok: true };
  }
  if (k === 't') {
    state.tool = 'compost';
    state.message = 'Compost in hand — click a bed to restore its soil.';
    return { ok: true };
  }
  if (key === ' ' || k === 'enter') {
    endDay(state);
    return { ok: true };
  }
  return { ok: false, why: 'Unknown key.' };
}
