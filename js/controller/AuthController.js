/**
 * CONTROLADOR - CU001 Iniciar sesión.
 * Valida credenciales, registra jugadores nuevos y mantiene la sesión abierta
 * (sessionStorage). No toca el DOM: devuelve {ok, message} a la vista.
 */
class AuthController {
  constructor(repo) {
    this.repo = repo;
    this.current = null;
    try {
      const name = sessionStorage.getItem('u');
      if (name && repo.getUser(name)) this.current = name;
    } catch (e) { /* sin sessionStorage */ }
  }

  /** Usuario con la sesión abierta (o null). */
  get user() { return this.current ? this.repo.getUser(this.current) : null; }

  login(name, pass) {
    const user = this.repo.getUser(String(name).trim());
    if (!user || !user.checkPassword(pass)) return { ok: false, message: 'Usuario o contraseña incorrectos' };
    this._open(user.name);
    return { ok: true };
  }

  register(name, pass) {
    name = String(name).trim();
    if (name.length < 3 || String(pass).length < 4) return { ok: false, message: 'Usuario: 3+ letras. Contraseña: 4+' };
    if (this.repo.getUser(name)) return { ok: false, message: 'Ese usuario ya existe' };
    this.repo.addUser(new Player(name, pass));
    this.repo.save();
    this._open(name);
    return { ok: true };
  }

  logout() {
    this.current = null;
    try { sessionStorage.removeItem('u'); } catch (e) { /* nada */ }
    this.repo.notify();
  }

  _open(name) {
    this.current = name;
    try { sessionStorage.setItem('u', name); } catch (e) { /* nada */ }
    this.repo.notify();
  }
}
