import Obrigado from '@/componentes/Obrigado';
import Marca from '@/componentes/Marca';

export const metadata = {
  title: 'Conclua sua inscrição | Teste de Software com IA',
  robots: { index: false, follow: false },
};

export default function Pagina() {
  return (
    <main className="obrigado">
      <header className="obrigado-topo">
        <div className="caixa">
          <Marca />
          <h1>Recebemos seus dados. Faltam dois passos para concluir sua inscrição.</h1>
        </div>
      </header>
      <Obrigado />
    </main>
  );
}
