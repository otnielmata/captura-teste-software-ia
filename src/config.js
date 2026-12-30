// Tudo o que muda de um evento para o outro fica neste arquivo.
export const evento = {
  inicio: '2027-01-26T20:00:00-03:00', // usado na contagem regressiva
  nome: 'Teste de Software com IA: Além dos Prompts',
  dataCompleta: '26 de janeiro de 2027 | 20h | Horário de Brasília',
  dataCurta: '26 de janeiro | 20h | Horário de Brasília',
};

export const dominios = {
  raiz: 'mentoriaemtestescomia.com.br', // leva ao site da Mentoria
  mentoria: 'https://mentoria.juliodelima.com.br/',
  eventos: 'eventos.mentoriaemtestescomia.com.br', // páginas de captura
  bio: 'bio.mentoriaemtestescomia.com.br', // alterna entre os 4 modelos
};

// Parâmetros que o link da bio acrescenta.
export const bio = { utm_source: 'org', utm_medium: '', utm_campaign: 'insta-bio' };

// Dados confirmados pelo Otniel em 30/12/2026.
export const mentor = {
  nome: 'Júlio de Lima',
  papel: 'Mentor em Testes de Software',
  credenciais: [
    ['17 anos', 'de experiência em testes de software'],
    ['Mestre', 'em Engenharia Elétrica e Computação, com foco em Inteligência Artificial, pelo Mackenzie'],
    ['Manager', 'de engenharia de qualidade em uma empresa nos Estados Unidos'],
    ['Mais de 4 mil', 'alunos já fizeram a Mentoria'],
  ],
};

export const links = {
  whatsapp: 'https://juliodelima.com.br/wpp/',
  pesquisa: 'https://form.respondi.app/YGjbr1HB',
  // Preencha para mostrar o link "Política de privacidade" abaixo do formulário.
  privacidade: '',
};

// ActiveCampaign: cada modelo usa um formulário (veja `form` em modelos.js).
export const activeCampaign = {
  endereco: 'https://ofsys.activehosted.com/proc.php',
  id: 'MTQS2.0-6', // campo ID, igual em todos os modelos
  // Campos ocultos. Cada um aceita o parâmetro padrão (utm_...) ou o nome do campo no ActiveCampaign.
  campos: {
    135: ['utm_source', 'mtqs206source'],
    137: ['utm_campaign', 'mtqs206campaing'],
    139: ['utm_content', 'mtqs206content'],
    138: ['utm_medium', 'mtqs206medium'],
    136: ['utm_term', 'mtqs206termo'],
  },
  campoId: 140,
  campoData: 141, // preenchido com a data do dia (horário de Brasília)
};

// Página de obrigado: como o lead é levado ao WhatsApp.
export const obrigado = {
  segundosSemResponder: 60, // sem tocar na pesquisa, abre o aviso do WhatsApp
  segundosContagem: 20, // depois do aviso, abre o WhatsApp sozinho
  segundosPesquisaIniciada: 240, // quem começou a pesquisa vê o aviso, sem contagem
};

// Período da captação, usado nos relatórios.
export const captacao = { inicio: '2027-01-01', fim: '2027-01-25' };
