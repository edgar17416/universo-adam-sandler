/**
 * CONTROLADOR RAÍZ: arma la aplicación (no pertenece a un caso de uso).
 * Crea el repositorio (Singleton), los controladores, la vista principal y
 * conecta el patrón Observer: la vista se suscribe a los cambios del modelo.
 */
class AppController {
  constructor() {
    this.repo = GameRepository.getInstance();
    this.auth = new AuthController(this.repo);
    this.game = new GameController(this.repo, this.auth);
    this.store = new StoreController(this.repo, this.auth);
    this.admin = new AdminController(this.repo);
    this.view = new AppView(document.querySelector('#app'), this);
    this.background = new WebGLBackground(document.querySelector('#bg'));

    const ui = { toast: text => this.view.toast(text) };
    this.game.ui = ui;
    this.store.ui = ui;
    this.admin.ui = ui;
    this.repo.subscribe(this.view); // Observer
  }

  start() {
    this.background.start();
    this.view.render();
  }
}
