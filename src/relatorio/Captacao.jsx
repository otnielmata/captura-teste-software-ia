'use client';

import { useState } from 'react';
import { recortes } from './calculo';
import { Bloco, Escolha, Numeros, Tabela, Tela, data, evento, num, pct } from './partes';

const paginas = { tr: 'Transformação', au: 'Autoridade', de: 'Desafio', pr: 'Produtividade' };
const tipos = { visita: 'Visita', lead: 'Inscrição', pesquisa: 'Pesquisa', whatsapp: 'WhatsApp' };

function Barras({ dias }) {
  const [foco, setFoco] = useState(null);
  const maior = Math.max(...dias.map((d) => d.leads), 1);
  const d = foco ?? dias.at(-1);
  return (
    <figure className="barras">
      <figcaption className="mono">{data(d.dia)}: {num(d.leads)} leads{d.visitas ? `, ${num(d.visitas)} visitas` : ''}</figcaption>
      <div className="colunas" onMouseLeave={() => setFoco(null)}>
        {dias.map((x) => (
          <button key={x.dia} aria-label={`${data(x.dia)}: ${x.leads} leads, ${x.visitas} visitas`} onMouseEnter={() => setFoco(x)} onFocus={() => setFoco(x)} className={x === d ? 'foco' : ''}>
            <span style={{ height: `${(x.leads / maior) * 100}%` }} />
          </button>
        ))}
      </div>
      <div className="eixo mono"><span>{data(dias[0].dia)}</span>{dias.length > 1 && <span>{data(dias.at(-1).dia)}</span>}</div>
    </figure>
  );
}

