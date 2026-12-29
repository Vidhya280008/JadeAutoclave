/**
 * Static stone platforms and horizontally moving terrace platforms
 * with one-way top-surface collision resolution.
 */
(function () {
  const { COLORS } = window.JadeConfig;

  class PlatformManager {
    constructor() {
      this.platforms = [
        // Static stone platforms
        { x: 90, y: 326, w: 150, h: 16, moving: false },
        { x: 710, y: 326, w: 150, h: 16, moving: false },
        // Moving jade-trimmed terrace bridge platforms
        { x: 310, y: 278, w: 120, h: 16, moving: true, baseX: 310, range: 60, speed: 1.1, phase: 0, dx: 0 },
        { x: 540, y: 256, w: 120, h: 16, moving: true, baseX: 540, range: 55, speed: 0.95, phase: Math.PI, dx: 0 },
      ];
      this.time = 0;
    }

    update(dt) {
      this.time += dt;
      for (const p of this.platforms) {
        if (!p.moving) {
          p.dx = 0;
          continue;
        }
        const prevX = p.x;
        p.x = p.baseX + Math.sin(this.time * p.speed + p.phase) * p.range;
        p.dx = p.x - prevX;
      }
    }

    resolvePlayerCollision(player, prevY) {
      if (player.vy < 0) return false;
      const halfW = player.width * 0.5;

      for (const p of this.platforms) {
        const withinX = player.x + halfW > p.x && player.x - halfW < p.x + p.w;
        const crossedTop = prevY <= p.y + 4 && player.y >= p.y;
        if (withinX && crossedTop) {
          if (!player.onGround && player.vy > 120) {
            player.squash = 0.2;
          }
          player.y = p.y;
          player.vy = 0;
          player.onGround = true;
          if (p.moving) {
            player.x += p.dx;
          }
          return true;
        }
      }
      return false;
    }

    render(ctx) {
      for (const p of this.platforms) {
        // Drop shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
        ctx.fillRect(p.x + 3, p.y + 5, p.w, p.h);

        // Carved stone body
        ctx.fillStyle = p.moving ? COLORS.jadeDark : COLORS.terraceStone;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 4);
        ctx.fill();

        // Top trim edge
        ctx.fillStyle = p.moving ? COLORS.brass : COLORS.terraceTrim;
        ctx.fillRect(p.x + 2, p.y, p.w - 4, 4);
      }
    }
  }

  window.PlatformManager = PlatformManager;
})();
