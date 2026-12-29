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
      this.running = false;
      this.lastTime = 0;
      this.rafId = null;

      this.configureCanvasScale();
      window.addEventListener("resize", () => this.configureCanvasScale());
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
      this.environment.update(dt);
    }

    render() {
      this.ctx.clearRect(0, 0, WIDTH, HEIGHT);
      this.environment.render(this.ctx);
    }
  }

  window.JadeAutoclaveGame = JadeAutoclaveGame;
})();
