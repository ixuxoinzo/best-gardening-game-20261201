// Sunpetal Hollow — rules and state.
// One clear job: the whole game state plus every rule that mutates it.
// Pure logic: no DOM, no canvas, so Node can import it for tests.

import { CROPS, SEASONS, DAYS_PER_SEASON, WIN_COINS, START_COINS, COMPOST_COST, cropById, seasonAt, sellPriceOf } from './crops.js';

export const BED_ROWS = 3;
export const BED_COLS = 4;
export const BED_COUNT = BED_ROWS * BED_COLS;
export const RAIN_CHANCE = 0.2;

export function newBed() {
  return { cropId: null, wateredDays: 0, wateredToday: false, moisture: 0.35, fertility: 1.0 };
}

export function newGame() {
  return {
    coins: START_COINS,
    day: 1,
    seeds: { sunpetal: 3, moonbean: 2, starcarrot: 1, cloudberry: 0, emberpepper: 0 },
    harvest: { sunpetal: 0, moonbean: 0, starcarrot: 0, cloudberry: 0, emberpepper: 0 },
    beds: Array.from({ length: BED_COUNT }, () => newBed()),
    selectedSeed: 'sunpetal',
    tool: 'hand', // 'hand' | 'water' | 'compost'
    message: 'Welcome to Sunpetal Hollow! Pick a seed, plant it, water it.',
    lastSummary: '',
    rainedToday: false,
    won: false,
    dayLog: [],
  };
}

export function seasonOf(state) {
  return seasonAt(state.day);
}

export function isReady(bed) {
  if (!bed.cropId) return false;
  return bed.wateredDays >= cropById(bed.cropId).days;
}

export function plantSeed(state, bedIndex) {
  const bed = state.beds[bedIndex];
  const crop = cropById(state.selectedSeed);
  if (!bed || !crop) return { ok: false, why: 'No seed selected.' };
  if (bed.cropId) return { ok: false, why: 'That bed is already planted.' };
  if ((state.seeds[crop.id] || 0) <= 0) return { ok: false, why: `No ${crop.name} seeds left — buy one first.` };
  state.seeds[crop.id] -= 1;
  bed.cropId = crop.id;
  bed.wateredDays = 0;
  bed.wateredToday = false;
  state.message = `Planted ${crop.name}. Water it so it grows!`;
  return { ok: true };
}

export function buySeed(state, cropId) {
  const crop = cropById(cropId);
  if (!crop) return { ok: false, why: 'Unknown seed.' };
  if (state.coins < crop.seedPrice) return { ok: false, why: `Need ${crop.seedPrice} coins for ${crop.name} seed.` };
  state.coins -= crop.seedPrice;
  state.seeds[crop.id] = (state.seeds[crop.id] || 0) + 1;
  state.selectedSeed = crop.id;
  state.message = `Bought a ${crop.name} seed for ${crop.seedPrice} coins.`;
  return { ok: true };
}

export function waterBed(state, bedIndex) {
  const bed = state.beds[bedIndex];
  if (!bed) return { ok: false, why: 'No such bed.' };
  if (!bed.cropId) return { ok: false, why: 'Nothing planted here to water.' };
  if (bed.wateredToday) return { ok: false, why: 'Already watered today.' };
  bed.wateredToday = true;
  bed.moisture = 1;
  state.message = `Watered the ${cropById(bed.cropId).name}. It will grow overnight.`;
  return { ok: true };
}

export function compostBed(state, bedIndex) {
  const bed = state.beds[bedIndex];
  if (!bed) return { ok: false, why: 'No such bed.' };
  if (bed.fertility >= 0.99) return { ok: false, why: 'This soil is already rich.' };
  if (state.coins < COMPOST_COST) return { ok: false, why: `Compost costs ${COMPOST_COST} coins.` };
  state.coins -= COMPOST_COST;
  bed.fertility = 1;
  state.message = 'Compost worked into the soil. Rich earth again!';
  return { ok: true };
}

