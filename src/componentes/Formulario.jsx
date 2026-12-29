'use client';

import { useRef, useState } from 'react';
import { links } from '@/config';

const ORIGEM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];

function mascara(valor) {
  if (valor.trim().startsWith('+')) return valor.replace(/[^\d+\s]/g, '').slice(0, 20); // número de fora do Brasil
  let d = valor.replace(/\D/g, '');
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length < 3) return d;
  const corte = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}${d.length > corte ? `-${d.slice(corte)}` : ''}`;
}

function validar({ nome, email, whatsapp }) {
  const erros = {};
  if (nome.trim().length < 2) erros.nome = 'Escreva seu nome.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) erros.email = 'Confira o e-mail. Exemplo: nome@email.com';
  const n = whatsapp.replace(/\D/g, '').length;
  if (n < 10 || n > 15) erros.whatsapp = 'Escreva o WhatsApp com DDD. Exemplo: (11) 91234-5678';
  return erros;
}

export default function Formulario({ modelo, botao, abaixoBotao }) {
  const [dados, setDados] = useState({ nome: '', email: '', whatsapp: '' });
  const [erros, setErros] = useState({});
  const [falha, setFalha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const form = useRef(null);

  const mudar = (campo) => (e) => {
    const v = campo === 'whatsapp' ? mascara(e.target.value) : e.target.value;
    setDados((d) => ({ ...d, [campo]: v }));
    setErros((x) => ({ ...x, [campo]: undefined }));
  };

  async function enviar(e) {
    e.preventDefault();
    if (enviando) return;
    const novos = validar(dados);
    setErros(novos);
    const primeiro = Object.keys(novos)[0];
    if (primeiro) return form.current.elements[primeiro].focus();

    setEnviando(true);
    setFalha('');
    const query = new URLSearchParams(window.location.search);
    const origem = {};
    for (const k of ORIGEM) if (query.get(k)) origem[k] = query.get(k);
    let nivel = '';
    try {
      nivel = sessionStorage.getItem('nivel-ia') || '';
    } catch {}

    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...dados, site: form.current.elements.site.value, modelo, nivel, origem }),
      });
      if (!r.ok) throw new Error();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'lead', modelo });
      // Só a origem do anúncio vai na URL, nunca os dados do lead. A pesquisa também recebe esses parâmetros.
      const destino = new URLSearchParams({ ...origem, modelo });
      window.location.assign(`/obrigado?${destino}`);
    } catch {
      setFalha('Não foi possível enviar sua inscrição. Confira sua conexão e tente de novo.');
      setEnviando(false);
    }
  }

  const campo = (nome, rotulo, extra) => (
    <div className="campo">
      <label htmlFor={nome}>{rotulo}</label>
      <input
        id={nome}
        name={nome}
        value={dados[nome]}
        onChange={mudar(nome)}
        aria-invalid={!!erros[nome]}
        aria-describedby={erros[nome] ? `${nome}-erro` : undefined}
        {...extra}
      />
      {erros[nome] && (
        <p className="erro" id={`${nome}-erro`}>
          {erros[nome]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={form} id="inscricao" className="formulario" onSubmit={enviar} method="post" noValidate>
      {campo('nome', 'Nome', { type: 'text', autoComplete: 'name' })}
      {campo('email', 'E-mail', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
      {campo('whatsapp', 'WhatsApp', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '(DDD) número' })}
      <div className="escondido" aria-hidden="true">
        <label>
          Não preencha
          <input name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" className="botao" disabled={enviando}>
        {enviando ? 'ENVIANDO...' : botao}
      </button>
      {falha && (
        <p className="erro" role="alert">
          {falha}
        </p>
      )}
      <p className="abaixo-botao">{abaixoBotao}</p>
      <p className="aviso-dados">
        Usaremos seus dados para enviar informações sobre o evento e as formações do Júlio.
        {links.privacidade && (
          <>
            {' '}
            <a href={links.privacidade}>Política de privacidade</a>
          </>
        )}
      </p>
    </form>
  );
}
