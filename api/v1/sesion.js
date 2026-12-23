// DELETE (Bearer) → cierra la sesión de este dispositivo. El avance queda en la cuenta.
import { endpoint, sql, autenticar } from '../_lib/comun.js';
export default endpoint({ DELETE: async req => { const c = await autenticar(req); await sql`DELETE FROM sesiones WHERE token_hash = ${c.token_hash}`; return {}; } });