export function harvestBed(state, bedIndex) {
  const bed = state.beds[bedIndex];
  if (!bed || !bed.cropId) return { ok: false, why: 'Nothing to harvest here.' };
  if (!isReady(bed)) return { ok: false, why: 'Not ripe yet — keep watering it.' };
  const crop = cropById(bed.cropId);
  state.harvest[crop.id] = (state.harvest[crop.id] || 0) + 1;
  bed.cropId = null;
  bed.wateredDays = 0;
  bed.wateredToday = false;
  bed.fertility = Math.max(0.4, bed.fertility - 0.15);
  state.message = `Harvested a ${crop.name}! Sell it from the basket.`;
  return { ok: true, cropId: crop.id };
}

export function sellAll(state) {
  const season = seasonOf(state);
  let earned = 0;
  let sold = 0;
  for (const crop of CROPS) {
    const count = state.harvest[crop.id] || 0;
    if (count > 0) {
      earned += count * sellPriceOf(crop, season.id);
      sold += count;
      state.harvest[crop.id] = 0;
    }
  }
  if (sold === 0) return { ok: false, why: 'Basket is empty — harvest something first.', earned: 0 };
  state.coins += earned;
  if (state.coins >= WIN_COINS && !state.won) {
    state.won = true;
    state.message = `Sold ${sold} crops for ${earned} coins — ${WIN_COINS} coins! You are a Master Gardener!`;
  } else {
    state.message = `Sold ${sold} crops for ${earned} coins.`;
  }
  return { ok: true, earned, sold };
}

// One day passes: watered crops grow, dry crops stall, moisture dries out,
// rain may top every bed up, and the season turns after day 10.
export function endDay(state, random = Math.random) {
  const season = seasonOf(state);
  const grown = [];
  const stalled = [];
  for (const bed of state.beds) {
    if (!bed.cropId) continue;
    const crop = cropById(bed.cropId);
    if (bed.wateredToday) {
      bed.wateredDays += 1;
      if (bed.wateredDays >= crop.days) grown.push(crop.name);
    } else {
      stalled.push(crop.name);
    }
    bed.wateredToday = false;
    bed.moisture = Math.max(0, bed.moisture - 0.45);
  }
  state.rainedToday = random() < RAIN_CHANCE;
  if (state.rainedToday) {
    for (const bed of state.beds) {
      bed.moisture = 1;
      if (bed.cropId) bed.wateredToday = true;
    }
  }
  state.day += 1;
  const newSeason = seasonOf(state);
  const parts = [];
  if (grown.length) parts.push(`${grown.length} crop${grown.length > 1 ? 's' : ''} ripened: ${grown.join(', ')}`);
  if (stalled.length) parts.push(`${stalled.length} thirsty crop${stalled.length > 1 ? 's' : ''} stalled (no water)`);
  if (state.rainedToday) parts.push('Rain fell overnight — every bed is wet');
  if (newSeason.id !== season.id) parts.push(`A new season begins: ${newSeason.name}! ${newSeason.bonusText}`);
  state.lastSummary = parts.length ? parts.join('. ') + '.' : 'A quiet night in the hollow.';
  state.message = `Day ${state.day} — ${newSeason.name}. ${state.lastSummary}`;
  state.dayLog.push({ day: state.day - 1, summary: state.lastSummary });
  return state.lastSummary;
}

export function seedCount(state) {
  return CROPS.reduce((n, c) => n + (state.seeds[c.id] || 0), 0);
}

export function harvestCount(state) {
  return CROPS.reduce((n, c) => n + (state.harvest[c.id] || 0), 0);
}

export function seasonName(state) {
  return seasonOf(state).name;
}

export function dayInSeasonOf(state) {
  return ((state.day - 1) % DAYS_PER_SEASON) + 1;
}

export function seasonList() {
  return SEASONS;
}
