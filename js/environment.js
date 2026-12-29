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
      this.drawAncientTemple(ctx);
      this.drawTerraces(ctx);
      this.drawImperialGate(ctx);
      this.drawJadeStructures(ctx);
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

      // Soft imperial moon glow behind the mist
      const moonGrad = ctx.createRadialGradient(740, 95, 10, 740, 95, 110);
      moonGrad.addColorStop(0, "rgba(231, 224, 198, 0.5)");
      moonGrad.addColorStop(0.4, "rgba(140, 230, 201, 0.14)");
      moonGrad.addColorStop(1, "rgba(140, 230, 201, 0)");
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(740, 95, 110, 0, Math.PI * 2);
      ctx.fill();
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

    drawAncientTemple(ctx) {
      // Distant curved-roof pagoda silhouette on the upper terrace
      const tx = 650;
      const baseY = 232;
      ctx.fillStyle = "#1b332f";

      // Two tiered roofs
      for (let i = 0; i < 2; i++) {
        const w = 112 - i * 28;
        const h = 24;
        const y = baseY - i * 32;
        ctx.fillRect(tx - w * 0.32, y - 16, w * 0.64, 24);
        ctx.beginPath();
        ctx.moveTo(tx - w * 0.55, y - 14);
        ctx.quadraticCurveTo(tx, y - 28 - (i === 1 ? 8 : 0), tx + w * 0.55, y - 14);
        ctx.lineTo(tx + w * 0.4, y - 14 + h * 0.25);
        ctx.lineTo(tx - w * 0.4, y - 14 + h * 0.25);
        ctx.closePath();
        ctx.fill();
      }

      // Spire
      ctx.fillStyle = COLORS.brassDark;
      ctx.fillRect(tx - 2, baseY - 78, 4, 24);
    }

    drawImperialGate(ctx) {
      // Twin carved stone pillars framing the left-mid terrace
      const gx = 305;
      ctx.fillStyle = "#4c4a42";
      ctx.fillRect(gx - 58, 178, 14, 134);
      ctx.fillRect(gx + 44, 178, 14, 134);

      // Curved lintel beams
      ctx.fillStyle = COLORS.jadeDark;
      ctx.fillRect(gx - 74, 168, 148, 12);
      ctx.fillStyle = COLORS.brass;
      ctx.fillRect(gx - 66, 184, 132, 6);

      // Hanging lantern glow
      ctx.fillStyle = "rgba(231, 201, 133, 0.25)";
      ctx.beginPath();
      ctx.arc(gx, 206, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e7c985";
      ctx.beginPath();
      ctx.roundRect(gx - 5, 198, 10, 14, 3);
      ctx.fill();
    }

    drawJadeStructures(ctx) {
      // Jade obelisk markers on left and right terrace corners
      const obelisks = [64, 886];
      obelisks.forEach((ox) => {
        ctx.fillStyle = COLORS.jadeDark;
        ctx.beginPath();
        ctx.moveTo(ox - 12, 310);
        ctx.lineTo(ox - 8, 250);
        ctx.lineTo(ox, 234);
        ctx.lineTo(ox + 8, 250);
        ctx.lineTo(ox + 12, 310);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = COLORS.jadeLight;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Inlaid jade medallions along the foreground terrace wall
      [220, 480, 740].forEach((mx) => {
        ctx.fillStyle = COLORS.jadeMid;
        ctx.beginPath();
        ctx.arc(mx, 442, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = COLORS.brass;
        ctx.lineWidth = 2;
        ctx.stroke();
      });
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
