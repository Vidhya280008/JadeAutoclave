/**
 * Renders the 2D imperial terrace garden environment on the game canvas.
 * Phase 01 establishes the sky, stepped terraces, autoclave plinth,
 * stone counterweight column, and drifting garden fog layer.
 */
(function () {
  const { COLORS } = window.JadeConfig;

  class TerraceEnvironment {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.fogOffset = 0;
      this.fogBands = [
        { y: 150, height: 60, speed: 12, alpha: 0.12 },
        { y: 235, height: 80, speed: 18, alpha: 0.1 },
        { y: 315, height: 70, speed: 9, alpha: 0.08 },
      ];
    }

    update(dt) {
      this.fogOffset += dt;
    }

    render(ctx) {
      this.drawSky(ctx);
      this.drawDistantHills(ctx);
      this.drawTerraces(ctx);
      this.drawAutoclavePlinth(ctx);
      this.drawCounterweightPillar(ctx);
      this.drawDriftingFog(ctx);
    }

    drawSky(ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, this.height * 0.65);
      grad.addColorStop(0, COLORS.skyTop);
      grad.addColorStop(1, COLORS.skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    drawDistantHills(ctx) {
      ctx.fillStyle = COLORS.distantHill;
      ctx.beginPath();
      ctx.moveTo(0, 290);
      ctx.quadraticCurveTo(180, 190, 380, 260);
      ctx.quadraticCurveTo(610, 160, 820, 240);
      ctx.quadraticCurveTo(910, 210, this.width, 255);
      ctx.lineTo(this.width, this.height);
      ctx.lineTo(0, this.height);
      ctx.closePath();
      ctx.fill();
    }

    drawTerraces(ctx) {
      // Far upper terrace
      ctx.fillStyle = COLORS.terraceShadow;
      ctx.fillRect(0, 310, this.width, 230);

      // Stepped stone ledges
      const steps = [
        { y: 310, h: 12, color: COLORS.terraceTrim },
        { y: 322, h: 48, color: COLORS.terraceStone },
        { y: 370, h: 14, color: COLORS.terraceTrim },
        { y: 384, h: 156, color: "#6f6c61" },
      ];

      steps.forEach((step) => {
        ctx.fillStyle = step.color;
        ctx.fillRect(0, step.y, this.width, step.h);
      });

      // Jade garden planters along the far terrace
      const planters = [110, 260, 700, 840];
      planters.forEach((x) => {
        ctx.fillStyle = COLORS.jadeDark;
        ctx.fillRect(x - 28, 286, 56, 24);
        ctx.fillStyle = COLORS.jadeMid;
        ctx.beginPath();
        ctx.arc(x - 10, 282, 16, 0, Math.PI * 2);
        ctx.arc(x + 10, 280, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.jadeLight;
        ctx.beginPath();
        ctx.arc(x, 274, 12, 0, Math.PI * 2);
        ctx.fill();
      });

      // Far-side target indicator placeholder post
      ctx.fillStyle = COLORS.brassDark;
      ctx.fillRect(805, 225, 10, 85);
      ctx.fillStyle = COLORS.jadeLight;
      ctx.beginPath();
      ctx.arc(810, 220, 11, 0, Math.PI * 2);
      ctx.fill();
    }

    drawAutoclavePlinth(ctx) {
      const cx = this.width * 0.5;
      const baseY = 396;

      // Stone plinth
      ctx.fillStyle = COLORS.terraceTrim;
      ctx.fillRect(cx - 140, baseY, 280, 18);
      ctx.fillStyle = COLORS.terraceShadow;
      ctx.fillRect(cx - 125, baseY + 18, 250, 32);

      // Jade-tablet autoclave vessel silhouette
      ctx.fillStyle = COLORS.jadeDark;
      ctx.beginPath();
      ctx.roundRect(cx - 95, baseY - 128, 190, 128, [24, 24, 6, 6]);
      ctx.fill();

      ctx.strokeStyle = COLORS.brass;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Sealed tray bay window
      ctx.fillStyle = COLORS.trayMetal;
      ctx.fillRect(cx - 64, baseY - 82, 128, 46);
      ctx.strokeStyle = COLORS.brassDark;
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - 64, baseY - 82, 128, 46);

      // Center jade tablet emblem
      ctx.fillStyle = COLORS.jadeLight;
      ctx.fillRect(cx - 18, baseY - 114, 36, 18);
    }

    drawCounterweightPillar(ctx) {
      const px = 155;
      const py = 250;

      // Support beam
      ctx.fillStyle = COLORS.terraceShadow;
      ctx.fillRect(px, py, 16, 146);
      ctx.fillRect(px - 22, py, 60, 12);

      // Hanging stone counterweight placeholder
      ctx.fillStyle = COLORS.terraceStone;
      ctx.fillRect(px - 14, py + 42, 44, 52);
      ctx.strokeStyle = "#413f38";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px - 4, py + 52);
      ctx.lineTo(px + 10, py + 68);
      ctx.lineTo(px + 4, py + 86);
      ctx.stroke();
    }

    drawDriftingFog(ctx) {
      this.fogBands.forEach((band, index) => {
        const drift = ((this.fogOffset * band.speed) % (this.width + 260)) - 260;
        const grad = ctx.createLinearGradient(0, band.y, 0, band.y + band.height);
        grad.addColorStop(0, "rgba(218, 232, 227, 0)");
        grad.addColorStop(0.5, `rgba(218, 232, 227, ${band.alpha})`);
        grad.addColorStop(1, "rgba(218, 232, 227, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(drift, band.y, 460 + index * 60, band.height);
        ctx.fillRect(drift + this.width * 0.65, band.y, 420, band.height);
      });
    }
  }

  window.TerraceEnvironment = TerraceEnvironment;
})();
