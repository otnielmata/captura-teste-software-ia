/**
 * Ponte entre a planilha de leads e os relatórios do site.
 * Nenhum e-mail, telefone ou nome sai daqui: cada pessoa vira um número.
 *
 * Instalação: veja apps-script/LEIAME.md
 */
var ATUAL = { leads: 'TODOS OS LEADS - ACTIVE', pesquisa: 'PESQUISA AVATAR' };
var MESES = 'JAN|FEV|MAR|ABR|MAI|JUN|JUL|AGO|SET|OUT|NOV|DEZ';

/** Rode uma vez. Cria a chave e a planilha de acessos, e mostra a chave no registro de execução. */
function instalar() {
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('CHAVE')) p.setProperty('CHAVE', Utilities.getUuid() + Utilities.getUuid());
  if (!p.getProperty('ACESSOS')) {
    var nova = SpreadsheetApp.create('Acessos - Captação (alimentada pelo site)');
    nova.getSheets()[0].appendRow(['quando', 'tipo', 'pagina', 'source', 'medium', 'campaign', 'content', 'term', 'visitante']);
    p.setProperty('ACESSOS', nova.getId());
  }
  Logger.log('RELATORIO_CHAVE = ' + p.getProperty('CHAVE'));
}

function doPost(e) {
  try {
    var pedido = JSON.parse(e.postData.contents);
    var p = PropertiesService.getScriptProperties();
    if (!p.getProperty('CHAVE') || pedido.chave !== p.getProperty('CHAVE')) return saida({ erro: 'chave' });
    if (pedido.acao === 'acesso') return saida(gravar(pedido.dados, p.getProperty('ACESSOS')));
    if (pedido.acao === 'atual') return saida(atual(p.getProperty('ACESSOS')));
    if (pedido.acao === 'historico') return saida(historico());
    return saida({ erro: 'acao' });
  } catch (erro) {
    return saida({ erro: String(erro) });
  }
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function gravar(d, id) {
  // O apóstrofo impede que um texto vindo da URL vire fórmula.
  var texto = function (v) { return v ? "'" + String(v).slice(0, 200) : ''; };
  SpreadsheetApp.openById(id).getSheets()[0].appendRow(
    [new Date(), texto(d.tipo), texto(d.pagina), texto(d.source), texto(d.medium), texto(d.campaign), texto(d.content), texto(d.term), texto(d.visitante)]);
  return { ok: true };
}

function atual(id) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pessoas = numerador();
  var evento = {
    nome: 'ATUAL',
    leads: lerLeads(linhas(ss.getSheetByName(ATUAL.leads)), pessoas),
    pesquisa: lerPesquisa(linhas(ss.getSheetByName(ATUAL.pesquisa)), pessoas)
  };
  var acessos = id ? linhas(SpreadsheetApp.openById(id).getSheets()[0]).slice(1).map(function (l) {
    return [l[0] instanceof Date ? l[0].getTime() : 0].concat(l.slice(1, 9).map(String));
  }) : [];
  return { eventos: [evento], alunos: lerAlunos(ss, pessoas), acessos: acessos };
}

function historico() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pessoas = numerador();
  var eventos = {};
  ss.getSheets().forEach(function (aba) {
    var nome = aba.getName();
    if (nome === ATUAL.leads || nome === ATUAL.pesquisa) return;
    var mes = nome.toUpperCase().match(new RegExp('(' + MESES + ')\\s*(20\\d\\d)\\s*$'));
    if (!mes) return;
    var tabela = linhas(aba);
    if (tabela.length < 2) return;
    var chave = mes[1] + mes[2];
    var ev = eventos[chave] || (eventos[chave] = { nome: chave, leads: [], pesquisa: [] });
    if (coluna(tabela[0], /UTM_CAMPAIGN/i) >= 0) ev.leads = lerLeads(tabela, pessoas);
    else if (coluna(tabela[0], /faixa de idade/i) >= 0) ev.pesquisa = lerPesquisa(tabela, pessoas);
  });
  return { eventos: Object.keys(eventos).map(function (k) { return eventos[k]; }), alunos: lerAlunos(ss, pessoas) };
}

function linhas(aba) {
  return aba && aba.getLastRow() ? aba.getDataRange().getValues() : [];
}

function coluna(cabecalho, padrao) {
  for (var i = 0; i < cabecalho.length; i++) if (padrao.test(String(cabecalho[i]))) return i;
  return -1;
}

/** Troca e-mail e telefone por números, iguais para a mesma pessoa dentro de uma resposta. */
function numerador() {
  var mapa = {}, total = 0;
  var numero = function (chave, criar) {
    if (!mapa[chave] && criar) mapa[chave] = ++total;
    return mapa[chave] || 0;
  };
  return {
    email: function (v, criar) { v = String(v).trim().toLowerCase(); return v.indexOf('@') > 0 ? numero('e' + v, criar) : 0; },
    fone: function (v) { v = String(v).replace(/\D/g, ''); return v.length >= 10 ? numero('f' + v.slice(-8), true) : 0; }
  };
}

