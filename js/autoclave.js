/**
 * Jade-tablet autoclave assembly and sealed sterilization trays.
 * When autoclave pressure stays within the safe band, the active sealed tray
 * sterilizes until complete, awarding bonus score and advancing progress.
 */
(function () {
  const { COLORS, PRESSURE_BAND } = window.JadeConfig;

  class AutoclaveSystem {
    constructor(centerX, baseY) {
      this.cx = centerX;
      this.baseY = baseY;
      this.trays = [
        { id: 1, label: "Tray I", progress: 0, sterilized: false },
        { id: 2, label: "Tray II", progress: 0, sterilized: false },
        { id: 3, label: "Tray III", progress: 0, sterilized: false },
      ];
      this.activeIndex = 0;
    }

    get completedCount() {
      return this.trays.filter((t) => t.sterilized).length;
    }

    get totalCount() {
      return this.trays.length;
    }

    update(dt, pressure) {
      const inSafeBand =
        pressure >= PRESSURE_BAND.safeMin && pressure <= PRESSURE_BAND.safeMax;
      const active = this.trays[this.activeIndex];
      if (!active || active.sterilized) return { completedTray: false, inSafeBand };

      if (inSafeBand) {
        active.progress = Math.min(1, active.progress + dt * 0.25);
        if (active.progress >= 1) {
          active.sterilized = true;
          this.activeIndex = Math.min(this.trays.length - 1, this.activeIndex + 1);
          return { completedTray: true, inSafeBand };
        }
      }
      return { completedTray: false, inSafeBand };
    }

    render(ctx, pressure) {
      const inSafeBand =
        pressure >= PRESSURE_BAND.safeMin && pressure <= PRESSURE_BAND.safeMax;

      // Jade-tablet rune glow around the autoclave bay
      ctx.save();
      ctx.strokeStyle = inSafeBand ? COLORS.jadeLight : "#c97a5e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(this.cx - 72, this.baseY - 90, 144, 62, 6);
      ctx.stroke();

      // Render sealed sterilization trays inside the bay
      const trayW = 38;
      const trayH = 26;
      const startX = this.cx - 60;
      const trayY = this.baseY - 72;

      this.trays.forEach((tray, i) => {
        const tx = startX + i * 42;
        ctx.fillStyle = tray.sterilized
          ? COLORS.jadeLight
          : i === this.activeIndex
          ? "#e7c985"
          : COLORS.trayMetal;
        ctx.beginPath();
        ctx.roundRect(tx, trayY, trayW, trayH, 4);
        ctx.fill();

        ctx.strokeStyle = COLORS.brassDark;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Progress bar inside active tray
        if (!tray.sterilized && tray.progress > 0) {
          ctx.fillStyle = COLORS.jadeDark;
          ctx.fillRect(tx + 3, trayY + trayH - 7, (trayW - 6) * tray.progress, 4);
        }
      });

      // Status caption above the autoclave
      ctx.fillStyle = inSafeBand ? COLORS.jadeLight : "#e7c985";
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = "center";
      const msg =
        this.completedCount === this.totalCount
          ? "All Trays Sterilized"
          : inSafeBand
          ? "Sterilizing Sealed Tray..."
          : "Adjust Steam to Safe Band";
      ctx.fillText(msg, this.cx, this.baseY - 138);
      ctx.restore();
    }
  }

  window.AutoclaveSystem = AutoclaveSystem;
})();
