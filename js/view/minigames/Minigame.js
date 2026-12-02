/**
 * CLASE ABSTRACTA Minigame (VISTA).
 *  - Patrón TEMPLATE METHOD: run() define el esqueleto (setup + reloj) y cada
 *    minijuego implementa el paso setup() (y opcionalmente teardown()).
 *  - Patrón STRATEGY: cada subclase es un comportamiento de juego intercambiable.
 *  - Patrón FACTORY METHOD: Minigame.create(kind, ...) decide qué subclase crear
 *    consultando el registro (cada subclase se registra al final de su archivo).
 */
class Minigame {
  constructor(arena, ctrl) {
    if (new.target === Minigame) throw new TypeError('Minigame es una clase abstracta: no se puede instanciar');
    this.arena = arena;
    this.ctrl = ctrl;
    this._intervals = [];
    this._timeouts = [];
  }

  // ---------- Factory Method / registro ----------
  static register(kind, cls) { Minigame.registry.set(kind, cls); }
  static classOf(kind) { return Minigame.registry.get(kind) || Minigame.registry.get('click'); }
  static create(kind, arena, ctrl) { const C = Minigame.classOf(kind); return new C(arena, ctrl); }
  static durationOf(kind) { return Minigame.classOf(kind).duration; }
  static describe(kind) { return Minigame.classOf(kind).description; }
  static get duration() { return 20; }
  static get description() { throw new Error('Minigame.description debe ser implementado'); }

  // ---------- Template Method ----------
  run() {
    this.setup();
    this.every(() => this.ctrl.tick(), 1000);
  }
  /** Paso abstracto: cada minijuego prepara su arena y sus eventos. */
  setup() { throw new Error('Minigame.setup() debe ser implementado por la subclase'); }
  /** Paso opcional: limpiar listeners al terminar. */
  teardown() {}

  stop() {
    this._intervals.forEach(clearInterval);
    this._timeouts.forEach(clearTimeout);
    this._intervals = [];
    this._timeouts = [];
    this.teardown();
  }

  // ---------- Utilidades comunes ----------
  every(fn, ms) { this._intervals.push(setInterval(fn, ms)); }
  after(fn, ms) { this._timeouts.push(setTimeout(fn, ms)); }
  add(points) { this.ctrl.addScore(points); }
  finishNow() { this.ctrl.finish(); }

  /** Crea un objeto tocable en una posición aleatoria de la arena. */
  makeTarget(emoji) {
    const b = document.createElement('button');
    b.className = 't';
    b.textContent = emoji;
    b.style.left = Math.random() * (this.arena.clientWidth - 50) + 'px';
    b.style.top = Math.random() * (this.arena.clientHeight - 90) + 'px';
    b.setAttribute('aria-label', 'objeto');
    this.arena.appendChild(b);
    return b;
  }
}
Minigame.registry = new Map();
