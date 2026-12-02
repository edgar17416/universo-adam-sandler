/**
 * CLASE ABSTRACTA User (MODELO).
 * Define lo común a Player y AdminUser. No se puede instanciar directamente.
 * Incluye un Factory Method estático (fromJSON) que decide qué subclase crear.
 */
class User {
  constructor(name, pass) {
    if (new.target === User) throw new TypeError('User es una clase abstracta: no se puede instanciar');
    this.name = name;
    this.pass = pass;
  }
  /** Rol del usuario ('player' | 'admin'). Abstracto. */
  get role() { throw new Error('User.role debe ser implementado por la subclase'); }
  /** Pestaña inicial al iniciar sesión. Abstracto. */
  get homeTab() { throw new Error('User.homeTab debe ser implementado por la subclase'); }

  checkPassword(p) { return this.pass === p; }

  toJSON() { return { pass: this.pass, role: this.role }; }

  /** Factory Method: crea Player o AdminUser según el rol guardado. */
  static fromJSON(name, data) {
    return data.role === 'admin' ? new AdminUser(name, data.pass) : new Player(name, data.pass, data);
  }
}
