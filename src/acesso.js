import { activeCampaign } from '@/config';

// Avisa o relatório de captação. Guarda só um número aleatório no navegador, para contar visitantes únicos.
export function avisar(tipo, pagina) {
  try {
    let visitante = '';
    try {
      visitante = localStorage.getItem('visitante') || Math.random().toString(36).slice(2, 12);
      localStorage.setItem('visitante', visitante);
    } catch {}
    const url = new URLSearchParams(window.location.search);
    const dados = { tipo, pagina, visitante };
    for (const [utm, antigo] of Object.values(activeCampaign.campos)) dados[utm.slice(4)] = url.get(utm) || url.get(antigo) || '';
    const corpo = JSON.stringify(dados);
    if (!navigator.sendBeacon?.('/api/acesso', corpo)) fetch('/api/acesso', { method: 'POST', body: corpo, keepalive: true }).catch(() => {});
  } catch {}
}
