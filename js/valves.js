/**
 * Interactive brass steam valves around the jade-tablet autoclave.
 * Press E near a valve (or click it) to toggle steam activation.
 */
(function () {
  const { COLORS } = window.JadeConfig;

  class ValveSystem {
    constructor() {
      this.valves = [
        { id: "intake", label: "Intake [E]", x: 335, y: 360, open: false, angle: 0, rate: 0.22 },
        { id: "vent", label: "Vent [E]", x: 625, y: 360, open: false, angle: 0, rate: -0.24 },
      ];
      this.puffs = [];
    }

    toggleNearest(px, py, maxDist = 72) {
      let best = null;
      let bestDist = maxDist;
      for (const v of this.valves) {
        const d = Math.hypot(px - v.x, py - v.y);
        if (d <= bestDist) {
          bestDist = d;
          best = v;
        }
      }
      if (best) {
        best.open = !best.open;
        return best;
      }
      return null;
    }

    toggleAtPoint(cx, cy, radius = 34) {
      for (const v of this.valves) {
        if (Math.hypot(cx - v.x, cy - v.y) <= radius) {
          v.open = !v.open;
          return v;
        }
      }
      return null;
    }

    update(dt) {
      let netPressureDelta = 0;

      for (const v of this.valves) {
        if (v.open) {
          v.angle += dt * 3.2;
          netPressureDelta += v.rate * dt;
          if (Math.random() < dt * 14) {
            this.puffs.push({
              x: v.x + (Math.random() - 0.5) * 14,
              y: v.y - 18,
              vx: (Math.random() - 0.5) * 18,
              vy: -38 - Math.random() * 28,
              r: 6 + Math.random() * 6,
              alpha: 0.55,
            });
          }
        }
      }

      for (let i = this.puffs.length - 1; i >= 0; i--) {
        const p = this.puffs[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.r += dt * 10;
        p.alpha -= dt * 0.65;
        if (p.alpha <= 0) this.puffs.splice(i, 1);
      }

      return netPressureDelta;
    }

    render(ctx, player) {
      // Rising steam puffs
      for (const p of this.puffs) {
        ctx.fillStyle = `rgba(220, 236, 231, ${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Valves
      for (const v of this.valves) {
        // Pipe stem
        ctx.fillStyle = COLORS.brassDark;
        ctx.fillRect(v.x - 5, v.y, 10, 36);

        // Glow ring when open
        if (v.open) {
          ctx.fillStyle = v.rate > 0 ? "rgba(94, 194, 166, 0.25)" : "rgba(231, 201, 133, 0.25)";
          ctx.beginPath();
          ctx.arc(v.x, v.y, 26, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rotating brass wheel
        ctx.save();
        ctx.translate(v.x, v.y);
        ctx.rotate(v.angle);
        ctx.strokeStyle = v.open ? COLORS.jadeLight : COLORS.brass;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI * 0.5);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(18, 0);
          ctx.stroke();
        }
        ctx.restore();

        // Nearby interaction prompt
        if (player && Math.hypot(player.x - v.x, player.y - v.y) <= 72) {
          ctx.fillStyle = "rgba(11, 22, 20, 0.8)";
          ctx.beginPath();
          ctx.roundRect(v.x - 38, v.y - 46, 76, 20, 4);
          ctx.fill();
          ctx.fillStyle = "#e7c985";
          ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = "center";
          ctx.fillText(v.open ? "Close [E]" : v.label, v.x, v.y - 32);
        }
      }
    }
  }

  window.ValveSystem = ValveSystem;
})();
