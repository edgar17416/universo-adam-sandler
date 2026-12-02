/** VISTA - CU004 Desbloquear personajes: tienda y selección de personajes. */
class CharactersView {
  html(app) {
    const player = app.auth.user;
    const selected = app.store.selectedCharacter;
    const cards = app.store.characters.map(c => {
      const own = player.owns(c.id), inUse = selected.id == c.id;
      const action = own
        ? `<button data-s="${c.id}" ${inUse ? 'disabled' : ''}>${inUse ? 'En uso' : 'Usar'}</button>`
        : `<small>$${c.price} USD</small><button data-b="${c.id}">Desbloquear</button>`;
      return `<div class="c"><img alt="${Html.esc(c.name)}" src="${SpriteRenderer.draw(c.style)}"><p>${Html.esc(c.name)}</p>${action}</div>`;
    }).join('');
    return `<div class="box">Desbloquea personajes con 🪙 monedas o con pago simulado.</div><div class="grid">${cards}</div>`;
  }

  bind(root, app, view) {
    root.querySelectorAll('[data-s]').forEach(b => b.onclick = () => app.store.select(+b.dataset.s));
    root.querySelectorAll('[data-b]').forEach(b => b.onclick = () => view.payment.open(app, view, app.repo.getCharacter(+b.dataset.b)));
  }
}
