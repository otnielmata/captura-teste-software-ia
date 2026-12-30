'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

export const num = (n) => Math.round(n).toLocaleString('pt-BR');
export const pct = (a, b, casas = 1) => (b ? `${((a / b) * 100).toLocaleString('pt-BR', { maximumFractionDigits: casas })}%` : '–');
export const data = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
export const evento = (n) => n.charAt(0) + n.slice(1, 3).toLowerCase() + '/' + n.slice(3);

function Entrada({ aoEntrar }) {
  const [erro, setErro] = useState('');
  const [indo, setIndo] = useState(false);
  async function entrar(e) {
    e.preventDefault();
    const senha = new FormData(e.currentTarget).get('senha');
    setIndo(true);
    const r = await fetch('/api/relatorio/entrar', { method: 'POST', body: JSON.stringify({ senha }) }).catch(() => null);
    setIndo(false);
    if (r?.ok) return aoEntrar();
    setErro(r?.status === 401 ? 'Senha incorreta.' : 'Não foi possível entrar. Tente de novo.');
  }
  return (
    <form className="porta" onSubmit={entrar}>
      <h1>Relatórios da captação</h1>
      <label htmlFor="senha">Senha do relatório</label>
      <input id="senha" name="senha" type="password" autoComplete="current-password" required autoFocus />
      <button disabled={indo}>{indo ? 'Entrando...' : 'Entrar'}</button>
      {erro && <p role="alert">{erro}</p>}
    </form>
  );
}

// Busca os dados, pede a senha quando precisa e atualiza sozinho.
export function Tela({ qual, titulo, sub, cada, filtro, children }) {
  const [dados, setDados] = useState(null);
  const [estado, setEstado] = useState('carregando');
  const [hora, setHora] = useState('');

  const buscar = useCallback(async () => {
    const r = await fetch(`/api/relatorio/${qual}`).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (r?.ok) {
      setDados(j);
      setHora(new Date(j.atualizado || Date.now()).toLocaleTimeString('pt-BR'));
      setEstado('ok');
    } else setEstado(j?.erro || 'Sem conexão. Tentando de novo.');
  }, [qual]);

  useEffect(() => {
    buscar();
    if (!cada) return;
    const t = setInterval(() => !document.hidden && buscar(), cada * 1000);
    return () => clearInterval(t);
  }, [buscar, cada]);

  async function sair() {
    await fetch('/api/relatorio/entrar', { method: 'DELETE' });
    setDados(null);
    setEstado('senha');
  }

  if (estado === 'senha') return <Entrada aoEntrar={() => { setEstado('carregando'); buscar(); }} />;
  if (estado === 'semsenha') {
    return (
      <div className="porta">
        <h1>Relatório bloqueado</h1>
        <p>Cadastre a senha de acesso na Vercel, com o nome RELATORIO_SENHA, e publique de novo.</p>
      </div>
    );
  }
  if (estado === 'configurar') {
    return (
      <div className="porta">
        <h1>Falta ligar o relatório à planilha</h1>
        <p>Cadastre na Vercel RELATORIO_PLANILHA e RELATORIO_CHAVE. O passo a passo está em apps-script/LEIAME.md.</p>
      </div>
    );
  }
  return (
    <>
      <header>
        <div className="largura topo-rel">
          <div>
            <h1>{titulo}</h1>
            <p>{sub}</p>
          </div>
          <div className="controles">
            {dados && filtro}
            <span className="mono situacao" role="status">
              <i className={estado === 'ok' ? 'ligado' : ''} />
              {estado === 'ok' ? `atualizado às ${hora}` : estado === 'carregando' ? 'carregando...' : estado}
            </span>
            <button className="link" onClick={sair}>Sair</button>
          </div>
        </div>
        <nav className="largura abas" aria-label="Relatórios">
          <Link href="/relatorios" aria-current={qual === 'captacao' ? 'page' : undefined}>Captação</Link>
          <Link href="/relatorios/perfil" aria-current={qual === 'perfil' ? 'page' : undefined}>Perfil que compra</Link>
        </nav>
      </header>
      <main className="largura">{dados ? children(dados) : estado !== 'carregando' && <p className="aviso">{estado}</p>}</main>
    </>
  );
}

export function Escolha({ opcoes, valor, mudar, nome }) {
  return (
    <div className="escolha" role="group" aria-label={nome}>
      {opcoes.map(([id, texto]) => (
        <button key={id} aria-pressed={valor === id} onClick={() => mudar(id)}>{texto}</button>
      ))}
    </div>
  );
}

export function Numeros({ itens }) {
  return (
    <dl className="numeros">
      {itens.map(([nome, valor, nota, destaque]) => (
        <div key={nome}>
          <dt className="mono">{nome}</dt>
          <dd className={destaque ? 'destaque' : ''}>{valor}</dd>
          <dd className="nota">{nota}</dd>
        </div>
      ))}
    </dl>
  );
}

// colunas: [título, função que devolve o texto, tipo?]; a primeira leva a barra
export function Tabela({ colunas, linhas, barra, limite = 12, vazio }) {
  const [tudo, setTudo] = useState(false);
  if (!linhas.length) return <p className="aviso">{vazio}</p>;
  const maior = Math.max(...linhas.map(barra || (() => 0)), 1e-9);
  const vistas = tudo ? linhas : linhas.slice(0, limite);
  return (
    <div className="rolagem">
      <table>
        <thead>
          <tr>{colunas.map(([t, , tipo], i) => <th key={t} className={i && tipo !== 'texto' ? 'n' : ''}>{t}</th>)}</tr>
        </thead>
        <tbody>
          {vistas.map((l, n) => (
            <tr key={l.nome ?? n}>
              {colunas.map(([t, f, tipo], i) => (
                <td key={t} className={i && tipo !== 'texto' ? 'n' : ''}>
                  {f(l)}
                  {!i && barra && <span className="barra"><i style={{ width: `${Math.max((barra(l) / maior) * 100, 1)}%` }} /></span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {linhas.length > limite && (
        <button className="link mais" onClick={() => setTudo(!tudo)}>{tudo ? 'Mostrar menos' : `Mostrar todas (${linhas.length})`}</button>
      )}
    </div>
  );
}

export function Bloco({ titulo, sub, lado, children }) {
  return (
    <section>
      <div className="cabeca">
        <div>
          <h2>{titulo}</h2>
          {sub && <p>{sub}</p>}
        </div>
        {lado}
      </div>
      {children}
    </section>
  );
}
