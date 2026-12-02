/** VISTA (Strategy): Estadio del Aguador. Carrera de 3 carriles: esquiva 🧱, toma 🏈. */
class RunMinigame extends Minigame {
  static get description() { return 'Carrera: esquiva 🧱, toma 🏈'; }

  setup() {
    this.lane = 1;
    this.items = [];
    this.player = this.arena.querySelector('.me');
    this.placePlayer();
    this.onKey = e => {
      if (e.key == 'ArrowLeft') this.move(-1);
      if (e.key == 'ArrowRight') this.move(1);
    };
    addEventListener('keydown', this.onKey);
    this.arena.insertAdjacentHTML('beforeend',
      '<button id="bl" style="position:absolute;left:4px;top:100px">◀</button><button id="br" style="position:absolute;right:4px;top:100px">▶</button>');
    this.arena.querySelector('#bl').onclick = () => this.move(-1);
    this.arena.querySelector('#br').onclick = () => this.move(1);
    this.every(() => this.step(), 220);
  }

  laneWidth() { return this.arena.clientWidth / 3; }
  placePlayer() { this.player.style.left = (this.lane + .5) * this.laneWidth() + 'px'; }
  move(d) { this.lane = Math.max(0, Math.min(2, this.lane + d)); this.placePlayer(); }

  step() {
    const W = this.laneWidth(), H = this.arena.clientHeight;
    if (Math.random() < .7) {
      const bad = Math.random() < .5, ln = Math.random() * 3 | 0, e = document.createElement('div');
      e.textContent = bad ? '🧱' : '🏈';
      e.dataset.b = bad ? 1 : 0;
      e.dataset.l = ln;
      e.style.cssText = `position:absolute;top:-30px;font-size:26px;width:${W}px;text-align:center;left:${ln * W}px;pointer-events:none`;
      this.arena.appendChild(e);
      this.items.push(e);
    }
    this.items = this.items.filter(e => {
      const y = parseFloat(e.style.top) + 22;
      e.style.top = y + 'px';
      if (y > H - 100 && y < H - 15 && +e.dataset.l == this.lane) {
        this.add(+e.dataset.b ? -3 : 1);
        e.remove();
        return false;
      }
      if (y > H) { e.remove(); return false; }
      return true;
    });
  }

  teardown() { removeEventListener('keydown', this.onKey); }
}
Minigame.register('run', RunMinigame);
