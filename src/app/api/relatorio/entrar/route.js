import { cookies } from 'next/headers';
import { COOKIE, configurado, passe, senhaCerta } from '@/relatorio/fonte';

export async function POST(req) {
  if (!configurado) return Response.json({ erro: 'configurar' }, { status: 503 });
  const { senha } = await req.json().catch(() => ({}));
  await new Promise((r) => setTimeout(r, 600)); // atrasa quem tenta adivinhar
  if (!senha || !senhaCerta(senha)) return Response.json({ erro: 'senha' }, { status: 401 });
  (await cookies()).set(COOKIE, passe(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 60 * 60 * 24 * 30 });
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).delete(COOKIE);
  return Response.json({ ok: true });
}
