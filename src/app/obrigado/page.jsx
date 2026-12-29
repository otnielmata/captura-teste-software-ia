import Obrigado from '@/componentes/Obrigado';
import Fundo from '@/componentes/Fundo';

export const metadata = {
  title: 'Conclua sua inscrição | Teste de Software com IA',
  robots: { index: false, follow: false },
};

export default function Pagina() {
  return (
    <main className="obrigado escuro">
      <header className="obrigado-topo">
        <Fundo tipo="malha" />
        <div className="caixa">
          <img className="logo" src="/logo-branca.webp" alt="Teste de Software com IA: Além dos Prompts" width="720" height="524" />
          <h1>Recebemos seus dados. Faltam dois passos para concluir sua inscrição.</h1>
        </div>
      </header>
      <Obrigado />
    </main>
  );
}
