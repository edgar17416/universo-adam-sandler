/** MODELO: jugador con monedas, personajes desbloqueados y récords por escenario. */
class Player extends User {
  constructor(name, pass, data = {}) {
    super(name, pass);
    this.coins = data.coins || 0;
    this.unlocked = data.unlocked || [1];
    this.sel = data.sel || 1;
    this.best = data.best || {};
  }
  get role() { return 'player'; }
  get homeTab() { return 'play'; }

  owns(characterId) { return this.unlocked.includes(characterId); }
  unlock(characterId) { if (!this.owns(characterId)) this.unlocked.push(characterId); this.sel = characterId; }
  select(characterId) { this.sel = characterId; }
  addCoins(n) { this.coins += n; }
  /** Gasta monedas. Devuelve false si no alcanza. */
  spend(n) { if (this.coins < n) return false; this.coins -= n; return true; }
  recordScore(scenarioId, score) { if (score > this.bestFor(scenarioId)) this.best[scenarioId] = score; }
  bestFor(scenarioId) { return this.best[scenarioId] || 0; }

  toJSON() {
    return { ...super.toJSON(), coins: this.coins, unlocked: this.unlocked, sel: this.sel, best: this.best };
  }
}
