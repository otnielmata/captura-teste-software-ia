import Captura from '@/componentes/Captura';
import { modelos } from '@/modelos';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(modelos).map((modelo) => ({ modelo }));
}

export default async function Pagina({ params }) {
  const { modelo } = await params;
  return <Captura id={modelo} />;
}
