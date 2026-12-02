/**
 * VISTA PRINCIPAL. Implementa la interfaz IObserver: se suscribe al
 * GameRepository y se vuelve a dibujar cada vez que el modelo cambia.
 * Reparte el trabajo entre las vistas de cada caso de uso.
 */
class AppView extends IObserver {
  constructor(root, app) {
    super();
    this.root = root;
    this.app = app;
    this.tab = null;
    this.lastUser = null;
    this.toastView = new ToastView(document.querySelector('#toast'));
    this.login = new LoginView();
    this.play = new PlayView();
    this.chars = new CharactersView();
    this.admin = new AdminView();
    this.payment = new PaymentView(document.querySelector('#modal'), document.querySelector('#mb'));
  }

  /** IObserver: el modelo cambió. */
  update() { this.render(); }

  toast(text) { this.toastView.show(text); }

  render() {
    const app = this.app, user = app.auth.user;
    const banner = '<div class="banner">UNIVERSO SANDLER</div>';

    if (!user) {
      this.lastUser = null;
      this.root.innerHTML = banner + this.login.html(app);
      this.login.bind(this.root, app, this);
      return;
    }

    if (this.lastUser !== user.name) { this.lastUser = user.name; this.tab = user.homeTab; }
    const isAdmin = user.role === 'admin';
    const tabs = isAdmin ? [['adm', 'Contenido']] : [['play', 'Explorar'], ['chars', 'Personajes']];
    if (!tabs.some(t => t[0] === this.tab)) this.tab = user.homeTab;

    const view = this.tab === 'adm' ? this.admin : this.tab === 'play' ? this.play : this.chars;
    this.root.innerHTML = banner +
      `<div class="box row"><span>${Html.esc(user.name)} (${isAdmin ? 'Admin' : 'Jugador'})${isAdmin ? '' : ` · 🪙 ${user.coins}`}</span><button class="g" id="out">Salir</button></div>` +
      '<div class="tabs">' + tabs.map(([k, n]) => `<button class="${this.tab == k ? 'on' : ''}" data-t="${k}">${n}</button>`).join('') + '</div>' +
      view.html(app);

    this.root.querySelector('#out').onclick = () => { app.game.exit(); app.auth.logout(); };
    this.root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      app.game.exit();
      this.tab = b.dataset.t;
      this.render();
    });
    view.bind(this.root, app, this);
  }
}
