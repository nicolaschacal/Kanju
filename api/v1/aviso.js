// POST: Paddle avisa de un pago, una devolución o un cambio en una suscripción. Del aviso solo se toma el id: el estado se le pregunta a Paddle.
import { firmaVale } from '../_lib/cobro.js';
import { pon } from '../_lib/pases.js';
const di = (status, o = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
export async function POST(req) {
  const crudo = await req.text(); // la firma cubre el texto exacto: por eso no pasa por endpoint(), que lo lee como JSON
  if (crudo.length > 300_000 || !firmaVale(req.headers.get('paddle-signature'), crudo)) return di(401, { error: 'firma-invalida' });
  let a; try { a = JSON.parse(crudo); } catch (e) { return di(400, { error: 'json-invalido' }); }
  const tipo = String(a.event_type), id = tipo.startsWith('adjustment.') ? a.data?.transaction_id : /^(transaction\.(paid|completed)|subscription\.)/.test(tipo) ? a.data?.id : null;
  try { if (id) await pon(id); return di(200); } catch (e) { console.error('aviso', tipo, e.message); return di(500, { error: 'reintentar' }); } // Paddle lo vuelve a mandar
}
