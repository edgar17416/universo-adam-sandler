/**
 * INTERFAZ IPayable (patrón Strategy para los métodos de pago simulados).
 * Cada forma de pago implementa este contrato.
 */
class IPayable {
  constructor() {
    if (new.target === IPayable) throw new TypeError('IPayable es una interfaz: no se puede instanciar');
  }
  /** Identificador corto del método (c, p, k). */
  get id() { throw new Error('IPayable.id debe ser implementado'); }
  /** Si el método pide número / correo al usuario. */
  get needsInput() { throw new Error('IPayable.needsInput debe ser implementado'); }
  /** Texto que se muestra en la lista de métodos. */
  label(character) { throw new Error('IPayable.label() debe ser implementado'); }
  /** Si el método puede usarse para este jugador y personaje. */
  isAvailable(player, character) { throw new Error('IPayable.isAvailable() debe ser implementado'); }
  /** Ejecuta el pago simulado. Devuelve {ok, message}. */
  pay(player, character, input) { throw new Error('IPayable.pay() debe ser implementado'); }
}
