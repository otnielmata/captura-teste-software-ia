// Tudo o que muda de um evento para o outro fica neste arquivo.
export const evento = {
  inicio: '2027-01-26T20:00:00-03:00', // usado na contagem regressiva
  nome: 'Teste de Software com IA: Além dos Prompts',
  dataCompleta: '26 de janeiro de 2027 | 20h | Horário de Brasília',
  dataCurta: '26 de janeiro | 20h | Horário de Brasília',
};

// Dados da página oficial da mentoria (mentoria.juliodelima.com.br).
export const mentor = {
  nome: 'Júlio de Lima',
  papel: 'Mentor em Testes de Software',
  credenciais: [
    ['15 anos', 'de experiência em testes de software'],
    ['Mestre', 'em Engenharia Elétrica e Computação, com foco em Inteligência Artificial, pelo Mackenzie'],
    ['Manager', 'de engenharia de qualidade em uma empresa nos Estados Unidos'],
    ['Quase 4 mil', 'alunos inscritos na Mentoria'],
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
    120: ['utm_source', 'sbnov26source'],
    122: ['utm_campaign', 'sbnov26campaing'],
    124: ['utm_content', 'sbnov26content'],
    123: ['utm_medium', 'sbnov26medium'],
    121: ['utm_term', 'sbnov26termo'],
  },
  campoId: 125,
  campoData: 126, // preenchido com a data do dia (horário de Brasília)
};

// Página de obrigado: como o lead é levado ao WhatsApp.
export const obrigado = {
  segundosSemResponder: 60, // sem tocar na pesquisa, abre o aviso do WhatsApp
  segundosContagem: 20, // depois do aviso, abre o WhatsApp sozinho
  segundosPesquisaIniciada: 240, // quem começou a pesquisa vê o aviso, sem contagem
};
