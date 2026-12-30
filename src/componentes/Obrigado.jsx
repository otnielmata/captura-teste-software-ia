'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { avisar } from '@/acesso';
import { links, obrigado as tempos } from '@/config';
import { modelos } from '@/modelos';

const relatorio = { lead: 'lead', pesquisa_iniciada: 'pesquisa', whatsapp: 'whatsapp' };

function registrar(event, origem) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, origem });
  const modelo = new URLSearchParams(window.location.search).get('modelo');
  if (relatorio[event] && modelos[modelo]) avisar(relatorio[event], modelos[modelo].sigla);
}

export default function Obrigado() {
  const aviso = useRef(null);
  const [contagem, setContagem] = useState(null); // null = sem abertura automática
  const [semPesquisa, setSemPesquisa] = useState(false);
  const iniciou = useRef(false); // tocou na pesquisa
  const resolvido = useRef(false); // já abriu o WhatsApp
  const jaAvisou = useRef(false);

  const abrirAviso = useCallback((comContagem) => {
    if (resolvido.current || aviso.current?.open) return;
    jaAvisou.current = true;
    aviso.current?.showModal();
    setContagem(comContagem ? tempos.segundosContagem : null);
    registrar('aviso_whatsapp', comContagem ? 'sem_resposta' : 'lembrete');
  }, []);

  // Chegou de uma inscrição: registra o lead e devolve a origem do anúncio à URL.
  // Precisa vir antes do Respondi, que lê a URL.
  useEffect(() => {
    try {
      const inscricao = sessionStorage.getItem('inscricao');
      if (!inscricao) return;
      sessionStorage.removeItem('inscricao');
      window.history.replaceState(window.history.state, '', `/obrigado?${inscricao}`);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'lead', modelo: new URLSearchParams(inscricao).get('modelo') });
      const { sigla } = modelos[new URLSearchParams(inscricao).get('modelo')];
      avisar('lead', sigla);
    } catch {}
  }, []);

  // Incorporação do Respondi. O script lê a URL da página e repassa as UTMs para a pesquisa.
  useEffect(() => {
    if (!document.querySelector('#respondi_src')) {
      const s = document.createElement('script');
      s.id = 'respondi_src';
      s.async = true;
      s.src = 'https://embed.respondi.app/embed.js';
      s.onerror = () => setSemPesquisa(true);
      document.body.appendChild(s);
    }
    const t = setTimeout(() => {
      if (!document.querySelector('[data-respondi-container] iframe')) setSemPesquisa(true);
    }, 10000);
    return () => clearTimeout(t);
  }, []);

  // Quem não toca na pesquisa é levado ao WhatsApp.
  useEffect(() => {
    let segundos = 0;
    const relogio = setInterval(() => {
      if (document.hidden) return;
      if (document.activeElement?.closest?.('[data-respondi-container]') && !iniciou.current) {
        iniciou.current = true;
        segundos = 0;
        registrar('pesquisa_iniciada');
      }
      segundos += 1;
      const limite = iniciou.current ? tempos.segundosPesquisaIniciada : tempos.segundosSemResponder;
      if (!jaAvisou.current && segundos >= limite) abrirAviso(!iniciou.current);
    }, 1000);

    // Mouse saindo pelo topo da janela (computador)
    const saida = (e) => {
      if (!e.relatedTarget && e.clientY <= 0 && !jaAvisou.current) abrirAviso(!iniciou.current);
    };
    document.addEventListener('mouseout', saida);
    return () => {
      clearInterval(relogio);
      document.removeEventListener('mouseout', saida);
    };
  }, [abrirAviso]);

  useEffect(() => {
    if (contagem === null) return;
    if (contagem <= 0) {
      resolvido.current = true;
      registrar('whatsapp', 'automatico');
      window.location.assign(links.whatsapp);
      return;
    }
    const t = setTimeout(() => setContagem((c) => (c === null ? null : c - 1)), 1000);
    return () => clearTimeout(t);
  }, [contagem]);

  function entrar(origem) {
    resolvido.current = true;
    registrar('whatsapp', origem);
    aviso.current?.close();
  }

  const Botao = ({ origem }) => (
    <a className="botao zap" href={links.whatsapp} target="_blank" rel="noopener" onClick={() => entrar(origem)}>
      ENTRAR NO GRUPO DO WHATSAPP
    </a>
  );

  return (
    <>
      <div className="caixa passos">
        <section className="passo">
          <h2>
            <span className="numero">1</span> Responda à pesquisa
          </h2>
          <p>É rápida, e suas respostas ajudam o Júlio a preparar o conteúdo do evento.</p>
          <div className="pesquisa">
            <div
              data-respondi-container=""
              data-respondi-mode="regular"
              data-respondi-src={links.pesquisa}
              data-respondi-width="100%"
              data-respondi-height="600px"
              suppressHydrationWarning
            />
            {semPesquisa && (
              <p className="pesquisa-reserva">
                A pesquisa não carregou aqui.{' '}
                <a href={links.pesquisa} target="_blank" rel="noopener">
                  Abrir a pesquisa em outra aba
                </a>
              </p>
            )}
          </div>
        </section>
        <section className="passo passo-zap">
          <h2>
            <span className="numero">2</span> Entre no grupo do WhatsApp
          </h2>
          <p>É por lá que vamos enviar os avisos do evento.</p>
          <Botao origem="passo_2" />
        </section>
      </div>

      <div className="barra-zap">
        <p>Entre no grupo para receber os avisos do evento.</p>
        <Botao origem="barra" />
      </div>

      <dialog ref={aviso} className="aviso" aria-labelledby="aviso-titulo" onClose={() => setContagem(null)}>
        <h2 id="aviso-titulo">Não saia sem entrar no grupo do WhatsApp</h2>
        <p>É por lá que vamos enviar os avisos do evento.</p>
        <Botao origem="aviso" />
        {contagem !== null && <p className="contagem">O WhatsApp abre sozinho em {contagem} segundos.</p>}
        <button type="button" className="voltar" onClick={() => aviso.current.close()}>
          {contagem !== null ? 'Quero responder à pesquisa antes' : 'Continuar na pesquisa'}
        </button>
      </dialog>
    </>
  );
}
