// Contas dos relatórios. Só funções puras: recebem os dados da planilha e devolvem números, sem dados pessoais.

export const perguntas = [
  ['idade', 'Idade'],
  ['sexo', 'Sexo'],
  ['cargo', 'Cargo em testes'],
  ['nivel', 'Nível em testes'],
  ['salario', 'Faixa salarial'],
  ['conhece', 'Já ouviu falar da Mentoria'],
  ['tempo', 'Há quanto tempo conhece o Júlio'],
  ['estado', 'Estado'],
];
const usadas = [0, 1, 2, 3, 4, 5, 6]; // perguntas que entram na nota (estado fica de fora: poucas pessoas em cada)

export const temas = {
  transicao: 'Objetivo: entrar ou migrar para a área',
  recolocacao: 'Objetivo: emprego ou recolocação',
  automacao: 'Objetivo: automação',
  ia: 'Objetivo: IA',
  salario: 'Objetivo: ganhar mais',
  exterior: 'Objetivo: exterior',
  dinheiro: 'Desafio: dinheiro',
  tempo: 'Desafio: tempo',
  tecnico: 'Desafio: parte técnica',
  confianca: 'Desafio: medo, foco ou disciplina',
};

const nomes = {
  'Começando do zero (Em transição ou iniciando)': 'Começando do zero',
  'Não atuo na área de Testes de Software': 'Não atua na área',
  'Há bastante tempo (mais de 1 ano).': 'Mais de 1 ano',
  'Acabei de conhecer através dos anúncios do evento.': 'Acabou de conhecer pelos anúncios',
  'Há pouco tempo (cerca de 1 a 3 meses).': '1 a 3 meses',
  'Há mais ou menos 6 meses.': 'Cerca de 6 meses',
  'Recebi indicação agora de conhecidos, sobre o evento': 'Indicação de conhecidos',
};
const OUTRA = 'Outra resposta';
export const MINIMO = 40; // com menos gente que isso, a taxa não diz nada

const mais = (iso, n) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const entre = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

// ---------- origem ----------
export function canal(source, campaign) {
  const s = source.toLowerCase();
  const c = campaign.toLowerCase();
  if (/^yb|youtube|^gg|google/.test(s) && s !== 'org') return 'YouTube e Google Ads';
  if (s === 'pg-fr') return 'Meta Ads, público frio';
  if (/^(pg|fb|ig|meta|facebook|instagram)/.test(s)) return 'Meta Ads, público quente';
  if (/^pes?q|^pequisa/.test(c)) return 'Link da pesquisa (origem perdida)';
  if (/insta-bio|^bio/.test(c) || s === 'bio') return 'Bio do Instagram';
  if (/insta|stor/.test(c)) return 'Instagram orgânico';
  if (/^lista|mail/.test(c)) return 'Lista de e-mail';
  if (/^w(pp|hats|a$)/.test(c) || /^w(pp|hats)/.test(s)) return 'WhatsApp';
  if (/^y(b|t)|youtube/.test(c)) return 'YouTube orgânico';
  if (!s && !c) return 'Direto (sem origem)';
  return c && c !== 'org' ? `Orgânico: ${campaign}` : source || 'Orgânico';
}

export const recortes = [
  ['canal', 'Canal'],
  ['posicao', 'Posicionamento'],
  ['publico', 'Público'],
  ['criativo', 'Criativo'],
  ['campanha', 'Campanha'],
];
const SEM = '(sem parâmetro)';
function origem([source, medium, campaign, content, term]) {
  return { canal: canal(source, campaign), posicao: campaign || SEM, publico: medium || SEM, criativo: content || SEM, campanha: term || SEM };
}

