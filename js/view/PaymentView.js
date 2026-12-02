/** VISTA - CU004 Desbloquear personajes: ventana de pago simulado (modal). */
class PaymentView {
  constructor(modal, body) { this.modal = modal; this.body = body; }

  open(app, view, character) {
    const methods = app.store.methodsFor(character);
    this.modal.style.display = 'flex';
    this.body.innerHTML = `<b>Realizar pago</b><br><br>Personaje: ${Html.esc(character.name)}<br>Total: $${character.price} USD<br><br>
 <label>Método<select id="pm">${methods.map(m => `<option value="${m.id}">${Html.esc(m.label(character))}</option>`).join('')}</select></label>
 <label>Número / correo<input id="pn" placeholder="4242 4242 4242 4242"></label>
 <small>Pago de práctica: no se cobra dinero real.</small><br>
 <div class="row"><button id="ok">Confirmar</button><button class="g" id="no">Cancelar</button></div>`;
    this.body.querySelector('#no').onclick = () => this.close();
    this.body.querySelector('#ok').onclick = () => {
      const r = app.store.purchase(character.id, this.body.querySelector('#pm').value, this.body.querySelector('#pn').value);
      if (!r.ok) return view.toast(r.message);
      this.close();
      view.toast(r.message);
    };
  }

  close() { this.modal.style.display = 'none'; }
}
