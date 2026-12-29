import { activeCampaign as ac } from '@/config';

const hoje = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()); // AAAA-MM-DD

export function montarEnvio({ form, email, telefone, busca }) {
  const url = new URLSearchParams(busca);
  const dados = new URLSearchParams({
    u: form.id, f: form.id, s: '', c: '0', m: '0', act: 'sub', v: '2', or: form.origem,
    email,
    phone: telefone,
  });
  const nome = url.get('fullname');
  if (nome) dados.set('fullname', nome.slice(0, 120));
  for (const [campo, nomes] of Object.entries(ac.campos)) {
    const valor = nomes.map((n) => url.get(n)).find(Boolean) || '';
    dados.set(`field[${campo}]`, valor.slice(0, 300));
  }
  dados.set(`field[${ac.campoId}]`, ac.id);
  dados.set(`field[${ac.campoData}]`, hoje());
  return dados;
}

// Envia do mesmo jeito que o código de incorporação do ActiveCampaign: a resposta é um script
// que chama uma destas funções. Só resolve quando o ActiveCampaign confirma o cadastro.
export function enviar(dados) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let fim = false;
    const terminar = (acao, valor) => {
      if (fim) return;
      fim = true;
      clearTimeout(limite);
      script.remove();
      acao(valor);
    };
    const limpar = (html) => new DOMParser().parseFromString(String(html || ''), 'text/html').body.textContent.trim();
    const falha = 'Não foi possível enviar sua inscrição. Confira sua conexão e tente de novo.';
    const limite = setTimeout(() => terminar(reject, new Error(falha)), 15000);

    window._show_thank_you = () => terminar(resolve);
    window._show_pc_confirmation = () => terminar(resolve);
    window._show_unsubscribe = () => terminar(resolve);
    window._show_error = (_id, mensagem) => terminar(reject, new Error(limpar(mensagem) || falha));
    window._show_field_error = (_id, _campo, mensagem) => terminar(reject, new Error(limpar(mensagem) || falha));

    script.charset = 'utf-8';
    script.src = `${ac.endereco}?${dados}&jsonp=true`;
    script.onerror = () => terminar(reject, new Error(falha));
    document.head.appendChild(script);
  });
}
