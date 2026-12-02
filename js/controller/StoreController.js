/**
 * CONTROLADOR - CU004 Desbloquear personajes.
 * Lista los métodos de pago disponibles (Strategy / IPayable), procesa el pago
 * simulado y desbloquea el personaje.
 */
class StoreController {
  constructor(repo, auth) {
    this.repo = repo;
    this.auth = auth;
    this.methods = [new CardPayment(), new PayPalPayment(), new CoinPayment()];
    this.ui = { toast() {} };
  }

  get characters() { return this.repo.characters; }
  get selectedCharacter() { return this.repo.characterOf(this.auth.user); }

  /** Cambia el personaje en uso (solo si ya lo tiene). */
  select(characterId) {
    const player = this.auth.user;
    if (!player.owns(characterId)) return;
    player.select(characterId);
    this.repo.save();
    this.repo.notify();
  }

  /** Métodos de pago que el jugador puede usar para este personaje. */
  methodsFor(character) {
    return this.methods.filter(m => m.isAvailable(this.auth.user, character));
  }

  /** Paga con el método elegido y, si sale bien, desbloquea el personaje. */
  purchase(characterId, methodId, input) {
    const player = this.auth.user;
    const character = this.repo.getCharacter(characterId);
    if (!character) return { ok: false, message: 'Personaje no encontrado' };
    const method = this.methodsFor(character).find(m => m.id === methodId);
    if (!method) return { ok: false, message: 'Método de pago no disponible' };
    const result = method.pay(player, character, input);
    if (!result.ok) return result;
    player.unlock(character.id);
    this.repo.save();
    this.repo.notify();
    return { ok: true, message: `¡${character.name} desbloqueado!` };
  }
}
