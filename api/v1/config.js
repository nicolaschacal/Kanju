// GET: qué inicios de sesión están configurados (ids públicos). Sin configurar, el juego no muestra el botón.
import { endpoint } from '../_lib/comun.js';
import { idWeb } from '../_lib/proveedores.js';
export default endpoint({ GET: async () => (process.env.DATABASE_URL ? { google: idWeb('google'), apple: idWeb('apple') } : {}) });
