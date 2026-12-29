'use client';

import { useState } from 'react';

const niveis = [
  ['NÍVEL 1', 'CONSULTA', 'Utiliza IA para esclarecer dúvidas, pesquisar informações e produzir textos.'],
  ['NÍVEL 2', 'GERAÇÃO', 'Utiliza IA para gerar cenários de testes, códigos, automações e documentações.'],
  ['NÍVEL 3', 'INTEGRAÇÃO', 'Conecta a Inteligência Artificial às ferramentas, aplicações e ambientes de trabalho.'],
  [
    'NÍVEL 4',
    'ORQUESTRAÇÃO E AVALIAÇÃO',
    'Estrutura agentes, coordena atividades e estabelece critérios para avaliar a qualidade dos resultados produzidos pela IA.',
  ],
];

export default function Niveis() {
  const [escolhido, setEscolhido] = useState(null);

  function escolher(i) {
    setEscolhido(i);
    try {
      sessionStorage.setItem('nivel-ia', `${i + 1} - ${niveis[i][1]}`); // segue junto com o lead
    } catch {}
  }

  return (
    <fieldset className="niveis">
      <legend className="escondido">Em qual nível você está?</legend>
      {niveis.map(([nivel, nome, descricao], i) => (
        <label key={nivel} className={`nivel n${i + 1} ${escolhido === i ? 'escolhido' : ''}`}>
          <input type="radio" name="nivel" checked={escolhido === i} onChange={() => escolher(i)} />
          <span className="nivel-nome">
            {nivel} — {nome}
          </span>
          <span className="nivel-texto">{descricao}</span>
        </label>
      ))}
    </fieldset>
  );
}
