/** VISTA (Strategy): Universidad de Billy. Examen de cálculos rápidos. */
class QuizMinigame extends Minigame {
  static get description() { return 'Examen: cálculos rápidos'; }

  setup() { this.nextQuestion(); }

  nextQuestion() {
    const a = 2 + Math.random() * 8 | 0, b = 2 + Math.random() * 8 | 0;
    const isSum = Math.random() < .5, answer = isSum ? a + b : a * b;
    const options = [answer, answer + 1 + (Math.random() * 3 | 0), answer - 1 - (Math.random() * 3 | 0)]
      .sort(() => Math.random() - .5);
    this.arena.innerHTML =
      `<div style="text-align:center;padding-top:40px;font-size:20px">${a} ${isSum ? '+' : '×'} ${b} = ?</div>` +
      `<div class="row" style="padding:40px 10px">${options.map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>`;
    this.arena.querySelectorAll('[data-v]').forEach(btn => btn.onclick = () => {
      this.add(+btn.dataset.v === answer ? 2 : -1);
      this.nextQuestion();
    });
  }
}
Minigame.register('quiz', QuizMinigame);
