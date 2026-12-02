/** VISTA (Strategy): Golf de Happy. Frena la barra en la zona verde (5 tiros). */
class GolfMinigame extends Minigame {
  static get duration() { return 30; }
  static get description() { return 'Golf: frena la barra en lo verde'; }

  setup() {
    this.pos = 0; this.dir = 1; this.shots = 0;
    this.arena.insertAdjacentHTML('beforeend',
      '<div style="position:absolute;top:30px;left:10%;width:80%;height:26px;background:#0d1f38"><div style="position:absolute;left:40%;width:20%;height:100%;background:var(--ok)"></div><div id="bar" style="position:absolute;top:-4px;width:6px;height:34px;background:#fff"></div></div>' +
      '<div id="gi" style="position:absolute;top:90px;width:100%;text-align:center;line-height:2">Tiro 1/5<br>Toca para golpear</div>' +
      '<div id="ball" style="position:absolute;bottom:90px;left:15%;font-size:20px">⚪</div>' +
      '<div style="position:absolute;bottom:90px;right:8%;font-size:24px">⛳</div>');
    this.bar = this.arena.querySelector('#bar');
    this.ball = this.arena.querySelector('#ball');
    this.info = this.arena.querySelector('#gi');
    this.every(() => {
      this.pos += this.dir * (1.2 + this.shots * .5);
      if (this.pos >= 100 || this.pos <= 0) this.dir = -this.dir;
      this.bar.style.left = this.pos + '%';
    }, 16);
    this.arena.onclick = () => this.hit();
  }

  hit() {
    if (this.shots >= 5) return;
    const err = Math.abs(this.pos - 50);
    const pts = err < 10 ? 5 : err < 20 ? 3 : err < 35 ? 1 : 0;
    this.add(pts);
    this.shots++;
    this.ball.style.left = (15 + this.shots * 13) + '%';
    this.info.innerHTML = (pts == 5 ? '¡Perfecto!' : pts ? 'Buen tiro' : 'Fallaste') + '<br>' +
      (this.shots < 5 ? `Tiro ${this.shots + 1}/5` : 'Fin');
    if (this.shots >= 5) this.after(() => this.finishNow(), 800);
  }

  teardown() { this.arena.onclick = null; }
}
Minigame.register('golf', GolfMinigame);
