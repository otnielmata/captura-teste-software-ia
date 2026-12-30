import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { unstable_cache } from 'next/cache';
import { captacao as periodo } from '@/config';
import { captacao, historico } from './calculo';

const { RELATORIO_PLANILHA: endereco, RELATORIO_CHAVE: chave, RELATORIO_SENHA: senha } = process.env;
export const temSenha = !!senha;
export const configurado = !!(endereco && chave && senha);

export async function planilha(acao, dados) {
  const r = await fetch(endereco, {
    method: 'POST',
    headers: { 'content-type': 'text/plain' },
    body: JSON.stringify({ chave, acao, dados }),
    cache: 'no-store',
    signal: AbortSignal.timeout(50000),
  });
  const texto = await r.text();
  let json;
  try {
    json = JSON.parse(texto);
  } catch {
    throw new Error('A planilha não respondeu como esperado. Confira a implantação do script.');
  }
  if (json.erro) throw new Error(json.erro === 'chave' ? 'A chave da planilha não confere.' : `Planilha: ${json.erro}`);
  return json;
}

export const perfil = unstable_cache(async () => historico(await planilha('historico')), ['perfil-v1'], { revalidate: 21600 });

export const atual = unstable_cache(
  async () => {
    const hist = await perfil().catch(() => null);
    const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    return { ...captacao(await planilha('atual'), hist, { ...periodo, hoje }), atualizado: Date.now() };
  },
  ['captacao-v1'],
  { revalidate: 60 },
);

// ---------- senha ----------
export const COOKIE = 'relatorio';
const igual = (a, b) => {
  const [x, y] = [a, b].map((v) => createHmac('sha256', 'comparar').update(String(v)).digest());
  return timingSafeEqual(x, y);
};
export const passe = () => createHmac('sha256', senha).update('relatorio-v1').digest('hex');
export const senhaCerta = (s) => igual(s, senha);
export const liberado = async () => temSenha && igual((await cookies()).get(COOKIE)?.value || '', passe());
