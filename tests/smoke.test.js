const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");

const requiredFiles = [
  "index.html",
  "assets/logo.svg",
  "css/style.css",
  "js/config.js",
  "js/environment.js",
  "js/platforms.js",
  "js/valves.js",
  "js/autoclave.js",
  "js/player.js",
  "js/game.js",
  "js/main.js",
];

// 1. Verify required project files exist
for (const rel of requiredFiles) {
  const fullPath = path.join(root, rel);
  assert.ok(fs.existsSync(fullPath), `Missing required file: ${rel}`);
}

// 2. Verify index.html links CSS, logo, canvas, and JS scripts in load order
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert.ok(html.includes('href="css/style.css"'), "index.html must link css/style.css");
assert.ok(html.includes('src="assets/logo.svg"'), "index.html must display assets/logo.svg");
assert.ok(html.includes('id="game-canvas"'), "index.html must contain #game-canvas");
assert.ok(html.includes('id="main-menu"'), "index.html must contain #main-menu");
assert.ok(html.includes('id="btn-play"'), "index.html must contain #btn-play");
assert.ok(html.includes('id="btn-settings"'), "index.html must contain #btn-settings");
assert.ok(html.includes('id="hud-score"'), "index.html must contain #hud-score");
assert.ok(html.includes('id="hud-pressure"'), "index.html must contain #hud-pressure");
assert.ok(html.includes('id="pressure-fill"'), "index.html must contain #pressure-fill");
assert.ok(html.includes('id="hud-level"'), "index.html must contain #hud-level");
assert.ok(html.includes('id="level-progress-fill"'), "index.html must contain #level-progress-fill");

const scriptOrder = ["js/config.js", "js/environment.js", "js/platforms.js", "js/valves.js", "js/autoclave.js", "js/player.js", "js/game.js", "js/main.js"];
let lastIndex = -1;
for (const script of scriptOrder) {
  const idx = html.indexOf(`src="${script}"`);
  assert.ok(idx > lastIndex, `Script out of order or missing in index.html: ${script}`);
  lastIndex = idx;
}

// 3. Verify config.js evaluates cleanly and has valid dimensions & pressure band
const sandbox = { window: {} };
vm.createContext(sandbox);
const configCode = fs.readFileSync(path.join(root, "js/config.js"), "utf8");
vm.runInContext(configCode, sandbox);

const cfg = sandbox.window.JadeConfig;
assert.ok(cfg, "window.JadeConfig must be defined");
assert.ok(cfg.WIDTH > 0 && cfg.HEIGHT > 0, "Canvas dimensions must be positive");
assert.ok(
  cfg.PRESSURE_BAND.safeMin > 0 &&
    cfg.PRESSURE_BAND.safeMin < cfg.PRESSURE_BAND.safeMax &&
    cfg.PRESSURE_BAND.safeMax < 1,
  "PRESSURE_BAND must satisfy 0 < safeMin < safeMax < 1"
);

console.log("PASS: All Phase 02 smoke tests passed.");
