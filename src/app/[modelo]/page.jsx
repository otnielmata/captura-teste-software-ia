import Captura from '@/componentes/Captura';
import { modelos } from '@/modelos';

export const dynamicParams = false;

// O endereço usa a sigla do modelo: /tr, /au, /de e /pr.
export function generateStaticParams() {
  return Object.values(modelos).map(({ sigla }) => ({ modelo: sigla }));
}

export default async function Pagina({ params }) {
  const { modelo } = await params;
  const id = Object.keys(modelos).find((m) => modelos[m].sigla === modelo);
  return <Captura id={id} />;
}
