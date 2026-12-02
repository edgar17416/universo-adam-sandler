/** VISTA: mensaje flotante temporal. */
class ToastView {
  constructor(element) { this.el = element; this.timer = null; }
  show(text) {
    this.el.textContent = text;
    this.el.style.display = 'block';
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.el.style.display = 'none'; }, 2200);
  }
}
