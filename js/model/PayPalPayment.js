/** MODELO (Strategy): pago simulado con PayPal. Implementa IPayable. */
class PayPalPayment extends IPayable {
  get id() { return 'p'; }
  get needsInput() { return true; }
  label() { return 'PayPal (simulado)'; }
  isAvailable() { return true; }
  pay(player, character, input) {
    if (String(input || '').trim().length < 4) return { ok: false, message: 'Ingresa tu método de pago' };
    return { ok: true, message: 'Pago aprobado (simulado)' };
  }
}
