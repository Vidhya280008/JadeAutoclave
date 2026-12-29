/**
 * Bootstrap entry point and main menu wiring for JadeAutoclave.
 */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) {
    console.error("JadeAutoclave: #game-canvas element not found.");
    return;
  }

  const game = new window.JadeAutoclaveGame(canvas);
  game.render();

  const mainMenu = document.getElementById("main-menu");
  const menuActions = document.getElementById("menu-actions");
  const settingsPanel = document.getElementById("settings-panel");
  const statusBadge = document.getElementById("hud-status");
  const btnPlay = document.getElementById("btn-play");
  const btnSettings = document.getElementById("btn-settings");
  const btnBack = document.getElementById("btn-back");

  if (btnPlay) {
    btnPlay.addEventListener("click", () => {
      if (mainMenu) mainMenu.classList.add("is-hidden");
      if (statusBadge) statusBadge.textContent = "Playing";
      game.start();
    });
  }

  if (btnSettings && menuActions && settingsPanel) {
    btnSettings.addEventListener("click", () => {
      menuActions.hidden = true;
      settingsPanel.hidden = false;
    });
  }

  if (btnBack && menuActions && settingsPanel) {
    btnBack.addEventListener("click", () => {
      settingsPanel.hidden = true;
      menuActions.hidden = false;
    });
  }
});
