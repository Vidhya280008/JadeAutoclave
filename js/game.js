/**
 * Core game loop and 2D canvas manager for JadeAutoclave.
 */
(function () {
  const { WIDTH, HEIGHT, FIXED_DT_MAX } = window.JadeConfig;

  class JadeAutoclaveGame {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.environment = new window.TerraceEnvironment(WIDTH, HEIGHT);
      this.platforms = new window.PlatformManager();
      this.valves = new window.ValveSystem();
      this.autoclave = new window.AutoclaveSystem(WIDTH * 0.5, 396);
      this.player = new window.Player(220, 396, WIDTH);
      this.running = false;
      this.lastTime = 0;
      this.rafId = null;

      // Dashboard state
      this.score = 0;
      this.pressure = 0.5;
      this.level = 1;
      this.traysDone = 0;
      this.traysTotal = 3;
      this.elapsed = 0;

      this.hud = {
        score: document.getElementById("hud-score"),
        pressure: document.getElementById("hud-pressure"),
        pressureFill: document.getElementById("pressure-fill"),
        level: document.getElementById("hud-level"),
        progressFill: document.getElementById("level-progress-fill"),
      };

      this.configureCanvasScale();
      this.updateDashboard();
      window.addEventListener("resize", () => this.configureCanvasScale());
      window.addEventListener("keydown", (e) => {
        if (this.running && e.key.toLowerCase() === "e") {
          this.valves.toggleNearest(this.player.x, this.player.y);
        }
      });
      this.canvas.addEventListener("click", (e) => {
        if (!this.running) return;
        const rect = this.canvas.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * WIDTH;
        const cy = ((e.clientY - rect.top) / rect.height) * HEIGHT;
        this.valves.toggleAtPoint(cx, cy);
      });
    }

    configureCanvasScale() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = WIDTH * dpr;
      this.canvas.height = HEIGHT * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame((now) => this.loop(now));
    }

    loop(now) {
      if (!this.running) return;

      const dt = Math.min((now - this.lastTime) / 1000, FIXED_DT_MAX);
      this.lastTime = now;

      this.update(dt);
      this.render();

      this.rafId = requestAnimationFrame((next) => this.loop(next));
    }

    update(dt) {
      this.elapsed += dt;
      this.environment.update(dt);
      this.platforms.update(dt);

      const prevY = this.player.y;
      this.player.update(dt);
      const landedOnPlatform = this.platforms.resolvePlayerCollision(this.player, prevY);
      if (!landedOnPlatform && this.player.y < this.player.groundY) {
        this.player.onGround = false;
      }

      const valveDelta = this.valves.update(dt);
      this.pressure = Math.max(0.05, Math.min(0.98, this.pressure + valveDelta));
      const result = this.autoclave.update(dt, this.pressure);
      this.traysDone = this.autoclave.completedCount;
      this.traysTotal = this.autoclave.totalCount;
      if (result.completedTray) {
        this.score += 150;
      } else if (result.inSafeBand && this.traysDone < this.traysTotal) {
        this.score += Math.round(dt * 12);
      }
      this.updateDashboard();
    }

    updateDashboard() {
      const pct = Math.round(Math.max(0, Math.min(1, this.pressure)) * 100);
      const progressPct = Math.round((this.traysDone / this.traysTotal) * 100);

      if (this.hud.score) this.hud.score.textContent = String(this.score);
      if (this.hud.pressure) this.hud.pressure.textContent = `${pct}%`;
      if (this.hud.pressureFill) this.hud.pressureFill.style.width = `${pct}%`;
      if (this.hud.level) {
        this.hud.level.textContent = `Level ${this.level} · ${this.traysDone}/${this.traysTotal} Trays`;
      }
      if (this.hud.progressFill) this.hud.progressFill.style.width = `${progressPct}%`;
    }

    render() {
      this.ctx.clearRect(0, 0, WIDTH, HEIGHT);
      this.environment.render(this.ctx);
      this.platforms.render(this.ctx);
      this.autoclave.render(this.ctx, this.pressure);
      this.valves.render(this.ctx, this.player);
      this.player.render(this.ctx);
    }
  }

  window.JadeAutoclaveGame = JadeAutoclaveGame;
})();
