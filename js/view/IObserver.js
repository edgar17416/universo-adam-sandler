/**
 * INTERFAZ IObserver (patrón Observer).
 * JavaScript no tiene "interface" nativa: se simula con una clase que no se puede
 * instanciar y cuyos métodos lanzan error si la clase hija no los implementa.
 */
class IObserver {
  constructor() {
    if (new.target === IObserver) throw new TypeError('IObserver es una interfaz: no se puede instanciar');
  }
  /** Se llama cuando el sujeto observado (GameRepository) cambia. */
  update() { throw new Error('IObserver.update() debe ser implementado'); }
}