function teste(email) { return /@ofsys\.com\.br\s*$/i.test(String(email)); }

/** Data como AAAA-MM-DD, vinda de data de verdade, de 31/01/2027 ou de 2027-01-31. */
function dia(v) {
  var z = function (n) { return ('0' + n).slice(-2); };
  if (v instanceof Date) return v.getFullYear() + '-' + z(v.getMonth() + 1) + '-' + z(v.getDate());
  var m = String(v).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return m[3] + '-' + z(m[2]) + '-' + z(m[1]);
  m = String(v).match(/^\d{4}-\d\d-\d\d/);
  return m ? m[0] : '';
}

/** [dia, source, medium, campaign, content, term, nº do e-mail, nº do telefone] */
function lerLeads(t, pessoas) {
  if (t.length < 2) return [];
  var h = t[0], c = {
    email: coluna(h, /e-?mail/i), fone: coluna(h, /telefone/i), data: coluna(h, /^data/i), source: coluna(h, /[IU]TM_SOURCE/i),
    medium: coluna(h, /UTM_MEDIUM/i), campaign: coluna(h, /UTM_CAMPAIGN/i), content: coluna(h, /UTM_CONTENT/i), term: coluna(h, /UTM_TERM/i)
  };
  var v = function (l, i) { return i < 0 ? '' : String(l[i]).trim(); };
  return t.slice(1).filter(function (l) { return v(l, c.email).indexOf('@') > 0 && !teste(l[c.email]) && !/^teste/i.test(v(l, c.source)); })
    .map(function (l) {
      return [dia(l[c.data]), v(l, c.source), v(l, c.medium), v(l, c.campaign), v(l, c.content), v(l, c.term), pessoas.email(l[c.email], true), pessoas.fone(v(l, c.fone))];
    });
}

var PERGUNTAS = [/faixa de idade/i, /sexo/i, /atuo na área/i, /seu nível/i, /faixa salarial/i, /ouviu falar/i, /tempo você me conhece/i, /qual estado/i];
var TEMAS = {
  transicao: [/transi|entrar|migrar|ingress|primeir|começar|iniciar/i, 'o'], recolocacao: [/recoloc|emprego|vaga/i, 'o'],
  automacao: [/automa/i, 'o'], ia: [/\bia\b|intelig/i, 'o'], salario: [/sal[aá]r|dinheiro|ganhar|financ/i, 'o'], exterior: [/exterior|intern|fora do|d[oó]lar/i, 'o'],
  dinheiro: [/dinheir|financ|grana|valor|verba|custo|preço|caro/i, 'd'], tempo: [/tempo|rotina|filh/i, 'd'],
  tecnico: [/automa|program|t[eé]cnic|c[oó]dig|conhecim/i, 'd'], confianca: [/medo|insegur|confian|foco|disciplin/i, 'd']
};

/** [dia, 8 respostas, temas dos textos livres, nº do e-mail, nº do telefone] */
function lerPesquisa(t, pessoas) {
  if (t.length < 2) return [];
  var h = t[0], email = coluna(h, /e-?mail/i), fone = coluna(h, /telefone/i), data = coluna(h, /^data/i);
  var cols = PERGUNTAS.map(function (p) { return coluna(h, p); });
  var o = coluna(h, /objetivos de carreira/i), d = coluna(h, /maior desafio/i);
  return t.slice(1).filter(function (l) { return String(l[email]).indexOf('@') > 0 && !teste(l[email]); }).map(function (l) {
    var temas = Object.keys(TEMAS).filter(function (k) { return TEMAS[k][0].test(String(l[TEMAS[k][1] === 'o' ? o : d])); });
    return [dia(l[data])].concat(cols.map(function (i) { return i < 0 ? '' : String(l[i]).trim(); }), [temas.join(' '), pessoas.email(l[email], true), pessoas.fone(l[fone])]);
  });
}

/** [dia da compra, nº do e-mail]. Só de quem também aparece como lead. O resto vira uma contagem por dia. */
function lerAlunos(ss, pessoas) {
  var abas = ss.getSheets(), quem = [], dias = {};
  for (var i = 0; i < abas.length; i++) {
    var aba = abas[i];
    if (aba.getLastRow() < 2) continue;
    var h = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0];
    var compra = coluna(h, /data da compra/i), email = coluna(h, /^e-?mail$/i);
    if (compra < 0 || email < 0) continue;
    linhas(aba).slice(1).forEach(function (l) {
      var d = dia(l[compra]), n = pessoas.email(l[email], false);
      if (!d) return;
      if (n) quem.push([d, n]);
      dias[d] = (dias[d] || 0) + 1;
    });
    break;
  }
  return { quem: quem, dias: dias };
}