function Ritmo({ d }) {
  const L = 560, A = 230, M = 124;
  const series = [...d.anteriores.map((e) => ({ nome: evento(e.nome), v: e.ritmo.slice(0, d.totalDias) })), { nome: 'Agora', v: d.ritmo, agora: true }].filter((s) => s.v.length);
  const topo = Math.max(...series.flatMap((s) => s.v), 1);
  const x = (i) => (i / (d.totalDias - 1)) * (L - M);
  const y = (v) => A - (v / topo) * (A - 16);
  // afasta os nomes que ficariam um em cima do outro
  const nomes = series.map((s) => ({ s, y: y(s.v.at(-1)) })).sort((a, b) => a.y - b.y);
  nomes.forEach((n, i) => { if (i && n.y - nomes[i - 1].y < 15) n.y = nomes[i - 1].y + 15; });
  const hoje = d.ritmo.length;
  const antes = d.anteriores.map((e) => [e.nome, e.ritmo[Math.min(hoje, e.ritmo.length) - 1] || 0]);
  return (
    <>
      <svg viewBox={`0 0 ${L} ${A + 22}`} role="img" aria-label={`Leads acumulados por dia de captação. ${series.map((s) => `${s.nome}: ${num(s.v.at(-1))}`).join('; ')}`}>
        <line x1="0" x2={L - M} y1={A} y2={A} className="base" />
        {series.map((s) => (
          <g key={s.nome} className={s.agora ? 'agora' : ''}>
            <polyline points={s.v.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
            {s.agora && <circle cx={x(s.v.length - 1)} cy={y(s.v.at(-1))} r="4" />}
          </g>
        ))}
        {nomes.map(({ s, y: ny }) => (
          <text key={s.nome} x={s.agora ? x(s.v.length - 1) + 9 : L - M + 8} y={ny + 4} className={s.agora ? 'agora' : ''}>{s.agora ? `Agora ${num(s.v.at(-1))}` : `${s.nome} ${num(s.v.at(-1))}`}</text>
        ))}
        <text x="0" y={A + 17}>dia 1</text>
        <text x={L - M} y={A + 17} textAnchor="end">dia {d.totalDias}</text>
      </svg>
      {hoje > 0 && antes.length > 0 && <p className="nota">No dia {hoje}, os eventos anteriores tinham {antes.map(([n, v]) => `${num(v)} (${evento(n)})`).join(', ')}.</p>}
    </>
  );
}

function Conteudo({ d, periodo }) {
  const [corte, setCorte] = useState('canal');
  const p = d.periodos[periodo];
  const temVisitas = p.visitas > 0;
  const semPlanilha = p.inscricoes >= 3 && p.leads === 0;
  const colunas = [
    [recortes.find(([id]) => id === corte)[1], (l) => l.nome],
    ['Leads', (l) => num(l.leads)],
    ['% do total', (l) => pct(l.leads, p.leads)],
    ['Visitas', (l) => (l.visitas ? num(l.visitas) : '–')],
    ['Inscrições por visita', (l) => (l.visitas ? pct(l.inscricoes, l.visitas) : '–')],
    ['Pesquisa', (l) => (l.leads ? pct(l.resp, l.leads, 0) : '–')],
    ['Perfil quente', (l) => (l.resp ? `${num(l.quente)} (${pct(l.quente, l.resp, 0)})` : '–')],
    ['Virou aluno antes', (l) => (l.antes && l.antes[0] >= 40 ? pct(l.antes[1], l.antes[0]) : '–')],
  ];
  return (
    <>
      {!d.comecou && <p className="aviso">A captação começa em {data(d.inicio)}. Os números aparecem aqui assim que os primeiros leads chegarem.</p>}
      {semPlanilha && <p className="aviso alerta">O site registrou {num(p.inscricoes)} inscrições, mas a guia TODOS OS LEADS - ACTIVE está sem leads neste período. Confira a automação que alimenta a planilha.</p>}
      <Numeros
        itens={[
          ['Leads', num(p.leads), p.alunos ? `${num(p.alunos)} já são alunos` : 'na planilha do ActiveCampaign', true],
          ['Visitas', num(p.visitas), `${num(p.unicos)} visitantes únicos por dia`],
          ['Inscrições por visita', pct(p.inscricoes, p.visitas), `${num(p.inscricoes)} inscrições contadas no site`],
          ['Pesquisa', pct(p.resp, p.leads, 0), `${num(p.resp)} responderam`],
          ['Perfil quente', num(p.faixas.quente), `${pct(p.faixas.quente, p.resp, 0)} de quem respondeu`],
        ]}
      />
      <div className="dupla">
        <Bloco titulo="Leads por dia" sub="Passe o mouse sobre a barra para ver o dia.">{p.dias.length ? <Barras dias={p.dias} /> : <p className="aviso">Ainda sem dias para mostrar.</p>}</Bloco>
        <Bloco titulo="Ritmo da captação" sub="Leads acumulados, comparados com os eventos anteriores no mesmo dia."><Ritmo d={d} /></Bloco>
      </div>
      <Bloco
        titulo="De onde vêm os leads"
        sub="Perfil quente: respostas parecidas com as de quem já comprou. Virou aluno antes: conversão da mesma origem nos eventos anteriores."
        lado={<Escolha nome="Agrupar por" opcoes={recortes} valor={corte} mudar={setCorte} />}
      >
        <Tabela colunas={colunas} linhas={p.origens[corte]} barra={(l) => l.leads} vazio="Nenhum lead ou visita neste período." />
      </Bloco>
      <Bloco titulo="Qual página capta mais" sub="Contagem feita pelo site. O link da bio alterna entre as quatro.">
        <Tabela
          colunas={[
            ['Página', (l) => `${paginas[l.nome] || l.nome} (/${l.nome})`],
            ['Visitas', (l) => num(l.visitas)],
            ['Únicos', (l) => num(l.unicos)],
            ['Inscrições', (l) => num(l.inscricoes)],
            ['Inscrições por visita', (l) => pct(l.inscricoes, l.visitas)],
          ]}
          linhas={p.paginas}
          barra={(l) => l.inscricoes}
          vazio="Ainda sem visitas registradas neste período."
        />
      </Bloco>
      <Bloco titulo="Últimos registros" sub="Os 100 mais recentes no site, de qualquer período.">
        <Tabela
          limite={15}
          colunas={[
            ['Quando', (l) => `${data(l.quando)}, ${l.quando.slice(11)}`],
            ['Tipo', (l) => <span className="tipo mono">{tipos[l.tipo] || l.tipo}</span>, 'texto'],
            ['Página', (l) => paginas[l.pagina] || l.pagina, 'texto'],
            ['Canal', (l) => l.canal, 'texto'],
            ['Criativo', (l) => l.criativo, 'texto'],
          ]}
          linhas={d.ultimos}
          vazio="Nenhuma visita registrada ainda."
        />
      </Bloco>
      {!temVisitas && p.leads > 0 && <p className="nota">As visitas começaram a ser contadas depois da instalação do relatório.</p>}
    </>
  );
}

export default function Captacao() {
  const [periodo, setPeriodo] = useState('tudo');
  return (
    <Tela
      qual="captacao"
      cada={60}
      titulo="Relatório de captação"
      sub="Teste de Software com IA: Além dos Prompts, leads por origem"
      filtro={<Escolha nome="Período" opcoes={[['hoje', 'Hoje'], ['7', '7 dias'], ['tudo', 'Captação']]} valor={periodo} mudar={setPeriodo} />}
    >
      {(d) => <Conteudo d={d} periodo={periodo} />}
    </Tela>
  );
}
