/**
 * CONTROLADOR - CU005 Administrar contenido.
 * El administrador muestra/oculta/agrega/elimina escenarios y cambia precios.
 */
class AdminController {
  constructor(repo) {
    this.repo = repo;
    this.ui = { toast() {} };
  }

  toggleScenario(id) {
    const s = this.repo.getScenario(id);
    if (!s) return;
    s.toggle();
    this.repo.save();
    this.repo.notify();
  }

  removeScenario(id) {
    this.repo.removeScenario(id);
    this.repo.save();
    this.repo.notify();
  }

  addScenario(name, emoji, game) {
    name = String(name).trim();
    if (!name) return { ok: false, message: 'Escribe un nombre' };
    this.repo.addScenario(new Scenario(Date.now(), name, emoji || '🎬', true, game));
    this.repo.save();
    this.repo.notify();
    return { ok: true };
  }

  setPrice(characterId, value) {
    const c = this.repo.getCharacter(characterId);
    if (!c) return;
    c.price = Math.max(0, +value || 0);
    this.repo.save();
  }
}
