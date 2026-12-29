# Captura: Teste de Software com IA, Além dos Prompts

Quatro páginas de captura e a página de obrigado do evento de 26 de janeiro de 2027. Feito em Next.js para a Vercel.

## Páginas

| Endereço | Modelo |
| --- | --- |
| `/transformacao` (também abre em `/`) | 1. Transformação profissional + diferenciação no mercado |
| `/autoridade` | 2. Promessa forte + autoridade + benefícios |
| `/desafio` | 3. Curiosidade + contraste + desafio técnico |
| `/produtividade` | 4. Produtividade + desejo profissional |
| `/obrigado` | Pesquisa do Respondi + grupo do WhatsApp |

Nos anúncios, use a página com as UTMs: `/desafio?utm_source=meta&utm_campaign=evento-jan&utm_content=criativo-17`.
As UTMs vão junto com o lead e também para a pesquisa.

## Antes de anunciar

1. **Guardar os leads.** Cadastre `LEADS_WEBHOOK_URL` na Vercel. Sem ela, o lead chega à página de obrigado, mas os dados não são guardados. Para usar uma planilha do Google, siga `docs/google-sheets.gs`. Make, n8n, Zapier e CRMs com webhook também funcionam.
2. **Foto do Júlio.** Crie a pasta `public/` na raiz e coloque a foto nela como `julio-de-lima.png` (de preferência com fundo transparente), `.webp` ou `.jpg`. Ela aparece sozinha nos modelos 1, 2 e 4.
3. **Pixel e GA4.** Cadastre `NEXT_PUBLIC_GTM_ID`. Eventos enviados: `lead`, `pesquisa_iniciada`, `aviso_whatsapp` e `whatsapp`.
4. **Política de privacidade.** Preencha `links.privacidade` em `src/config.js`.

Depois de mudar uma variável na Vercel, publique de novo para ela valer.

## Onde mudar cada coisa

| O quê | Arquivo |
| --- | --- |
| Data, links e tempos da página de obrigado | `src/config.js` |
| Títulos, subtítulos e botões | `src/modelos.js` |
| Conteúdo abaixo do topo | `src/componentes/Corpos.jsx` |
| Cores e layout | `src/app/globals.css` |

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
