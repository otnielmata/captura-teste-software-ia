'use client';

import { useRef, useState } from 'react';
import { links } from '@/config';
import { modelos } from '@/modelos';
import { enviar, montarEnvio } from '@/activecampaign';

function mascara(valor) {
  if (valor.trim().startsWith('+')) return valor.replace(/[^\d+\s]/g, '').slice(0, 20); // número de fora do Brasil
  let d = valor.replace(/\D/g, '');
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length < 3) return d;
  const corte = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}${d.length > corte ? `-${d.slice(corte)}` : ''}`;
}

const internacional = (v) => (v.trim().startsWith('+') ? `+${v.replace(/\D/g, '')}` : `+55${v.replace(/\D/g, '')}`);

function validar({ email, whatsapp }) {
  const erros = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) erros.email = 'Confira o e-mail. Exemplo: nome@email.com';
  const n = whatsapp.replace(/\D/g, '').length;
  if (n < 10 || n > 15) erros.whatsapp = 'Escreva o WhatsApp com DDD. Exemplo: (11) 91234-5678';
  return erros;
}

export default function Formulario({ modelo }) {
  const { botao, abaixoBotao, form } = modelos[modelo];
  const [dados, setDados] = useState({ email: '', whatsapp: '' });
  const [erros, setErros] = useState({});
  const [falha, setFalha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const ref = useRef(null);

  const mudar = (campo) => (e) => {
    const v = campo === 'whatsapp' ? mascara(e.target.value) : e.target.value;
    setDados((d) => ({ ...d, [campo]: v }));
    setErros((x) => ({ ...x, [campo]: undefined }));
  };

  async function aoEnviar(e) {
    e.preventDefault();
    if (enviando) return;
    const novos = validar(dados);
    setErros(novos);
    const primeiro = Object.keys(novos)[0];
    if (primeiro) return ref.current.elements[primeiro].focus();

    setEnviando(true);
    setFalha('');
    const busca = window.location.search;
    // Só a origem do anúncio segue para a página de obrigado, nunca os dados do lead.
    const destino = new URLSearchParams();
    new URLSearchParams(busca).forEach((v, k) => {
      if (/^(utm_|mtqs206|fbclid$|gclid$)/.test(k)) destino.set(k, v);
    });
    destino.set('modelo', modelo);
    try {
      // O ActiveCampaign pode abrir o /obrigado sozinho, sem parâmetros. A página recupera daqui.
      try {
        sessionStorage.setItem('inscricao', destino);
      } catch {}
      // Campo invisível: só robôs preenchem, e aí nada é enviado.
      if (!ref.current.elements.site.value) {
        await enviar(montarEnvio({ form, email: dados.email.trim(), telefone: internacional(dados.whatsapp), busca }));
      }
      window.location.assign(`/obrigado?${destino}`);
    } catch (erro) {
      setFalha(erro.message);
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
    <form ref={ref} id="inscricao" className="formulario" onSubmit={aoEnviar} method="post" noValidate>
      {campo('email', 'E-mail', { type: 'email', autoComplete: 'email', inputMode: 'email', placeholder: 'nome@email.com' })}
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
