/** MODELO (Strategy): pago con las monedas ganadas jugando. Implementa IPayable. */
class CoinPayment extends IPayable {
  get id() { return 'k'; }
  get needsInput() { return false; }
  label(character) { return `${character.coinPrice} 🪙 monedas`; }
  isAvailable(player, character) { return player.coins >= character.coinPrice; }
  pay(player, character) {
    if (!player.spend(character.coinPrice)) return { ok: false, message: 'No tienes monedas suficientes' };
    return { ok: true, message: 'Pago con monedas' };
  }
}
