'use client';

import { useState } from 'react';
import { MINIMO, recortes } from './calculo';
import { Bloco, Escolha, Numeros, Tabela, Tela, evento, num, pct } from './partes';

const somar = (ev, qual) => Object.entries(ev).reduce((t, [e, v]) => (qual === 'todos' || e === qual ? [t[0] + v[0], t[1] + v[1]] : t), [0, 0]);
const linhas = (lista, qual) => lista.map((x) => { const [n, c] = somar(x.ev, qual); return { nome: x.nome, n, c, taxa: n ? c / n : 0 }; }).filter((x) => x.n);
const vezes = (a, b) => `${(a / b).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}x`;

function Pergunta({ q, qual, media }) {
  const todas = linhas(q.respostas, qual).filter((r) => r.nome !== 'Outra resposta');
  const boas = todas.filter((r) => r.n >= MINIMO).sort((a, b) => b.taxa - a.taxa);
  const vistas = q.id === 'estado' ? boas.filter((r) => r.n >= 150).slice(0, 10) : boas;
  const maior = Math.max(...vistas.map((r) => r.taxa), media, 1e-9);
  return (
    <article className="pergunta">
      <h3>{q.nome}</h3>
      <ul>
        {vistas.map((r) => (
          <li key={r.nome} className={r.taxa >= media ? 'acima' : ''}>
            <span className="r-nome">{r.nome}</span>
            <span className="r-taxa">{pct(r.c, r.n)}</span>
            <span className="r-trilho"><i style={{ width: `${(r.taxa / maior) * 100}%` }} /><b style={{ left: `${(media / maior) * 100}%` }} /></span>
            <span className="r-base">{num(r.c)} de {num(r.n)}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Conteudo({ d, qual }) {
  const [corte, setCorte] = useState('canal');
  if (d.vazio) return <p className="aviso">Ainda não há compras ligadas a leads. Confira se a guia com os alunos (colunas E-mail, Turma e Data da compra) está na planilha.</p>;
  const eventos = d.eventos.filter((e) => qual === 'todos' || e.nome === qual);
  const total = (k) => eventos.reduce((t, e) => t + e[k], 0);
  const media = total('achados') / total('responderam');

  const melhor = d.perguntas.filter((q) => q.id !== 'estado').map((q) => {
    const r = linhas(q.respostas, qual).filter((x) => x.nome !== 'Outra resposta' && x.n >= 150).sort((a, b) => b.taxa - a.taxa);
    return r.length > 1 && { pergunta: q.nome, alto: r[0], baixo: r.at(-1), forca: r.reduce((t, x) => t + ((x.c - x.n * media) ** 2) / (x.n * media), 0) };
  }).filter(Boolean).sort((a, b) => b.forca - a.forca);

  const origens = linhas(d.origens[corte], qual).filter((o) => o.n >= MINIMO);
  const quente = Object.fromEntries(Object.entries(d.quentes).map(([k, ev]) => [k, somar(ev, qual)]));

  return (
    <>
      <Numeros
        itens={[
          ['Responderam à pesquisa', num(total('responderam')), `fora ${num(total('jaAlunos'))} que já eram alunos`],
          ['Compraram depois', num(total('achados')), `de ${num(total('compras'))} compras novas no período`],
          ['Conversão média', pct(total('achados'), total('responderam')), 'de quem respondeu à pesquisa', true],
          ['Perfil quente', pct(d.prova.quente[1], d.prova.quente[0]), `compram, contra ${pct(d.prova.frio[1], d.prova.frio[0])} do perfil frio`],
          ['Compradores achados', pct(d.prova.quente[1], d.prova.total, 0), 'estavam nos 20% de leads com melhor nota'],
        ]}
      />
      <Bloco titulo="Quem mais compra" sub="A resposta que mais converte em cada pergunta, da que mais separa comprador para a que menos separa.">
        <Tabela
          colunas={[
            ['Pergunta', (l) => l.pergunta],
            ['Compra mais', (l) => l.alto.nome, 'texto'],
            ['Conversão', (l) => pct(l.alto.c, l.alto.n)],
            ['Compra menos', (l) => l.baixo.nome, 'texto'],
            ['Conversão ', (l) => pct(l.baixo.c, l.baixo.n)],
            ['Diferença', (l) => (l.baixo.c ? vezes(l.alto.taxa, l.baixo.taxa) : '–')],
          ]}
          linhas={melhor}
          vazio="Poucas respostas neste evento para comparar."
        />
      </Bloco>
      <Bloco titulo="Conversão por resposta" sub={`O traço marca a média, ${pct(total('achados'), total('responderam'))}. Respostas com menos de ${MINIMO} pessoas ficam de fora.`}>
        <div className="perguntas">{d.perguntas.map((q) => <Pergunta key={q.id} q={q} qual={qual} media={media} />)}</div>
      </Bloco>
      {qual === 'todos' && (
        <Bloco titulo="Combinações que mais convertem" sub="Duas respostas juntas, com pelo menos 150 pessoas e 10 compras. Use para montar público e criativo.">
          <Tabela
            colunas={[
              ['Combinação', (l) => l.respostas.map(([p, r]) => `${p}: ${r}`).join(' + ')],
              ['Pessoas', (l) => num(l.n)],
              ['Compras', (l) => num(l.c)],
              ['Conversão', (l) => pct(l.c, l.n)],
            ]}
            linhas={d.pares.map((p) => ({ ...p, nome: p.respostas.join() }))}
            barra={(l) => l.c / l.n}
          />
        </Bloco>
      )}
      <Bloco titulo="Onde estão os compradores" sub="Leads de cada origem que viraram alunos. Origens com menos de 40 leads ficam de fora." lado={<Escolha nome="Agrupar por" opcoes={recortes} valor={corte} mudar={setCorte} />}>
        <Tabela
          colunas={[
            [recortes.find(([id]) => id === corte)[1], (l) => l.nome],
            ['Leads', (l) => num(l.n)],
            ['Compras', (l) => num(l.c)],
            ['Conversão', (l) => pct(l.c, l.n)],
            ...(corte === 'canal' ? [['Perfil quente', (l) => (quente[l.nome]?.[0] >= MINIMO ? pct(quente[l.nome][1], quente[l.nome][0], 0) : '–')]] : []),
          ]}
          linhas={origens.sort((a, b) => b.taxa - a.taxa)}
          barra={(l) => l.taxa}
          vazio="Sem origens com gente suficiente neste evento."
        />
      </Bloco>
      <Bloco titulo="O que eles escrevem" sub="Temas achados nas respostas abertas sobre objetivo e desafio. Bom ponto de partida para os textos dos anúncios.">
        <Tabela
          colunas={[['Tema', (l) => l.nome], ['Pessoas', (l) => num(l.n)], ['Compras', (l) => num(l.c)], ['Conversão', (l) => pct(l.c, l.n)]]}
          linhas={linhas(d.temas, qual).filter((t) => t.n >= MINIMO).sort((a, b) => b.taxa - a.taxa)}
          barra={(l) => l.taxa}
          vazio="Sem respostas abertas suficientes."
        />
      </Bloco>
      <p className="nota rodape-rel">Compra: aluno com data de compra entre 7 dias antes e 45 dias depois do fim da captação do evento, encontrado pelo e-mail ou por outro e-mail com o mesmo telefone. Quem comprou com um e-mail que não aparece nos leads não entra na conta. Perfil quente são os 20% de leads com respostas mais parecidas com as de quem comprou; frio, os 40% menos parecidos. Esses números vêm de um teste em que a nota é calculada sem o evento avaliado, somando todos os eventos. São poucas compras por resposta, então trate diferenças pequenas como empate.</p>
    </>
  );
}

export default function Perfil() {
  const [qual, setQual] = useState('todos');
  const [nomes, setNomes] = useState([]);
  return (
    <Tela
      qual="perfil"
      titulo="Perfil que mais compra"
      sub="Pesquisas dos eventos anteriores cruzadas com a base de alunos"
      filtro={<Escolha nome="Evento" opcoes={[['todos', 'Todos'], ...nomes.map((n) => [n, evento(n)])]} valor={qual} mudar={setQual} />}
    >
      {(d) => <Ler d={d} qual={qual} nomes={nomes} setNomes={setNomes} />}
    </Tela>
  );
}

function Ler({ d, qual, nomes, setNomes }) {
  const lista = d.vazio ? [] : d.eventos.map((e) => e.nome);
  if (lista.join() !== nomes.join()) queueMicrotask(() => setNomes(lista));
  return <Conteudo d={d} qual={qual} />;
}
