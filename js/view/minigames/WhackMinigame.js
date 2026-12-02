/** VISTA (Strategy): Mundo de Nicky. Topos: toca 😈 y evita 😇. */
class WhackMinigame extends Minigame {
  static get description() { return 'Topos: toca 😈, evita 😇'; }

  setup() {
    this.arena.innerHTML = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px;height:100%">' +
      [...Array(9)].map(() => '<div class="hole" style="background:#0d1f38;display:flex;align-items:center;justify-content:center;font-size:34px;cursor:pointer"></div>').join('') + '</div>';
    this.holes = this.arena.querySelectorAll('.hole');
    this.every(() => this.popUp(), 650);
  }

  popUp() {
    this.holes.forEach(h => h.textContent = '');
    const hole = this.holes[Math.random() * 9 | 0], bad = Math.random() < .3;
    hole.textContent = bad ? '😇' : '😈';
    hole.onclick = () => {
      if (!hole.textContent) return;
      this.add(bad ? -2 : 1);
      hole.textContent = '';
    };
  }
}
Minigame.register('whack', WhackMinigame);
