/**
 * MODELO: GameRepository.
 *  - Patrón SINGLETON: una sola instancia (GameRepository.getInstance()).
 *  - Patrón REPOSITORY: único punto de acceso a los datos (localStorage).
 *  - Patrón OBSERVER: es el "sujeto"; las vistas (IObserver) se suscriben y
 *    reciben update() cada vez que se llama notify().
 */
class GameRepository {
  constructor() {
    if (GameRepository._instance) throw new Error('Usa GameRepository.getInstance()');
    this.users = new Map();
    this.scenarios = [];
    this.characters = [];
    this.observers = [];
    this.load();
  }

  static getInstance() {
    if (!GameRepository._instance) GameRepository._instance = new GameRepository();
    return GameRepository._instance;
  }

  static defaults() {
    return {
      users: { admin: { pass: 'admin123', role: 'admin' } },
      scen: [
        { id: 1, n: 'Campo de golf de Happy', e: '⛳', on: 1 },
        { id: 2, n: 'Universidad de Billy', e: '📚', on: 1 },
        { id: 3, n: 'Estadio del Aguador', e: '🏈', on: 1 },
        { id: 4, n: 'Mundo de Nicky', e: '😈', on: 1 }],
      chars: [
        { id: 1, n: 'Happy', p: 0, s: { skin: '#f1c27d', hair: '#5a3a1e', shirt: '#e8e8e8', pants: '#2e7d32' } },
        { id: 2, n: 'Billy', p: 3, s: { skin: '#e9b988', hair: '#3b2a1a', shirt: '#3f6fb5', pants: '#555' } },
        { id: 3, n: 'Bobby', p: 5, s: { skin: '#d9a273', hair: '#222', shirt: '#c0392b', pants: '#ddd' } },
        { id: 4, n: 'Nicky', p: 8, s: { skin: '#e07a5f', hair: '#111', shirt: '#6a2c91', pants: '#222' } },
        { id: 5, n: 'Hubie', p: 10, s: { skin: '#f1c27d', hair: '#8a6a3a', shirt: '#2e8b57', pants: '#394a6b' } }]
    };
  }

  load() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem('sandler')); } catch (e) { data = null; }
    if (!data || !data.users || !Array.isArray(data.scen) || !Array.isArray(data.chars)) data = GameRepository.defaults();
    this.users = new Map(Object.entries(data.users).map(([n, d]) => [n, User.fromJSON(n, d)]));
    this.scenarios = data.scen.map(Scenario.fromJSON);
    this.characters = data.chars.map(Character.fromJSON);
  }

  save() {
    const data = {
      users: Object.fromEntries([...this.users].map(([n, u]) => [n, u.toJSON()])),
      scen: this.scenarios.map(s => s.toJSON()),
      chars: this.characters.map(c => c.toJSON())
    };
    try { localStorage.setItem('sandler', JSON.stringify(data)); } catch (e) { /* sin almacenamiento */ }
  }

  // ---- usuarios ----
  getUser(name) { return this.users.get(name) || null; }
  addUser(user) { this.users.set(user.name, user); }

  // ---- personajes ----
  getCharacter(id) { return this.characters.find(c => c.id == id) || null; }
  /** Personaje que el jugador tiene en uso (con respaldo si el guardado es inválido). */
  characterOf(player) {
    return this.getCharacter(player.sel) || this.getCharacter(player.unlocked[0]) || this.characters[0];
  }

  // ---- escenarios ----
  getScenario(id) { return this.scenarios.find(s => s.id == id) || null; }
  addScenario(s) { this.scenarios.push(s); }
  removeScenario(id) { this.scenarios = this.scenarios.filter(s => s.id != id); }

  // ---- Observer ----
  subscribe(observer) { this.observers.push(observer); }
  unsubscribe(observer) { this.observers = this.observers.filter(o => o !== observer); }
  notify() { this.observers.forEach(o => o.update()); }
}
GameRepository._instance = null;