// ---------- quem é quem ----------
// Junta e-mails que usaram o mesmo telefone e diz se a pessoa já era aluna, comprou no evento ou não comprou.
function situacao(evento, alunos) {
  const compras = new Map();
  for (const [d, n] of alunos.quem) if (!compras.has(n) || compras.get(n) > d) compras.set(n, d);
  const doFone = new Map();
  for (const [e, f] of [...evento.leads.map((l) => [l[6], l[7]]), ...evento.pesquisa.map((p) => [p[10], p[11]])]) {
    if (!f) continue;
    if (!doFone.has(f)) doFone.set(f, new Set());
    doFone.get(f).add(e);
  }
  const fim = evento.leads.reduce((m, l) => (l[0] > m ? l[0] : m), '');
  const de = fim && mais(fim, -7);
  const ate = fim && mais(fim, 45);
  return {
    de,
    ate,
    ver(e, f) {
      const datas = [e, ...(doFone.get(f) || [])].map((x) => compras.get(x)).filter(Boolean);
      if (datas.some((d) => d < de)) return 'aluno';
      return datas.some((d) => d <= ate) ? 'comprou' : 'nao';
    },
  };
}

function unicos(linhas, chaves) {
  const vistos = new Set();
  return linhas.filter((l) => {
    const ks = chaves(l).filter(Boolean);
    if (ks.some((k) => vistos.has(k))) return false;
    ks.forEach((k) => vistos.add(k));
    return true;
  });
}

function preparar(evento, alunos) {
  const s = situacao(evento, alunos);
  const pesquisa = unicos([...evento.pesquisa].sort((a, b) => (a[0] < b[0] ? 1 : -1)), (p) => [p[10], p[11]]).map((p) => ({
    dia: p[0],
    respostas: p.slice(1, 9).map((r) => (/^[\d.,\s-]*$/.test(r) ? '' : nomes[r] || r)),
    temas: p[9] ? p[9].split(' ') : [],
    e: p[10],
    f: p[11],
    s: s.ver(p[10], p[11]),
  }));
  const leads = unicos(evento.leads, (l) => [l[6]]).map((l) => ({ dia: l[0], ...origem(l.slice(1, 6)), e: l[6], f: l[7], s: s.ver(l[6], l[7]) }));
  const compras = Object.entries(alunos.dias).reduce((t, [d, n]) => (s.de && d >= s.de && d <= s.ate ? t + n : t), 0);
  return { nome: evento.nome, leads, pesquisa, compras };
}

// ---------- nota do perfil (regressão logística com regularização) ----------
const sig = (z) => 1 / (1 + Math.exp(-z));

function resolver(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p], b[i], b[p]] = [A[p], A[i], b[p], b[i]];
    for (let r = i + 1; r < n; r++) {
      const k = A[r][i] / A[i][i];
      if (!k) continue;
      for (let c = i; c < n; c++) A[r][c] -= k * A[i][c];
      b[r] -= k * b[i];
    }
  }
  for (let i = n - 1; i >= 0; i--) {
    for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c];
    b[i] /= A[i][i];
  }
  return b;
}

export function treinar(pessoas) {
  const indice = usadas.map((q) => {
    const conta = new Map();
    for (const p of pessoas) conta.set(p.respostas[q], (conta.get(p.respostas[q]) || 0) + 1);
    return new Map([...conta].filter(([r, n]) => r && n >= MINIMO).map(([r]) => [r, 0]));
  });
  let k = 1;
  indice.forEach((m) => m.forEach((_, r) => m.set(r, k++)));
  const linha = (p) => usadas.map((q, i) => indice[i].get(p.respostas[q])).filter(Boolean);
  const X = pessoas.map(linha);
  const y = pessoas.map((p) => (p.s === 'comprou' ? 1 : 0));
  let w = Array(k).fill(0);
  for (let volta = 0; volta < 12; volta++) {
    const H = Array.from({ length: k }, (_, i) => Object.assign(Array(k).fill(0), { [i]: i ? 20 : 1e-6 }));
    const g = w.map((v, i) => (i ? 20 * v : 0));
    X.forEach((x, n) => {
      const cols = [0, ...x];
      const p = sig(cols.reduce((t, c) => t + w[c], 0));
      for (const a of cols) {
        g[a] += p - y[n];
        for (const b of cols) H[a][b] += p * (1 - p);
      }
    });
    const passo = resolver(H, g);
    w = w.map((v, i) => v - passo[i]);
    if (Math.max(...passo.map(Math.abs)) < 1e-6) break;
  }
  const chance = (p) => sig([0, ...linha(p)].reduce((t, c) => t + w[c], 0));
  const notas = pessoas.map(chance).sort((a, b) => b - a);
  const quente = notas[Math.floor(notas.length * 0.2)] ?? 1;
  const morno = notas[Math.floor(notas.length * 0.6)] ?? 0;
  return { pesos: { w, indice: indice.map((m) => [...m]) }, quente, morno };
}

