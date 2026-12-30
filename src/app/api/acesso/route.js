import { after } from 'next/server';
import { modelos } from '@/modelos';
import { configurado, planilha } from '@/relatorio/fonte';

const tipos = ['visita', 'lead', 'pesquisa', 'whatsapp'];
const paginas = Object.values(modelos).map((m) => m.sigla);
const robo = /bot|crawl|spider|preview|facebookexternalhit|headless|lighthouse/i;
const texto = (v) => (typeof v === 'string' ? v.slice(0, 200) : '');

// Conta visitas e inscrições por origem. Não recebe nem guarda dados pessoais.
export async function POST(req) {
  const vazio = new Response(null, { status: 204 });
  if (!configurado || robo.test(req.headers.get('user-agent') || '')) return vazio;
  const origem = req.headers.get('origin');
  if (origem && new URL(origem).host !== req.headers.get('host')) return vazio;
  const d = await req.json().catch(() => null);
  if (!d || !tipos.includes(d.tipo) || !paginas.includes(d.pagina)) return vazio;
  const dados = { tipo: d.tipo, pagina: d.pagina, visitante: texto(d.visitante).slice(0, 40) };
  for (const k of ['source', 'medium', 'campaign', 'content', 'term']) dados[k] = texto(d[k]);
  after(() => planilha('acesso', dados).catch((e) => console.error('acesso:', e.message)));
  return vazio;
}
