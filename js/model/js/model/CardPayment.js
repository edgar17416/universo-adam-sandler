/** MODELO (Strategy): pago simulado con tarjeta. Implementa IPayable. */
class CardPayment extends IPayable {
  get id() { return 'c'; }
  get needsInput() { return true; }
  label() { return 'Tarjeta (simulada)'; }
  isAvailable() { return true; }
  pay(player, character, input) {
    if (String(input || '').trim().length < 4) return { ok: false, message: 'Ingresa tu método de pago' };
    return { ok: true, message: 'Pago aprobado (simulado)' };
  }
}
