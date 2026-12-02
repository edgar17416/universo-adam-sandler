/** MODELO: administrador del contenido (escenarios y precios). */
class AdminUser extends User {
  get role() { return 'admin'; }
  get homeTab() { return 'adm'; }
}
