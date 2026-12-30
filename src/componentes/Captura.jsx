import { evento } from '@/config';
import { modelos } from '@/modelos';
import BotaoFixo from './BotaoFixo';
import { corpos } from './Corpos';
import { topos } from './Topos';
import Visita from './Visita';

export default function Captura({ id }) {
  const m = modelos[id];
  const Topo = topos[id];
  const Corpo = corpos[id];

  return (
    <main className={`pagina ${m.tema} ${id}`}>
      <Topo id={id} m={m} />
      <Corpo botaoFinal={m.botaoFinal} fundo={m.fundo} foto={{ foto: m.foto, enquadramento: m.enquadramento }} />
      <footer className="rodape">
        <div className="caixa">{evento.nome}</div>
      </footer>
      <BotaoFixo />
      <Visita pagina={m.sigla} />
    </main>
  );
}
