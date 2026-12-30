# Captura: Teste de Software com IA, Além dos Prompts

Quatro páginas de captura e a página de obrigado do evento de 26 de janeiro de 2027. Feito em Next.js para a Vercel.

## Páginas

| Endereço | Modelo | Visual | Formulário no ActiveCampaign |
| --- | --- | --- | --- |
| `/tr` | 1. Transformação profissional | Escuro, painel de um agente testando | 1121 |
| `/au` | 2. Promessa forte + autoridade | Claro, blocos (bento) | 1123 |
| `/de` | 3. Curiosidade + desafio técnico | Preto, formulário dentro do terminal | 1125 |
| `/pr` | 4. Produtividade | Claro, agenda do dia com e sem IA | 1127 |
| `/obrigado` | Pesquisa do Respondi + grupo do WhatsApp | Escuro | |

Os endereços por extenso (`/transformacao` etc.) redirecionam para as siglas, com os parâmetros.

## Domínios

| Endereço | O que faz |
| --- | --- |
| `eventos.mentoriaemtestescomia.com.br` | Abre `/tr` |
| `bio.mentoriaemtestescomia.com.br` | Leva às capturas com `utm_source=org&utm_medium=&utm_campaign=insta-bio`. A cada acesso da mesma pessoa (cookie), abre o modelo seguinte: tr, au, de, pr |
| `mentoriaemtestescomia.com.br` e `www` | Levam a `mentoria.juliodelima.com.br`, menos `/relatorios` |

As regras ficam em `src/proxy.js` e os endereços em `src/config.js`.

## Formulário

O lead vê só e-mail e WhatsApp. Os outros campos vão ocultos para o ActiveCampaign:

| Campo | De onde vem |
| --- | --- |
| Source (135) | `utm_source` ou `mtqs206source` |
| Campaing (137) | `utm_campaign` ou `mtqs206campaing` |
| Medium (138) | `utm_medium` ou `mtqs206medium` |
| Content (139) | `utm_content` ou `mtqs206content` |
| Termo (136) | `utm_term` ou `mtqs206termo` |
| ID (140) | sempre `MTQS2.0-6` |
| DATA (141) | data do dia, horário de Brasília |
| Nome completo | parâmetro `fullname`, se vier na URL |

O WhatsApp é enviado com código do país, por exemplo `+5511912345678`.
A página de obrigado só abre depois que o ActiveCampaign confirma o cadastro.

Exemplo de link de anúncio: `/de?utm_source=meta&utm_medium=cpc&utm_campaign=evento-jan&utm_content=video-1&utm_term=qa`

## Onde mudar cada coisa

| O quê | Arquivo |
| --- | --- |
| Data, links, ID e campos do ActiveCampaign, tempos da página de obrigado | `src/config.js` |
| Títulos, botões, foto do mentor, tema e formulário de cada modelo | `src/modelos.js` |
| Topo de cada modelo | `src/componentes/Topos.jsx` |
| Bloco do mentor (foto e currículo) | `src/componentes/Mentor.jsx` e `src/config.js` |
| Conteúdo abaixo do topo | `src/componentes/Corpos.jsx` |
| Fundos animados | `src/componentes/Fundo.jsx` |
| Cores e layout | `src/app/globals.css` |
| Logos e fotos | `public/` |

## Relatórios

`mentoriaemtestescomia.com.br/relatorios` mostra a captação por origem e `/relatorios/perfil`, o perfil de quem compra. Os dois pedem senha. Instalação em `apps-script/LEIAME.md`; contas em `src/relatorio/calculo.js`.

## Pixel e GA4

Cadastre `NEXT_PUBLIC_GTM_ID` na Vercel e publique de novo. Eventos enviados: `lead`, `nivel_ia`, `pesquisa_iniciada`, `aviso_whatsapp` e `whatsapp`.

## Como a página de obrigado leva ao WhatsApp

- O botão do grupo fica sempre visível no rodapé.
- Quem fica 60 segundos sem tocar na pesquisa vê um aviso, e o WhatsApp abre sozinho em 20 segundos, a menos que a pessoa escolha responder à pesquisa.
- No computador, o aviso também aparece quando o mouse sai pelo topo da janela.
- Quem começou a pesquisa vê só um lembrete depois de 4 minutos, sem abertura automática.

## Rodar no computador

```
npm install
npm run dev
```