export function avaliador({ pesos, quente, morno }) {
  const indice = pesos.indice.map((m) => new Map(m));
  const chance = (p) => sig(usadas.reduce((t, q, i) => t + (pesos.w[indice[i].get(p.respostas[q])] || 0), pesos.w[0]));
  return (p) => {
    const c = chance(p);
    return { chance: c, faixa: c >= quente ? 'quente' : c >= morno ? 'morno' : 'frio' };
  };
}

// ---------- relatório de perfil ----------
const novos = (l) => l.filter((x) => x.s !== 'aluno');

function contar(linhas, chave) {
  const m = new Map();
  for (const x of linhas) {
    for (const k of [].concat(chave(x))) {
      const v = m.get(k) || [0, 0];
      v[0]++;
      if (x.s === 'comprou') v[1]++;
      m.set(k, v);
    }
  }
  return m;
}
// { resposta: { JAN2026: [pessoas, compras] } }
function porEvento(eventos, lista, chave) {
  const saida = {};
  for (const ev of eventos) for (const [k, v] of contar(novos(ev[lista]), chave)) (saida[k] ||= {})[ev.nome] = v;
  return Object.entries(saida)
    .map(([nome, ev]) => ({ nome, ev }))
    .filter((x) => Object.values(x.ev).reduce((t, v) => t + v[0], 0) >= 10);
}

const ordemMes = 'JANFEVMARABRMAIJUNJULAGOSETOUTNOVDEZ';
const ordem = (n) => Number(n.slice(3)) * 100 + ordemMes.indexOf(n.slice(0, 3)) / 3;

