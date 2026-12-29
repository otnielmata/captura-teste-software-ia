'use client';

import { useEffect, useState } from 'react';
import { evento } from '@/config';

export default function Contagem() {
  const [falta, setFalta] = useState(null); // calculado só no navegador

  useEffect(() => {
    const medir = () => setFalta(Math.max(0, new Date(evento.inicio) - Date.now()));
    medir();
    const t = setInterval(medir, 1000);
    return () => clearInterval(t);
  }, []);

  const s = Math.floor((falta ?? 0) / 1000);
  const partes = [
    [Math.floor(s / 86400), 'dias'],
    [Math.floor(s / 3600) % 24, 'horas'],
    [Math.floor(s / 60) % 60, 'min'],
    [s % 60, 'seg'],
  ];
  if (falta === 0) return null;
  return (
    <div className="contador" role="timer" aria-label="Contagem regressiva para o evento">
      {partes.map(([n, rotulo]) => (
        <span key={rotulo}>
          <b>{falta === null ? '--' : String(n).padStart(2, '0')}</b>
          {rotulo}
        </span>
      ))}
    </div>
  );
}
