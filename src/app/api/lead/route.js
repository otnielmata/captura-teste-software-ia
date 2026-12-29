import { modelos } from '@/modelos';

const texto = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const ORIGEM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];

export async function POST(req) {
  let corpo;
  try {
    corpo = await req.json();
  } catch {
    return Response.json({ erro: 'Dados inválidos.' }, { status: 400 });
  }
  if (!corpo || typeof corpo !== 'object') {
    return Response.json({ erro: 'Dados inválidos.' }, { status: 400 });
  }

  // Campo invisível: só robôs preenchem.
  if (texto(corpo.site)) return Response.json({ ok: true });

  const lead = {
    data: new Date().toISOString(),
    nome: texto(corpo.nome, 120),
    email: texto(corpo.email, 160).toLowerCase(),
    whatsapp: texto(corpo.whatsapp, 30).replace(/[^\d+]/g, ''),
    modelo: Object.hasOwn(modelos, corpo.modelo) ? corpo.modelo : '',
    nivel: texto(corpo.nivel, 40),
  };
  for (const chave of ORIGEM) lead[chave] = texto(corpo.origem?.[chave], 300);

  const digitos = lead.whatsapp.replace(/\D/g, '').length;
  if (lead.nome.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email) || digitos < 10 || digitos > 15) {
    return Response.json({ erro: 'Confira nome, e-mail e WhatsApp.' }, { status: 422 });
  }

  const destino = process.env.LEADS_WEBHOOK_URL;
  if (!destino) {
    console.error('LEADS_WEBHOOK_URL não configurada: o lead NÃO foi guardado.');
    return Response.json({ ok: true, guardado: false });
  }

  try {
    const r = await fetch(destino, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(9000),
    });
    if (!r.ok) throw new Error(`status ${r.status}`);
    return Response.json({ ok: true, guardado: true });
  } catch (e) {
    console.error('Falha ao enviar o lead para o webhook:', e.message);
    return Response.json({ erro: 'Não foi possível enviar sua inscrição. Tente de novo.' }, { status: 502 });
  }
}