export function historico(dados) {
  const eventos = dados.eventos
    .filter((e) => e.leads.length && e.pesquisa.length)
    .map((e) => preparar(e, dados.alunos))
    .sort((a, b) => ordem(a.nome) - ordem(b.nome));
  const comVendas = eventos.filter((e) => e.pesquisa.some((p) => p.s === 'comprou'));
  const pessoas = comVendas.flatMap((e) => novos(e.pesquisa).map((p) => ({ ...p, ev: e.nome })));
  if (!pessoas.length) return { vazio: true, eventos: eventos.map((e) => ({ nome: e.nome, leads: e.leads.length })) };

  const grandes = perguntas.map((_, q) => new Set([...contar(pessoas, (p) => p.respostas[q])].filter(([r, v]) => r && v[0] >= MINIMO).map(([r]) => r)));
  const resposta = (p, q) => (grandes[q].has(p.respostas[q]) ? p.respostas[q] : OUTRA);

  const modelo = treinar(pessoas);
  const nota = avaliador(modelo);

  // Prova: a nota é treinada sem um evento e testada nele.
  const prova = { quente: [0, 0], frio: [0, 0], total: 0 };
  if (comVendas.length > 1) {
    for (const ev of comVendas) {
      const n = avaliador(treinar(pessoas.filter((p) => p.ev !== ev.nome)));
      const teste = novos(ev.pesquisa).map((p) => [n(p).chance, p.s === 'comprou']).sort((a, b) => b[0] - a[0]);
      const partes = { quente: teste.slice(0, Math.round(teste.length * 0.2)), frio: teste.slice(Math.round(teste.length * 0.6)) };
      for (const k of ['quente', 'frio']) {
        prova[k][0] += partes[k].length;
        prova[k][1] += partes[k].filter((t) => t[1]).length;
      }
      prova.total += teste.filter((t) => t[1]).length;
    }
  }

  // Combinações de duas respostas com gente suficiente
  const pares = [];
  for (let a = 0; a < 7; a++) {
    for (let b = a + 1; b < 7; b++) {
      for (const [k, [n, c]] of contar(pessoas, (p) => `${resposta(p, a)}|${resposta(p, b)}`)) {
        if (n >= 150 && c >= 10 && !k.includes(OUTRA)) pares.push({ respostas: k.split('|').map((r, i) => [perguntas[i ? b : a][1], r]), n, c });
      }
    }
  }

  const daPessoa = comVendas.map((e) => new Map(e.pesquisa.flatMap((p) => [[p.e, nota(p).faixa], p.f && [`f${p.f}`, nota(p).faixa]].filter(Boolean))));
  const quentes = {};
  comVendas.forEach((e, i) => novos(e.leads).forEach((l) => {
    const f = daPessoa[i].get(l.e) || daPessoa[i].get(`f${l.f}`);
    if (!f) return;
    const v = ((quentes[l.canal] ||= {})[e.nome] ||= [0, 0]);
    v[0]++;
    if (f === 'quente') v[1]++;
  }));

  return {
    eventos: eventos.map((e) => {
      const p = novos(e.pesquisa);
      const inicio = e.leads.reduce((m, l) => (l.dia && l.dia < m ? l.dia : m), '9');
      const ritmo = [];
      for (const l of e.leads) if (l.dia) ritmo[entre(inicio, l.dia)] = (ritmo[entre(inicio, l.dia)] || 0) + 1;
      let soma = 0;
      return {
        nome: e.nome,
        leads: e.leads.length,
        responderam: p.length,
        jaAlunos: e.pesquisa.length - p.length,
        compras: e.compras,
        achados: p.filter((x) => x.s === 'comprou').length,
        ritmo: Array.from(ritmo, (n) => (soma += n || 0)),
      };
    }),
    perguntas: perguntas.map(([id, nome], q) => ({ id, nome, respostas: porEvento(comVendas, 'pesquisa', (p) => resposta(p, q)) })),
    temas: porEvento(comVendas, 'pesquisa', (p) => p.temas).map((t) => ({ ...t, nome: temas[t.nome] || t.nome })),
    origens: Object.fromEntries(recortes.map(([id]) => [id, porEvento(comVendas, 'leads', (l) => l[id])])),
    pares: pares.sort((x, y) => y.c / y.n - x.c / x.n).slice(0, 8),
    quentes,
    prova,
    modelo,
  };
}

