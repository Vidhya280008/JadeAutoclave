/**
 * Bootstrap entry point for JadeAutoclave.
 */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) {
    console.error("JadeAutoclave: #game-canvas element not found.");
    return;
  }

  const game = new window.JadeAutoclaveGame(canvas);
  game.start();
});
