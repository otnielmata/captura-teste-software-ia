import Captura from '@/componentes/Captura';
import { modeloPrincipal } from '@/modelos';

export const metadata = { alternates: { canonical: '/' } };

export default function Inicio() {
  return <Captura id={modeloPrincipal} />;
}