// ---------- relatório de captação ----------
export function captacao(dados, hist, { inicio, fim, hoje }) {
  const ev = dados.eventos[0];
  const base = preparar(ev, dados.alunos);
  const nota = hist?.modelo ? avaliador(hist.modelo) : null;
  const perfil = new Map();
  for (const p of base.pesquisa) {
    const f = nota ? nota(p).faixa : 'sem';
    perfil.set(p.e, f);
    if (p.f) perfil.set(`f${p.f}`, f);
  }
  const leads = base.leads
    .filter((l) => l.dia)
    .map(({ e, f, s, ...l }) => ({ ...l, perfil: perfil.get(e) || perfil.get(`f${f}`) || '', aluno: s === 'aluno' }));

  const acessos = (dados.acessos || [])
    .filter((a) => a[0] && !/^teste/i.test(a[3]))
    .map((a) => {
      const quando = new Date(a[0]).toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
      return { quando, dia: quando.slice(0, 10), tipo: a[1], pagina: a[2], ...origem([a[3], a[4], a[5], a[6], a[7]]), v: a[8] };
    });

  const converteu = {};
  for (const [id] of recortes) {
    converteu[id] = {};
    for (const o of hist?.origens?.[id] || []) converteu[id][o.nome] = Object.values(o.ev).reduce((t, v) => [t[0] + v[0], t[1] + v[1]], [0, 0]);
  }

  const periodos = {};
  for (const [nome, de] of [['hoje', hoje], ['7', mais(hoje, -6)], ['tudo', inicio]]) {
    const L = leads.filter((l) => l.dia >= de && l.dia <= hoje);
    const A = acessos.filter((a) => a.dia >= de && a.dia <= hoje);
    const visitas = A.filter((a) => a.tipo === 'visita');
    const tabela = (chave, comLeads = true) => {
      const m = new Map();
      const linha = (k) => m.get(k) || m.set(k, { nome: k, visitas: 0, v: new Set(), leads: 0, resp: 0, quente: 0, inscricoes: 0 }).get(k);
      for (const a of A) {
        const x = linha(a[chave]);
        if (a.tipo === 'visita') {
          x.visitas++;
          x.v.add(`${a.dia}${a.v}`);
        }
        if (a.tipo === 'lead') x.inscricoes++;
      }
      if (comLeads) {
        for (const l of L) {
          const x = linha(l[chave]);
          x.leads++;
          if (l.perfil) x.resp++;
          if (l.perfil === 'quente') x.quente++;
        }
      }
      return [...m.values()]
        .map(({ v, ...x }) => ({ ...x, unicos: v.size, antes: converteu[chave]?.[x.nome] || null }))
        .filter((x) => x.nome)
        .sort((a, b) => b.leads - a.leads || b.inscricoes - a.inscricoes || b.visitas - a.visitas);
    };
    const dias = [];
    for (let d = de < inicio ? inicio : de; d <= hoje; d = mais(d, 1)) dias.push({ dia: d, leads: 0, visitas: 0 });
    const porDia = new Map(dias.map((d) => [d.dia, d]));
    L.forEach((l) => porDia.get(l.dia) && porDia.get(l.dia).leads++);
    visitas.forEach((a) => porDia.get(a.dia) && porDia.get(a.dia).visitas++);
    periodos[nome] = {
      leads: L.length,
      alunos: L.filter((l) => l.aluno).length,
      visitas: visitas.length,
      unicos: new Set(visitas.map((a) => `${a.dia}${a.v}`)).size,
      inscricoes: A.filter((a) => a.tipo === 'lead').length,
      whatsapp: A.filter((a) => a.tipo === 'whatsapp').length,
      resp: L.filter((l) => l.perfil).length,
      faixas: Object.fromEntries(['quente', 'morno', 'frio'].map((f) => [f, L.filter((l) => l.perfil === f).length])),
      dias,
      origens: Object.fromEntries(recortes.map(([id]) => [id, tabela(id)])),
      paginas: tabela('pagina', false),
    };
  }

  const ritmo = [];
  let soma = 0;
  for (let d = inicio; d <= hoje && d <= fim; d = mais(d, 1)) ritmo.push((soma += leads.filter((l) => l.dia === d).length));

  return {
    inicio,
    fim,
    hoje,
    comecou: hoje >= inicio,
    dia: Math.min(entre(inicio, hoje), entre(inicio, fim)) + 1,
    totalDias: entre(inicio, fim) + 1,
    periodos,
    ritmo,
    anteriores: (hist?.eventos || []).map((e) => ({ nome: e.nome, ritmo: e.ritmo, leads: e.leads })),
    temPerfil: !!nota,
    ultimos: acessos.slice(-100).reverse().map(({ quando, tipo, pagina, canal: c, criativo }) => ({ quando, tipo, pagina, canal: c, criativo })),
  };
}
