/** MODELO: personaje desbloqueable. El precio está en USD (simulado). */
class Character {
  constructor(id, name, price, style) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.style = style; // colores del sprite: skin, hair, shirt, pants
  }
  /** Precio equivalente en monedas del juego. */
  get coinPrice() { return Math.ceil(this.price * 10); }
  toJSON() { return { id: this.id, n: this.name, p: this.price, s: this.style }; }
  static fromJSON(d) { return new Character(d.id, d.n, d.p, d.s); }
}
