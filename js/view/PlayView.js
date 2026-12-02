/** VISTA - CU002 Explorar películas y CU003 Guardar partida. */
class PlayView {
  html(app) {
    const g = app.game;
    if (g.playing) {
      const s = g.session;
      return `<div class="box"><div class="row"><span>${s.scenario.emoji} ${Html.esc(s.scenario.name)}</span><span>⏱ <b id="tm">${s.time}</b> · ⭐ <b id="sc">${s.score}</b></span></div><br>
 <div id="arena"><img class="me" alt="" src="${SpriteRenderer.draw(app.store.selectedCharacter.style)}"></div><br>
 <div class="row"><button id="sv">Guardar partida</button><button class="r" id="ex">Salir</button></div></div>`;
    }
    const player = app.auth.user;
    const cards = g.activeScenarios.map(s =>
      `<div class="c"><div style="font-size:34px">${s.emoji}</div><p>${Html.esc(s.name)}</p><small>${Minigame.describe(s.kind)}</small><small>Récord: ${player.bestFor(s.id)}</small><button data-p="${s.id}">Jugar</button></div>`).join('');
    return `<div class="box">Elige una película y toca los objetos para ganar monedas.</div><div class="grid">` +
      (cards || '<div class="box">No hay escenarios activos.</div>') + '</div>';
  }

  bind(root, app, view) {
    root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => app.game.start(+b.dataset.p));
    const sv = root.querySelector('#sv');
    if (sv) sv.onclick = () => app.game.saveGame();
    const ex = root.querySelector('#ex');
    if (ex) ex.onclick = () => { app.game.exit(); view.render(); };

    if (app.game.playing) {
      app.game.onHud = s => {
        const tm = root.querySelector('#tm'), sc = root.querySelector('#sc');
        if (tm) tm.textContent = s.time;
        if (sc) sc.textContent = s.score;
      };
      app.game.launch(root.querySelector('#arena'));
    }
  }
}
