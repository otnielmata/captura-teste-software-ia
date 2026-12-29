'use client';

import { useEffect, useState } from 'react';

// No celular, o botão de inscrição acompanha a página enquanto o formulário está fora da tela.
export default function BotaoFixo() {
  const [mostra, setMostra] = useState(false);
  useEffect(() => {
    const olho = new IntersectionObserver(([x]) => setMostra(!x.isIntersecting && x.boundingClientRect.top < 0));
    olho.observe(document.querySelector('#inscricao'));
    return () => olho.disconnect();
  }, []);
  return (
    <div className={`fixo ${mostra ? 'mostra' : ''}`} inert={!mostra}>
      <a className="botao" href="#inscricao">
        QUERO ME INSCREVER GRATUITAMENTE
      </a>
    </div>
  );
}
