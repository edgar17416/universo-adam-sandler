/** MODELO: escenario (película) con su minijuego asociado. */
class Scenario {
  constructor(id, name, emoji, active = true, game = null) {
    this.id = id;
    this.name = name;
    this.emoji = emoji;
    this.active = !!active;
    this.game = game; // tipo de minijuego elegido por el admin (opcional)
  }
  /** Tipo de minijuego: el elegido por el admin o el predeterminado del escenario. */
  get kind() { return this.game || Scenario.DEFAULT_KINDS[this.id] || 'click'; }
  toggle() { this.active = !this.active; }
  toJSON() {
    const o = { id: this.id, n: this.name, e: this.emoji, on: this.active ? 1 : 0 };
    if (this.game) o.g = this.game;
    return o;
  }
  static fromJSON(d) { return new Scenario(d.id, d.n, d.e, d.on, d.g || null); }
}
Scenario.DEFAULT_KINDS = { 1: 'golf', 2: 'quiz', 3: 'run', 4: 'whack' };
