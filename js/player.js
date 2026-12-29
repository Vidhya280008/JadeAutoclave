/**
 * Playable imperial terrace custodian character with movement,
 * jumping, gravity, and landing squash-and-stretch feedback.
 */
(function () {
  const { COLORS } = window.JadeConfig;

  class Player {
    constructor(x, groundY, worldWidth) {
      this.x = x;
      this.groundY = groundY;
      this.y = groundY;
      this.worldWidth = worldWidth;

      this.width = 28;
      this.height = 46;
      this.vx = 0;
      this.vy = 0;
      this.speed = 230;
      this.jumpVelocity = -440;
      this.gravity = 1150;

      this.onGround = true;
      this.facing = 1;
      this.squash = 0;
      this.keys = new Set();

      this.bindInput();
    }

    bindInput() {
      if (typeof window === "undefined") return;
      window.addEventListener("keydown", (e) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space", " "].includes(e.key)) {
          e.preventDefault();
        }
        this.keys.add(e.key.toLowerCase());
      });

      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.key.toLowerCase());
      });
    }

    update(dt) {
      const left = this.keys.has("arrowleft") || this.keys.has("a");
      const right = this.keys.has("arrowright") || this.keys.has("d");
      const jump = this.keys.has("arrowup") || this.keys.has("w") || this.keys.has(" ");

      this.vx = 0;
      if (left) {
        this.vx -= this.speed;
        this.facing = -1;
      }
      if (right) {
        this.vx += this.speed;
        this.facing = 1;
      }

      if (jump && this.onGround) {
        this.vy = this.jumpVelocity;
        this.onGround = false;
        this.squash = -0.18;
      }

      this.x += this.vx * dt;
      this.vy += this.gravity * dt;
      this.y += this.vy * dt;

      // Clamp horizontally to terrace bounds
      const halfW = this.width * 0.5;
      if (this.x < halfW + 12) this.x = halfW + 12;
      if (this.x > this.worldWidth - halfW - 12) this.x = this.worldWidth - halfW - 12;

      // Ground landing detection
      if (this.y >= this.groundY) {
        if (!this.onGround && this.vy > 120) {
          this.squash = 0.22;
        }
        this.y = this.groundY;
        this.vy = 0;
        this.onGround = true;
      }

      // Recover squash-and-stretch smoothly
      this.squash *= Math.max(0, 1 - dt * 10);
    }

    render(ctx) {
      const scaleX = 1 + this.squash;
      const scaleY = 1 - this.squash;

      ctx.save();
      ctx.translate(this.x, this.y);

      // Soft ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 18 * Math.max(0.5, 1 - (this.groundY - this.y) / 220), 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.scale(this.facing * scaleX, scaleY);

      // Jade robe body
      ctx.fillStyle = COLORS.jadeMid;
      ctx.beginPath();
      ctx.roundRect(-13, -34, 26, 34, [8, 8, 3, 3]);
      ctx.fill();

      // Brass waist sash
      ctx.fillStyle = COLORS.brass;
      ctx.fillRect(-13, -18, 26, 4);

      // Head
      ctx.fillStyle = "#e7dcc7";
      ctx.beginPath();
      ctx.arc(0, -40, 8, 0, Math.PI * 2);
      ctx.fill();

      // Imperial conical bamboo/jade hat
      ctx.fillStyle = COLORS.jadeDark;
      ctx.beginPath();
      ctx.moveTo(-15, -43);
      ctx.lineTo(0, -55);
      ctx.lineTo(15, -43);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = COLORS.brass;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Facing eye indicator
      ctx.fillStyle = "#162622";
      ctx.fillRect(3, -42, 2.5, 2.5);

      ctx.restore();
    }
  }

  window.Player = Player;
})();
