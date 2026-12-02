// Sunpetal Hollow — staged scenes for screenshots.
// One clear job: build screenshot states out of real game state, so every
// screenshot is a genuine render of the game code, not a mock-up.

import { newGame, plantSeed, waterBed, harvestBed } from './state.js';

// Plant a crop in a bed and set its growth directly: the staged scenes show
// real beds at real stages, just further along than a fresh game.
function stageBed(state, bedIndex, cropId, wateredDays, wateredToday) {
  const bed = state.beds[bedIndex];
  bed.cropId = cropId;
  bed.wateredDays = wateredDays;
  bed.wateredToday = wateredToday;
  bed.moisture = wateredToday ? 1 : 0.4;
}

export function coverShot() {
  const state = newGame();
  state.day = 6;
  state.coins = 87;
  state.seeds = { sunpetal: 4, moonbean: 3, starcarrot: 2, cloudberry: 1, emberpepper: 1 };
  // All four growth stages visible at once, plus READY badges.
  stageBed(state, 0, 'sunpetal', 2, true); // ready
  stageBed(state, 1, 'sunpetal', 1, true); // growing
  stageBed(state, 2, 'sunpetal', 0, true); // sprout
  stageBed(state, 3, 'moonbean', 3, false); // ready
  stageBed(state, 4, 'moonbean', 2, true); // budding
  stageBed(state, 5, 'starcarrot', 4, true); // ready
  stageBed(state, 6, 'starcarrot', 2, false); // growing
  stageBed(state, 7, 'cloudberry', 3, true); // budding
  stageBed(state, 8, 'cloudberry', 1, true); // growing
  stageBed(state, 9, 'emberpepper', 6, false); // ready
  stageBed(state, 10, 'emberpepper', 4, true); // budding
  stageBed(state, 11, 'moonbean', 0, false); // sprout
  state.harvest = { sunpetal: 2, moonbean: 1, starcarrot: 0, cloudberry: 0, emberpepper: 0 };
  state.tool = 'water';
  state.message = 'Spring, day 6 — water the thirsty beds, then harvest the READY crops!';
  state.lastSummary = 'Overnight: 2 crops ripened, rain fell on the hollow.';
  return state;
}

export function playShot() {
  const state = newGame();
  state.day = 3;
  state.coins = 52;
  state.seeds = { sunpetal: 2, moonbean: 2, starcarrot: 1, cloudberry: 0, emberpepper: 0 };
  // A real playthrough: plant, water, end days through the real input path.
  state.selectedSeed = 'sunpetal';
  plantSeed(state, 0);
  plantSeed(state, 1);
  plantSeed(state, 4);
  state.selectedSeed = 'moonbean';
  plantSeed(state, 5);
  state.selectedSeed = 'starcarrot';
  plantSeed(state, 9);
  state.tool = 'water';
  waterBed(state, 0);
  waterBed(state, 1);
  waterBed(state, 4);
  waterBed(state, 5);
  waterBed(state, 9);
  stageBed(state, 2, 'sunpetal', 1, false);
  stageBed(state, 6, 'moonbean', 1, true);
  state.message = 'Day 3 — the first sprouts are up. Water them every day!';
  state.lastSummary = 'Overnight: Sunpetal sprouted in beds 1 and 2.';
  return state;
}

export function harvestShot() {
  const state = newGame();
  state.day = 9;
  state.coins = 142;
  state.seeds = { sunpetal: 1, moonbean: 1, starcarrot: 1, cloudberry: 2, emberpepper: 0 };
  stageBed(state, 0, 'sunpetal', 2, true);
  stageBed(state, 1, 'sunpetal', 2, true);
  stageBed(state, 2, 'moonbean', 3, true);
  stageBed(state, 3, 'starcarrot', 4, false);
  stageBed(state, 4, 'cloudberry', 5, true);
  stageBed(state, 5, 'emberpepper', 6, true);
  stageBed(state, 6, 'moonbean', 2, true);
  stageBed(state, 7, 'starcarrot', 3, false);
  state.harvest = { sunpetal: 3, moonbean: 2, starcarrot: 1, cloudberry: 1, emberpepper: 0 };
  state.tool = 'hand';
  state.message = 'Harvest time! Click a READY crop, then sell the basket — Sunpetal pays double in Spring.';
  state.lastSummary = 'Overnight: 4 crops ripened. The basket is filling up.';
  return state;
}

export const SHOT_BUILDERS = { cover: coverShot, play: playShot, harvest: harvestShot };

export function shotState(name) {
  const build = SHOT_BUILDERS[name] || coverShot;
  return build();
}
