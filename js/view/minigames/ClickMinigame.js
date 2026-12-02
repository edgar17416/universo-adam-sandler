/** VISTA (Strategy): escenarios nuevos del admin por defecto, toca los objetos. */
class ClickMinigame extends Minigame {
  static get description() { return 'Toca los objetos'; }
  setup() {
    const emoji = this.ctrl.session.scenario.emoji;
    this.every(() => {
      const b = this.makeTarget(emoji);
      b.onclick = () => { this.add(1); b.remove(); };
      this.after(() => b.remove(), 1100);
    }, 600);
  }
}
Minigame.register('click', ClickMinigame);
