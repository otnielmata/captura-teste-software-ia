import { atual, configurado, liberado, perfil, temSenha } from '@/relatorio/fonte';

export const maxDuration = 60;
const sem = { 'cache-control': 'private, no-store' };

export async function GET(_req, { params }) {
  if (!temSenha) return Response.json({ erro: 'semsenha' }, { status: 503, headers: sem });
  if (!(await liberado())) return Response.json({ erro: 'senha' }, { status: 401, headers: sem });
  if (!configurado) return Response.json({ erro: 'configurar' }, { status: 503, headers: sem });
  const { qual } = await params;
  const buscar = { captacao: atual, perfil }[qual];
  if (!buscar) return Response.json({ erro: 'não existe' }, { status: 404, headers: sem });
  try {
    const { modelo, ...dados } = await buscar();
    return Response.json(dados, { headers: sem });
  } catch (e) {
    return Response.json({ erro: e.message }, { status: 502, headers: sem });
  }
}
