# Ligar os relatórios à planilha

Os relatórios ficam em `mentoriaemtestescomia.com.br/relatorios` (captação) e `/relatorios/perfil` (perfil que compra).
O script lê a planilha dentro da sua conta do Google e entrega ao site só números, sem e-mail, telefone ou nome.

1. Na planilha de leads, abra **Arquivo > Importar > Upload**, envie o arquivo dos alunos e escolha **Inserir novas páginas**. O script acha a guia pelas colunas `E-mail` e `Data da compra`.
2. Abra **Extensões > Apps Script**, apague o que houver, cole o conteúdo de `Codigo.gs` e salve. Em **Configurações do projeto**, confira se o fuso é `America/Sao_Paulo`.
3. Escolha a função `instalar`, clique em **Executar** e autorize. No registro de execução aparece `RELATORIO_CHAVE = ...`. Copie.
4. **Implantar > Nova implantação > App da Web**. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**. Copie o endereço que termina em `/exec`. Sem a chave, ele não entrega nada.
5. Na Vercel, em **Settings > Environment Variables**, cadastre e publique de novo:
   - `RELATORIO_PLANILHA`: o endereço do passo 4
   - `RELATORIO_CHAVE`: a chave do passo 3
   - `RELATORIO_SENHA`: a senha para abrir os relatórios

## Depois de cada evento

- Renomeie as guias atuais com o mês e o ano no fim, como `TODOS OS LEADS - JAN2027` e `PESQUISA AVATAR - JAN2027`, e crie de novo as guias `TODOS OS LEADS - ACTIVE` e `PESQUISA AVATAR`.
- Atualize a guia dos alunos com as compras novas. O relatório de perfil se recalcula em até 6 horas.
- Mude o período da captação em `src/config.js`.

Mudou o script? Em **Implantar > Gerenciar implantações**, edite e escolha **Nova versão**, para manter o mesmo endereço.
