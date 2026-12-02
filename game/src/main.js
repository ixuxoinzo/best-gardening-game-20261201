// Sunpetal Hollow — bootstrap and game loop.
// One clear job: wire the canvas, the state, the input and the renderer.

import { newGame } from './state.js';
import { drawGame } from './render.js';
import { canvasClicked, keyPressed } from './input.js';
import { shotState } from './shots.js';
import { VIEW_W, VIEW_H } from './layout.js';

const canvas = document.getElementById('garden');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const state = shotName ? shotState(shotName) : newGame();

const cursor = { x: -100, y: -100 };
// In a staged screenshot the can rests over a bed, so the watering can in
// hand is visible in the render exactly as a player would see it.
if (shotName && state.tool === 'water') {
  cursor.x = 790;
  cursor.y = 215;
}

function toCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('click', (event) => {
  const pos = toCanvasCoords(event);
  canvasClicked(state, pos.x, pos.y);
});

canvas.addEventListener('mousemove', (event) => {
  const pos = toCanvasCoords(event);
  cursor.x = pos.x;
  cursor.y = pos.y;
});

canvas.addEventListener('mouseleave', () => {
  cursor.x = -100;
  cursor.y = -100;
});

document.addEventListener('keydown', (event) => {
  if (event.key === ' ') event.preventDefault();
  keyPressed(state, event.key);
});

function frame() {
  drawGame(ctx, state, cursor);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);

// Exposed for playtesting and screenshots: the real game state, live.
window.sunpetalHollow = { state, canvasClicked, keyPressed };
