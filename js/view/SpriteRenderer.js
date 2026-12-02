/** VISTA: dibuja los personajes pixel art en un canvas 2D y devuelve su imagen. */
class SpriteRenderer {
  static draw(style) {
    const c = document.createElement('canvas');
    c.width = 16; c.height = 20;
    const x = c.getContext('2d');
    if (!x) return '';
    const r = (k, a, b, w, h) => { x.fillStyle = k; x.fillRect(a, b, w, h); };
    r(style.hair, 3, 0, 10, 4); r(style.hair, 2, 3, 1, 5); r(style.hair, 13, 3, 1, 5);
    r(style.skin, 3, 3, 10, 9); r(style.hair, 3, 3, 10, 1);
    r('#111', 5, 6, 1, 2); r('#111', 10, 6, 1, 2); r('#111', 7, 9, 3, 1);
    r(style.shirt, 4, 12, 8, 5); r(style.shirt, 3, 12, 1, 4); r(style.shirt, 12, 12, 1, 4);
    r(style.skin, 3, 16, 1, 1); r(style.skin, 12, 16, 1, 1);
    r(style.pants, 5, 17, 3, 2); r(style.pants, 9, 17, 3, 2);
    r('#222', 4, 19, 4, 1); r('#222', 9, 19, 4, 1);
    return c.toDataURL();
  }
}
