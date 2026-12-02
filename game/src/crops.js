// Sunpetal Hollow — crop and season catalogue.
// One clear job: the static data for every crop and every season.

export const SEASONS = [
  { id: 'spring', name: 'Spring', color: '#7ec850', light: '#e8f7d8', bonus: 'sunpetal', bonusText: 'Sunpetal sells x2' },
  { id: 'summer', name: 'Summer', color: '#f2b705', light: '#fdf3c4', bonus: 'moonbean', bonusText: 'Moonbean & Emberpepper sell x2' },
  { id: 'autumn', name: 'Autumn', color: '#e07b39', light: '#fbe3cf', bonus: 'starcarrot', bonusText: 'Starcarrot sells x2' },
  { id: 'winter', name: 'Winter', color: '#7fb3d5', light: '#ddeef7', bonus: 'cloudberry', bonusText: 'Cloudberry sells x2' },
];

export const DAYS_PER_SEASON = 10;
export const WIN_COINS = 200;
export const START_COINS = 40;
export const COMPOST_COST = 3;

// A crop takes growDays watered days to reach READY. It passes through four
// visible stages: 0 sprout, 1 growing, 2 budding, 3 ready.
export const CROPS = [
  { id: 'sunpetal', name: 'Sunpetal', days: 2, seedPrice: 3, sellPrice: 8, season: 'spring', petal: '#ffd94d', core: '#ff9f1c', leaf: '#3f9e4d' },
  { id: 'moonbean', name: 'Moonbean', days: 3, seedPrice: 5, sellPrice: 14, season: 'summer', petal: '#cfe8ff', core: '#7fb3d5', leaf: '#2f7d3a' },
  { id: 'starcarrot', name: 'Starcarrot', days: 4, seedPrice: 6, sellPrice: 18, season: 'autumn', petal: '#ff8c42', core: '#e85d04', leaf: '#5a7d2a' },
  { id: 'cloudberry', name: 'Cloudberry', days: 5, seedPrice: 9, sellPrice: 28, season: 'winter', petal: '#b8e0f5', core: '#5b8fd9', leaf: '#3a6b4f' },
  { id: 'emberpepper', name: 'Emberpepper', days: 6, seedPrice: 12, sellPrice: 40, season: 'summer', petal: '#ff5d3b', core: '#c1121f', leaf: '#2e6b34' },
];

export function cropById(id) {
  return CROPS.find((c) => c.id === id) || null;
}

export function seasonAt(dayNumber) {
  // dayNumber is 1-based across the whole year; seasons are 10 days each.
  const index = Math.floor((dayNumber - 1) / DAYS_PER_SEASON) % SEASONS.length;
  return SEASONS[index];
}

export function dayInSeason(dayNumber) {
  return ((dayNumber - 1) % DAYS_PER_SEASON) + 1;
}

// A crop sells double in its favourite season.
export function sellPriceOf(crop, seasonId) {
  return crop.season === seasonId ? crop.sellPrice * 2 : crop.sellPrice;
}

// Stage from watered-day progress: 0 sprout, 1 growing, 2 budding, 3 ready.
export function stageOf(crop, wateredDays) {
  if (wateredDays >= crop.days) return 3;
  if (wateredDays <= 0) return 0;
  return Math.min(2, 1 + Math.floor((wateredDays / crop.days) * 2));
}

export const STAGE_NAMES = ['Sprout', 'Growing', 'Budding', 'READY'];
