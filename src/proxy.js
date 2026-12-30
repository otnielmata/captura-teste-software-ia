import { NextResponse } from 'next/server';
import { bio, dominios } from '@/config';
import { modeloPrincipal, modelos } from '@/modelos';

const ordem = Object.values(modelos).map((m) => m.sigla);
const principal = modelos[modeloPrincipal].sigla;

function ir(destino, busca) {
  const url = new URL(destino);
  busca.forEach((v, k) => url.searchParams.has(k) || url.searchParams.append(k, v));
  const resposta = NextResponse.redirect(url, 307);
  resposta.headers.set('Cache-Control', 'private, no-store');
  return resposta;
}

function semAcento(caminho) {
  try {
    return decodeURIComponent(caminho).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  } catch {
    return caminho;
  }
}

export function proxy(req) {
  const host = (req.headers.get('host') || '').split(':')[0].toLowerCase();
  const { pathname, searchParams, origin } = req.nextUrl;

  // Relatórios: ficam em /relatorios no domínio principal. Aceita com acento e no singular.
  const relatorio = semAcento(pathname).match(/^\/relatorios?(\/perfil)?\/?$/i);
  if (relatorio && host !== dominios.bio) {
    const caminho = `/relatorios${(relatorio[1] || '').toLowerCase()}`;
    const publicado = host.endsWith(dominios.raiz);
    if (pathname !== caminho || (publicado && host !== dominios.raiz)) return ir(`${publicado ? `https://${dominios.raiz}` : origin}${caminho}`, new URLSearchParams());
    return NextResponse.rewrite(new URL(caminho.replace('relatorios', 'relatorio'), req.url));
  }
  if (host === dominios.raiz && pathname.startsWith('/api/relatorio/')) return NextResponse.next();

  // Domínio sem subdomínio (e www): site da Mentoria.
  if (host === dominios.raiz || host === `www.${dominios.raiz}`) return ir(dominios.mentoria, searchParams);

  // Link da bio: a cada acesso da mesma pessoa, abre o modelo seguinte.
  if (host === dominios.bio) {
    const proxima = ordem[(ordem.indexOf(req.cookies.get('modelo')?.value) + 1) % ordem.length];
    const resposta = ir(`https://${dominios.eventos}/${proxima}?${new URLSearchParams(bio)}`, searchParams);
    resposta.cookies.set('modelo', proxima, { maxAge: 60 * 60 * 24 * 180, httpOnly: true, secure: true, sameSite: 'lax' });
    return resposta;
  }

  const base = host === dominios.eventos ? `https://${host}` : origin;
  if (pathname === '/') return ir(`${base}/${principal}`, searchParams);

  // Endereços antigos, por extenso: /transformacao vira /tr.
  const antigo = pathname.slice(1);
  if (Object.hasOwn(modelos, antigo)) return ir(`${base}/${modelos[antigo].sigla}`, searchParams);
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/|.*\\.[a-z0-9]+$).*)'] };
