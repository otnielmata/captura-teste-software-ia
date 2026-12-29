// Guarda os leads numa planilha do Google.
// 1. Na planilha: Extensões > Apps Script. Apague o que estiver lá e cole este arquivo.
// 2. Implantar > Nova implantação > App da Web. Executar como: Eu. Quem pode acessar: Qualquer pessoa.
// 3. Copie a URL que termina em /exec e cadastre na Vercel como LEADS_WEBHOOK_URL. Depois, publique de novo.
// A URL funciona como uma senha: não coloque no GitHub.
const COLUNAS = ['data', 'nome', 'email', 'whatsapp', 'modelo', 'nivel', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];

function doPost(e) {
  const trava = LockService.getScriptLock();
  trava.waitLock(8000);
  try {
    const lead = JSON.parse(e.postData.contents);
    const livro = SpreadsheetApp.getActiveSpreadsheet();
    const aba = livro.getSheetByName('Leads') || livro.insertSheet('Leads');
    if (aba.getLastRow() === 0) aba.appendRow(COLUNAS);
    // O apóstrofo impede que um texto digitado pelo lead vire fórmula.
    aba.appendRow(COLUNAS.map((c) => (lead[c] ? "'" + lead[c] : '')));
    return ContentService.createTextOutput('ok');
  } finally {
    trava.releaseLock();
  }
}
