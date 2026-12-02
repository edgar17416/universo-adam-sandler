/**
 * CONTROLADOR - CU002 Explorar películas y CU003 Guardar partida.
 * Maneja la partida en curso (puntaje y tiempo), crea el minijuego con el
 * Factory Method de Minigame y, al terminar, suma las monedas y guarda
 * (Explorar <<include>> Guardar partida).
 */
class GameController {
  constructor(repo, auth) {
    this.repo = repo;
    this.auth = auth;
    this.session = null;   // {scenario, score, time}
    this.minigame = null;
    this.onHud = null;     // la vista se registra aquí para ver puntaje/tiempo
    this.ui = { toast() {} };
  }

  get playing() { return this.session !== null; }
  get activeScenarios() { return this.repo.scenarios.filter(s => s.active); }

  /** CU002: elige un escenario y abre su partida. */
  start(scenarioId) {
    this.exit();
    const scenario = this.repo.getScenario(scenarioId);
    if (!scenario) return;
    this.session = { scenario, score: 0, time: Minigame.durationOf(scenario.kind) };
    this.repo.notify();
  }

  /** La vista llama esto cuando ya dibujó la arena. Aquí nace el minijuego. */
  launch(arena) {
    if (!this.session || this.minigame) return;
    this.minigame = Minigame.create(this.session.scenario.kind, arena, this);
    this.minigame.run();
  }

  addScore(v) {
    if (!this.session) return;
    this.session.score = Math.max(0, this.session.score + v);
    if (this.onHud) this.onHud(this.session);
  }

  tick() {
    if (!this.session) return;
    this.session.time--;
    if (this.onHud) this.onHud(this.session);
    if (this.session.time <= 0) this.finish();
  }

  /** CU003: termina la partida, suma monedas, guarda récord y persiste. */
  finish() {
    if (!this.session) return;
    const s = this.session;
    const player = this.auth.user;
    this._stop();
    this.session = null;
    player.addCoins(s.score);
    player.recordScore(s.scenario.id, s.score);
    this.repo.save();
    this.repo.notify();
    this.ui.toast(`Fin: ${s.score} puntos, +${s.score} 🪙 (partida guardada)`);
  }

  /** CU003: botón "Guardar partida" durante el juego. */
  saveGame() {
    this.repo.save();
    this.ui.toast('Partida guardada');
  }

  /** Sale de la partida sin dar monedas. */
  exit() {
    this._stop();
    this.session = null;
  }

  _stop() {
    if (this.minigame) { this.minigame.stop(); this.minigame = null; }
  }
}
