/** VISTA - CU005 Administrar contenido: escenarios y precios de personajes. */
class AdminView {
  html(app) {
    const rows = app.repo.scenarios.map(s =>
      `<div class="row" style="margin-bottom:8px"><span>${s.emoji} ${Html.esc(s.name)}</span><span><button class="g" data-tg="${s.id}">${s.active ? 'Ocultar' : 'Mostrar'}</button> <button class="r" data-ds="${s.id}">X</button></span></div>`).join('');
    const prices = app.repo.characters.map(c =>
      `<div class="row"><span>${Html.esc(c.name)}</span><input type="number" min="0" value="${c.price}" data-pr="${c.id}" style="width:90px"></div>`).join('');
    return `<div class="box"><b>Escenarios</b><br><br>${rows}
 <br><input id="sn" placeholder="Nombre del escenario"><input id="se" placeholder="Emoji (ej. 🎬)" maxlength="2"><select id="sg"><option value="click">Juego: Toca objetos</option><option value="golf">Juego: Golf</option><option value="quiz">Juego: Examen</option><option value="run">Juego: Carrera</option><option value="whack">Juego: Topos</option></select><button id="sa">Agregar escenario</button></div>
 <div class="box"><b>Precios de personajes (USD)</b><br><br>${prices}</div>`;
  }

  bind(root, app, view) {
    root.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => app.admin.toggleScenario(b.dataset.tg));
    root.querySelectorAll('[data-ds]').forEach(b => b.onclick = () => app.admin.removeScenario(b.dataset.ds));
    root.querySelectorAll('[data-pr]').forEach(i => i.onchange = () => {
      app.admin.setPrice(i.dataset.pr, i.value);
      view.toast('Precio actualizado');
    });
    root.querySelector('#sa').onclick = () => {
      const r = app.admin.addScenario(root.querySelector('#sn').value, root.querySelector('#se').value, root.querySelector('#sg').value);
      if (!r.ok) view.toast(r.message);
    };
  }
}
