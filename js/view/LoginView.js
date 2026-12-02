/** VISTA - CU001 Iniciar sesión: pantalla de inicio de sesión y registro. */
class LoginView {
  html(app) {
    const preview = app.repo.characters.map(c => `<div class="c"><img alt="${Html.esc(c.name)}" src="${SpriteRenderer.draw(c.style)}"></div>`).join('');
    return `<div class="box"><b>Iniciar sesión</b><br><br>
 <label>Usuario<input id="u" autocomplete="username"></label>
 <label>Contraseña<input id="p" type="password" autocomplete="current-password"></label>
 <div class="row"><button id="li">Entrar</button><button class="g" id="rg">Crear cuenta</button></div>
 <br><small>Admin de prueba: admin / admin123</small></div>
 <div class="grid">${preview}</div>`;
  }

  bind(root, app, view) {
    const val = id => root.querySelector(id).value;
    root.querySelector('#li').onclick = () => {
      const r = app.auth.login(val('#u'), val('#p'));
      if (!r.ok) view.toast(r.message);
    };
    root.querySelector('#rg').onclick = () => {
      const r = app.auth.register(val('#u'), val('#p'));
      if (!r.ok) view.toast(r.message);
    };
  }
}
