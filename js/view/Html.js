/** VISTA: utilidades para armar HTML de forma segura. */
class Html {
  /** Escapa texto del usuario antes de ponerlo en innerHTML (evita inyección de HTML). */
  static esc(value) {
    return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
}
