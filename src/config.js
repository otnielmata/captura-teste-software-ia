// Tudo o que muda de um evento para o outro fica neste arquivo.
export const evento = {
  nome: 'Teste de Software com IA: Além dos Prompts',
  dataCompleta: '26 de janeiro de 2027 | 20h | Horário de Brasília',
  dataCurta: '26 de janeiro | 20h | Horário de Brasília',
};

export const links = {
  whatsapp: 'https://juliodelima.com.br/wpp/',
  pesquisa: 'https://form.respondi.app/YGjbr1HB',
  // Preencha para mostrar o link "Política de privacidade" abaixo do formulário.
  privacidade: '',
};

// Página de obrigado: como o lead é levado ao WhatsApp.
export const obrigado = {
  segundosSemResponder: 60, // sem tocar na pesquisa, abre o aviso do WhatsApp
  segundosContagem: 20, // depois do aviso, abre o WhatsApp sozinho
  segundosPesquisaIniciada: 240, // quem começou a pesquisa vê o aviso, sem contagem
};
