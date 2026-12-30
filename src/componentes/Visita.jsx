'use client';

import { useEffect } from 'react';
import { avisar } from '@/acesso';

export default function Visita({ pagina }) {
  useEffect(() => avisar('visita', pagina), [pagina]);
  return null;
}
